<template>
   <div class="dataEditingWrapper">
        <div class="dataEditingContainer" style="flex:1">
          <div class="dataEditingContainerTitle-con">
            <div class="dataEditingContainerTitle">图表数据</div>
            <!-- <div class="dataEditingBtn" @click="setDataConfig">数据翻转</div> -->
            <div class="dataEditingBtn" @click="setDataConfig" v-if="!chartData.default_config_data">数据翻转</div>
            <div class="dataEditingBtn" @click="returnBackData" v-else>还原数据</div>
          </div>
            
            <div class="dataEditingContent">
                <div class="dataEditingBtnContainer">
                    <div class="dataEditingBtn" @click="addDataFromSql">从数据库新增</div>
                    <div class="dataEditingBtn" @click="addDataFromExcel">从外部文件新增</div>
                    <div class="dataEditingBtn" @click="addDataFromUrl">从url新增</div>
                </div>
                <div class="dataEditingTableContainer">
                    <dataTable class="dataEditingTable" ref="dataEditingTable" v-model="tableList" :headList="headList" @indexsChange="indexsChange" @editTableItem="editTableItem"/>
                </div>
            </div>
        </div>
        <div class="dataEditingContainer">
            <div class="dataEditingContainerTitle">数据匹配</div>
            <!-- <div class="dataEditingContent">
                <div class="dataEditingContentRow">
                    <div class="dataEditingContentItem">
                        <label class="dataEditingContentItemLabel">表单形式</label>
                        <qtSelect class="dataEditingSelect" v-model="dataValue" :selectList="[]" />
                    </div>
                     <div class="dataEditingContentItem">
                        <label class="dataEditingContentItemLabel">主轴方向</label>
                        <qtSelect class="dataEditingSelect" v-model="dataValue" :selectList="[]" />
                    </div>
                </div>
                <div class="dataEditingContentItem">
                    <label class="dataEditingContentItemLabel">数据值</label>
                    <qtSelect class="dataEditingSelect" v-model="dataValue" :selectList="[]" />
                </div>
                   <div class="dataEditingContentItem">
                    <label class="dataEditingContentItemLabel">x轴</label>
                    <qtSelect class="dataEditingSelect" v-model="dataValue" :selectList="[]" />
                </div>
                   <div class="dataEditingContentItem">
                    <label class="dataEditingContentItemLabel">图例</label>
                    <qtSelect class="dataEditingSelect"  v-model="dataValue" :selectList="[]" />
                </div>
            </div> -->
        </div>
        <openDataConfig class="addDataDialog" ref="addDataDialog" @setXYData="setXYData"></openDataConfig>
   </div>
</template>

<script>
import dataTable from "../components/table.vue"
import openDataConfig from '../dialog/openDataConfig.vue'

export default {
    props:["SCT"],
    components:{dataTable,openDataConfig},
    data(){
        return {
            chartData:{},
            headList:[],
            tableList: [],
            dataValue:""
        }
    },
    created() { 
        this.SCT.on('statisticalChartThemesEditingStatisticalDataChange', e => {
            this.headList = e ? e.field_relation:[];
            this.tableList = e ? e.data:[];
        })
    },
    methods: {
        async init(chartData) {
            this.chartData = chartData
            this.$refs.dataEditingTable.data_row_indexs = this.chartData.data_row_indexs || [];
            this.$refs.dataEditingTable.data_column_indexs = this.chartData.data_column_indexs || [];
            let staticsInfo = await this.SCT.D.getSheetDataItemListById(this.chartData);
            this.headList = staticsInfo ? staticsInfo.field_relation : [];
            this.tableList =  staticsInfo ? staticsInfo.data : [];

        },
        editTableItem(item){
            this.SCT.D.sheetDataItemUpdate(item);
            this.$set(this.chartData,"forceUpdate",!this.chartData.forceUpdate)

        },
        addDataFromExcel() {
            this.$parent.addData('file')
        },
        addDataFromSql() {
            this.$parent.addData('sql')
        },
        addDataFromUrl(){
            this.$parent.addData('url')
        },
        indexsChange(type,data){
            this.$set(this.chartData,type,data)
            this.SCT.D.chartUpdate(this.chartData)
        },
        setDataConfig(){
          this.$refs.addDataDialog.open(this.headList);
        },
      async  setXYData(config){
          //设置x轴 数据  
          if(this.chartData.data_column_indexs && this.chartData.data_column_indexs.length > 0){
            this.chartData.data_column_indexs[0] = null;
            
            this.chartData.default_config_data = JSON.stringify({
              headList:[...this.headList],
              data:JSON.parse(JSON.stringify(this.tableList))
            })
            await this.SCT.D.chartUpdate(this.chartData);
          }
          let x_index = this.headList.findIndex(it=>it === config.xData);
          let x_field = [];
          this.tableList.forEach(element => {
            x_field.push(element.data_item[x_index]);
          });
          let excelData = [
            [config.xData,...x_field]
          ]
          config.yData.forEach(item=>{
            let y_index = this.headList.findIndex(it=>it === item);
            let y_field = [];
            this.tableList.forEach(element => {
              y_field.push(element.data_item[y_index]);
            });
            excelData.push([item,...y_field]);
          })
          let fileName = this.SCT.D.statisticalSheetMap[this.chartData.data_id]?.name || '';          
          await this.SCT.D.fileSheetSave(excelData, fileName, this.chartData);
        },
      async returnBackData(){
        if(!this.chartData.default_config_data) return
        const default_config_data = JSON.parse( this.chartData.default_config_data);
        this.chartData.default_config_data = null;
        await this.SCT.D.chartUpdate(this.chartData);
        let x_field = default_config_data?.headList || []
        let excelData = [
          x_field
        ];
        default_config_data?.data.reverse().forEach(item=>{
          excelData.push(item.data_item)
        })
        let fileName = this.SCT.D.statisticalSheetMap[this.chartData.data_id]?.name || '';
        await this.SCT.D.fileSheetSave( excelData, fileName, this.chartData);
      }
    }
}
</script>

<style lang='scss' scoped>
.dataEditingWrapper{
    display: flex;
    flex-direction: column;
    grid-gap: 14px;
    height: 100%;
    width: 100%;
    padding-bottom: 50px;
    box-sizing: border-box;
    position: relative;
    .dataEditingContainer{
        display: flex;
        flex-direction: column;
        .dataEditingContainerTitle-con{
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .dataEditingContainerTitle {
            color: #0D5DA4;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .dataEditingContent {
            padding-left: 16px;
            display: flex;
            flex-direction: column;
            grid-gap: 10px;
            flex: 1;
            height: 0;
            .dataEditingBtnContainer{
                display: flex;
                grid-gap: 10px;
               
            }
            .dataEditingTableContainer{
                flex: 1;
                overflow: auto;
                display: flex;
                height: 0;
                &::-webkit-scrollbar {
                    background-color: #f0f0f0;
                    width: 8px;
                    height: 8px;
                }

                &::-webkit-scrollbar-thumb {
                    background: #ccc;
                    border-radius: 20px;
                    &:hover {
                        background: #aaa;
                    }
                }
                .qtpmPlotTreeContent{
                    height: 0;
                }
                &:hover{
                    &::-webkit-scrollbar:hover {
                        width: 10px;
                        transition: all 1s;
                    }
                }
            }
            .dataEditingContentRow{
                display: grid;
                grid-template-columns: 1.5fr 1.5fr 1fr;
                grid-gap: 30px;
            }
            .dataEditingContentItem{
                display: flex;
                height: 30px;
                .dataEditingContentItemLabel{
                    width: 74px;
                }
                .dataEditingSelect{
                    height: 100%;
                    flex: 1;
                }
            }

        }
        .dataEditingBtn{
                    padding:0 20px ;
                    height: 30px;
                    background-color: #E6E6E6;
                    border: 1PX solid #000;
                    text-align: center;
                    line-height: 30px;
                    border-radius: 6px;
                    cursor: pointer;
                    user-select: none;
                }
    }
    .addDataDialog{
        width: 460px;
        position: absolute;
        left: calc(100% + 10px);
        top: 0;
        z-index: 1;
    }
}

</style>
