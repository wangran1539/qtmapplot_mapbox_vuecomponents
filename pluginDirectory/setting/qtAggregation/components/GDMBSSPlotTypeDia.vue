<template>
    <qtDialogWrapper  dialogTitle="细分级别标号配置" v-if="initShow">
        <div class="GDMBSSPlotTypeDiaWrapper">
            <div class="GDMBSSPlotTypeDiaTitle">
                主类型:{{diaData.name}}
            </div>
            <div class="GDMBSSPlotTypeDiaSelectContainer">
                <div class="GDMBSSPlotTypeDiaSelectLabel">类型级别顺序</div>
                <qtSelect class="qtGDMBSSPlotTypeDiaSelect"  :selectList="selectList.typeOrder" v-model="selectData.typeOrder" @change="selectChange"/>
            </div>
            <div class="GDMBSSPlotTypeDiaSelectContainer">
                <div class="GDMBSSPlotTypeDiaSelectLabel">旋转角度</div>
                <qtSelect class="qtGDMBSSPlotTypeDiaSelect"  :selectList="selectList.rotateList" v-model="selectData.enableAngle" @change="selectChange"/>
            </div>
            <div class="GDMBSSPlotTypeDiaTable" v-if="diaData.children.length && diaData.children[0].showed">
                <div class="GDMBSSPlotTypeDiaTableContain" v-for="(item,index) in diaData.children" :key="index" :style="`width:${ 100 / diaData.children.length}%;`">
                    <div class="GDMBSSPlotTypeDiaTible GDMBSSPlotTypeDiaTibleTitle" >
                        <div>{{index + 1}}级</div>
                    </div>
                    <div class="GDMBSSPlotTypeDiaTableText">
                        <div>{{item.name}}</div>
                    </div>
                    <div class="GDMBSSPlotTypeDiaTableSvg" @click="tableSvgClick($event,item,index)">
                         <cell v-if="item.styleChildren[0]" :AE="AE" type="plot" :cell="item.styleChildren[0]" cellKey="plotId"/>
                    </div>
                </div>
            </div>
            <plotSelect ref="plotSelect" :AE="AE"  @plotSelectSave="plotSelectSave"/>
            <div class="GDMBSSPlotTypeDiaBtn">
                <div class="GDMBSSPlotTypeDiaTitleSure" @click="sure()">确定</div>
                <div class="GDMBSSPlotTypeDiaTitleOff" @click="offDia()">取消</div>
            </div>
        </div>
        
    </qtDialogWrapper>
</template>
 
<script>
import cell from './cell/index.vue';

import plotSelect from "./plotSelect/index.vue"

export default {
    components:{cell,plotSelect},
    props:['AE','diaData'],
    data(){
        return{
            selectList:{
                typeOrder:[{label: "正序",},{label: "反序",}],
                rotateList:[{label: "开启",},{label: "关闭",}],
            },
            selectData:{
                enableAngle:"开启",
                typeOrder:"正序",
            },
            initShow:false,
            dataChange:false,
        }
    },
    created() {
        this.initData();
    },
    computed:{
        parsedDiaData(){
            return JSON.parse(JSON.stringify(this.diaData));
        }
    },
    watch:{
        parsedDiaData(newVal, oldVal){
            if (JSON.stringify(newVal) !== JSON.stringify(oldVal)) {
                this.initData();
            }
        }
    },
    methods:{
        offDia(){
            this.$emit("close")
        },
        tableSvgClick(e,item,index){
            this.$refs.plotSelect.itemPlotSelect(e, item.styleChildren[0], index);
        },
        plotSelectSave(plotSelectMenu){
            this.dataChange = true
            this.AE.D.styleSaveOrUpdateBatch([plotSelectMenu.item])
        },
        selectChange(){
            this.dataChange = true
        },
        async sure(){
            let param = {}
            if (!this.diaData.styleChildren.length) {
                param = {
                    speciesId: this.diaData.id,
                    enableAngle: this.selectData.enableAngle === "开启" ? 1 : 0,
                    typeOrder: this.selectData.typeOrder === "正序" ? 1 : 0,
                };
            } else {
                param = { ...this.diaData.styleChildren[0]};
                param.enableAngle = this.selectData.enableAngle === "开启" ? 1 : 0;
                param.typeOrder = this.selectData.typeOrder === "正序" ? 1 : 0;
            }
            let idData =  null
            // if(this.dataChange){}
            idData =  this.diaData['分级']
            const data = await this.AE.D.styleSaveOrUpdateBatch([param])
            //if(idData !== null){ }
            const datas = await this.AE.D.styleSaveOrUpdateBatch([idData])
            this.AE.getTypeTreeById() 
            this.offDia()
        },
        initData(){
            this.initShow = false
            if(this.diaData.styleChildren.length && this.diaData.styleChildren[0].enableAngle !== null){
                this.selectData.enableAngle = this.diaData.styleChildren[0].enableAngle === 1 ? "开启" : "关闭"
                this.selectData.typeOrder = this.diaData.styleChildren[0].typeOrder === 1 ? "正序" : "反序"
            }else{
                this.selectData.enableAngle = "开启"
                this.selectData.typeOrder = "正序"
            }
            this.initShow = true
        }
    },
};
</script>

<style scoped lang="scss">
.GDMBSSPlotTypeDiaWrapper{
    padding: 20px;
    .GDMBSSPlotTypeDiaTitle{
        margin-bottom: 20px;
        font-weight: 600;
    }
    .GDMBSSPlotTypeDiaSelectContainer{
        margin: 0 0 10px 20px;
        display: flex;
        align-items: center;
        grid-gap: 10px;
        height: 30px;
        line-height: 30px;
        .GDMBSSPlotTypeDiaSelectLabel{
            width: 100px;
        }
        .qtGDMBSSPlotTypeDiaSelect{
            flex: 1;
            height: 100%;
        }
    }
    .GDMBSSPlotTypeDiaTable{
        display: flex;
        border: 1px solid #666;
        border-right: none;
        margin-top: 20px;
        .GDMBSSPlotTypeDiaTableContain{
          
            text-align: center;
            .GDMBSSPlotTypeDiaTible{
                border-right: 1px solid #666;
                border-bottom: 1px solid #666;
            }
        }
        .GDMBSSPlotTypeDiaTibleTitle{
            background: #cccccc;
            height: 30px;
            line-height: 30px;
        }
        .GDMBSSPlotTypeDiaTableText{
            height: 50px;
            line-height: 50px;
            border-right: 1px solid #666;
            border-bottom: 1px solid #666;
        }
        .GDMBSSPlotTypeDiaTableSvg{
            height: 50px;
            line-height: 50px;
            border-right: 1px solid #666;
        }
        
    }
    .GDMBSSPlotTypeDiaBtn{
        display: flex;
        justify-content: center;
        margin-top: 20px;
        div{
            width: 50px;
            padding: 4px 15px;
            border: 1px solid #000000;
            border-radius: 6px;
            cursor: pointer;
            user-select: none;
            background: #e6e6e6;
            text-align: center;
        }
        .GDMBSSPlotTypeDiaTitleOff{
            margin-left: 20px;
        }
    }
}
</style>