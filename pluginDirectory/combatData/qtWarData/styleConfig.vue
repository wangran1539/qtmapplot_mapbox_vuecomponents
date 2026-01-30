<template>
    <qtSideMenuWrapper class="qtWarDataStyleConfigWrapper" headerName="数据配置" @close="close">
        <qtTabs v-model="tabsSelect" :tabsList="tabsList" isLeft="1" size="large" />

        <div class="qtWarDataStyleConfigContent" v-show="tabsSelect === '分类样式配置'">
            <div class="qtWarDataStyleConfigManage">
                <div class="qtWarDataStyleConfigManageName qtWarDataStyleConfigInputName">
                    样式模板
                </div>
                <qtSelect class="qtWarDataStyleConfigInput" v-model="selectRootStyle" :selectList="rootStyleList"/>
                <div class="qtWarDataStyleConfigSaveBtn">
                    另存为
                </div>
            </div>

            <div class="qtWarDataStyleConfigManage">
                <div class="qtWarDataStyleConfigInputName">
                    颜色配置
                </div>
                <qtSelect class="qtWarDataStyleConfigInput" v-model="selectRootStyle" :selectList="rootStyleList"/>
            </div>
            <div class="qtWarDataStyleConfigManage">
                <div class="qtWarDataStyleConfigInputName">
                    搜索
                </div>
                <qtSelect class="qtWarDataStyleConfigInput" v-model="selectRootStyle" :selectList="rootStyleList"/>
            </div>

            <typeStyleConfigTable class="qtWarDataStyleConfigTable" 
                :treeClass="treeClass" 
                :column="column" 
                contentClassName="qtWarDataStyleConfigTableContent" 
                v-slot:default="slotProps"
            >
                <div class="qtWarDataStyleConfigTableItem">
                    <qtPlotSelect class="qtWarDataStyleConfigTablePlotSelect" 
                        v-if="styleDict[slotProps.item.id] && styleDict[slotProps.item.id][slotProps.column.key]"
                        v-model="styleDict[slotProps.item.id][slotProps.column.key]" 
                        :http="http" :baseUrl="baseUrl" 
                        type="plotType" unborder="1" 
                        @change="saveStyle($event,slotProps)" 
                    />
                    <qtPlotSelect class="qtWarDataStyleConfigTablePlotSelect" 
                        v-else
                        :http="http" :baseUrl="baseUrl" 
                        type="plotType" unborder="1"  
                        @change="saveStyle($event,slotProps)" 
                    />
                    <div class="qtWarDataStyleConfigTableByType" v-if="styleDict[slotProps.item.id] && styleDict[slotProps.item.id][slotProps.column.key] && styleDataMap[slotProps.item.id] && !styleDataMap[slotProps.item.id].self_add.includes(slotProps.column.key)">
                        按类型
                    </div>
                </div>
                
            </typeStyleConfigTable>


        </div>
    </qtSideMenuWrapper>
</template>

<script>
import typeStyleConfigTable from '@pd/common/table/typeStyleConfigTable'

export default {
    props:['treeClass', 'WD', 'http', 'baseUrl', 'selectClass'],
    components:{ typeStyleConfigTable },
    data(){
        return{
            selectRootStyle:'',
            rootStyleList:[],
            styleDict:{},
            styleDataMap:{},
            tabsSelect:'分类样式配置',
            column:[],
            tabsList:[
                { label: "军事力量编制序列", name: "军事力量编制序列" },
                { label: "分类样式配置", name: "分类样式配置" },
            ]
        }
    },
    created(){
        this.WD.on('isShowStyleConfigChange',e=>{
            this.rootStyleList = this.WD.styleTempList.map(v=>{
                if(v.apply_flag){
                    this.selectRootStyle = v.id
                    this.refreshStyleDict()
                }
                return { label:v.name, value:v.id}
            })
            this.column = JSON.parse(this.selectClass.item.style_column)
        })
        this.WD.JU.cluster.on('applyStyleDictChange',e=>{
            this.refreshStyleDict()
        })
    },
    methods:{
        refreshStyleDict(){
            this.styleDataMap = this.WD.JU.cluster.getApplyStyleDictByTypeAndClassId('warData',this.selectRootStyle)
            let styleDict = {}
            for(let i in this.styleDataMap){
                if(this.styleDataMap[i].style){
                    styleDict[i] = JSON.parse(this.styleDataMap[i].style)
                }else{
                    styleDict[i] = {}
                }
            }
            this.styleDict = styleDict
        },
        saveStyle(value,props){
            const classItem = props.item
            const columnItem = props.column
            let saveList = []
            this.WD.JU.cluster.eachTreeData({ tree:[classItem], rootId:classItem.id, columnItemKey:columnItem.key, type:'warData', classId:this.selectRootStyle, callback:v=>{
                let saveStyle = {}
                let self_addString = ''
                if(this.styleDict[v.id]){
                    saveStyle = this.styleDict[v.id]
                }
                if(this.styleDataMap[v.id]){
                    self_addString = this.styleDataMap[v.id].self_add
                }
                saveStyle[columnItem.key] = value
                if(v.id === classItem.id){
                    self_addString = [...new Set([...self_addString.split(','),columnItem.key])].join(',')
                }
                const saveItem = { class_id:v.id, pid:this.selectRootStyle, style:JSON.stringify(saveStyle), self_add:self_addString }
                saveList.push(saveItem)
            }})
            this.WD.JU.cluster.styleSaveOrUpdate('warData',this.selectRootStyle,saveList)
        },
        close(){
            this.WD.closeStyleConfig()
        }
    }
}
</script>

<style scoped lang="scss">
.qtWarDataStyleConfigWrapper{
    width: 680px;
    display: flex;
    flex-direction: column;
    .qtWarDataStyleConfigContent{
        flex: 1;
        box-sizing: border-box;
        padding-left: 14px;
        margin-top: 20px;
        display: flex;
        flex-direction: column;
        .qtWarDataStyleConfigManage{
            display: flex;
            align-items: center;
            padding: 8px 0 8px 6px;
            .qtWarDataStyleConfigSaveBtn{
                cursor: pointer;
                user-select: none;
                background: #e6e6e6;
                border: 1px solid #575757;
                border-radius: 6px;
                height: 30px;
                padding: 0 6px;
                display: flex;
                align-items: center;
                margin-left: 10px;
                box-sizing: border-box;
            }
            &:first-child{
                border-bottom: 1px solid #dcdcdc;
            }
            .qtWarDataStyleConfigManageName{
                color: #0d5da4;
                font-weight: bold;
            }
        }
        .qtWarDataStyleConfigTable{
            flex: 1;
            .qtWarDataStyleConfigTableItem{
                width: 100%;
                height: 100%;
                position: relative;
                .qtWarDataStyleConfigTablePlotSelect{

                }
                .qtWarDataStyleConfigTableByType{
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    color: #d0d0d0;
                    font-size: 14px;
                    user-select: none;
                    background: #fff;
                    pointer-events: none;
                }
            }
        }
    }
}

.qtWarDataStyleConfigInputName{
    width: 66px;
    display: flex;
    justify-content: end;
    margin-right: 6px;
}
.qtWarDataStyleConfigInput{
    width: 200px;
    height: 30px;
}
</style>

<style>
.qtWarDataStyleConfigTableContent{
    width: 400px;
}
</style>
