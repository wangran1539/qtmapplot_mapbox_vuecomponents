<template>
    <div class="qtClusterSideMenuWrapper">
        <qtSideMenuWrapper class="qtClusterSideMenuZoom" :headerName="menuRuleItem.name" @close="close" v-show="menuRuleItem.id" >
            <div>
                可用key：{{ this.ruleSelectList.map(v=>v.value).join(',') }}
            </div>
            <div>
                可用运算符：{{ this.operatorList.map(v=>v.label).join(',') }}
            </div>
            <div>
                可用样式：{{ this.styleColumn }}
            </div>
            <div class="qtClusterSpaceClusterSwitch">
                空间聚合<qtSwitch v-model="spaceSwitch" @change="spaceSwitchChange" />
            </div>
            <typeStyleConfigTable class="qtClusterSideMenuZoomTable" 
                :treeClass="mapLevelList" 
                :column="zoomColumn" 
                contentClassName="qtClusterSideMenuZoomTableContent" 
                v-slot:default="slotProps"
            >
                <div class="qtClusterSideMenuZoomTableItemContainer">
                    <div class="qtClusterSideMenuZoomTableItem" v-if="ruleValueList[slotProps.index]">
                        <textarea class="qtClusterSideMenuZoomTableItemTextArea" v-model="ruleValueList[slotProps.index].rule" />
                        <div class="qtClusterSideMenuZoomTableItemSaveBtn" @click="saveRule(slotProps.index)">
                            保存
                        </div>
                    </div>
                </div>
            </typeStyleConfigTable>
        </qtSideMenuWrapper>
    </div>
</template>

<script>
import typeStyleConfigTable from '@pd/common/table/typeStyleConfigTable'

export default {
    props:['CL', 'mapLevelList' ],
    components:{ typeStyleConfigTable },
    data(){
        return{
            ruleDataMap:{},
            ruleValueList:{},
            menuRuleItem:{},
            spaceSwitch:false,
            menuClassItem:{},
            treeClass:[],
            ruleSelectList: [],
            zoomColumn:[
                { name:'规则', key:'rule'},
            ],
            operatorList:[
                { label:'>', value:'more' },
                { label:'<', value:'less' },
                { label:'=', value:'equal' },
                { label:'>=', value:'more_equal' },
                { label:'<=', value:'less_equal' },
                { label:'含有', value:'includes' },
                { label:'存在于', value:'in' },
            ],
            styleColumn:[]
        }
    },
    created(){
        this.CL.on('menuRuleItemChange',e=>{
            this.menuRuleItem = e
            this.spaceSwitch = Boolean(this.menuRuleItem.space_cluster_flag)
            this.menuClassItem = this.CL.menuClassItem
            let styleColumn = {}
            JSON.parse(this.menuClassItem.style_column).forEach(v=>{
                styleColumn[v.name] = v.key
            })
            this.styleColumn = styleColumn
            let selectList = []
            this.menuClassItem.class_keys.split(',').forEach(item=>{
                selectList.push({ label:`class_${item}`, value:`class_${item}` })
            })
            this.menuClassItem.data_keys.split(',').forEach(item=>{
                selectList.push({ label:`data_${item}`, value:`data_${item}` })
            })
            this.ruleSelectList = selectList
            this.refreshValueList()
        })
        this.CL.JU.cluster.on('ruleDataMapChange',e=>{
            this.ruleDataMap = e
            this.refreshValueList()
        })
    },
    methods:{
        spaceSwitchChange(){
            this.CL.JU.cluster.clusterRuleSaveOrUpdate([{
                ...this.menuRuleItem,
                space_cluster_flag:this.spaceSwitch ? 1 : 0
            }])
        },
        refreshValueList(){
            let ruleValueList = []
            for(let i=0;i<8;i++){ ruleValueList.push({rule:''}) }
            for(let i in this.ruleDataMap){
                const item = this.ruleDataMap[i]
                if(item.pid === this.menuRuleItem.id){
                    ruleValueList[item.rule_index] = item
                }
            }
            this.ruleValueList = ruleValueList
        },
        saveRule(index){
            let saveList = []
            for(let i=index;i<8;i++){
                const item = this.ruleValueList[i]
                if(i !== index && item.self_add)break;
                saveList.push({
                    ...item,
                    pid:this.menuRuleItem.id,
                    class_id:this.menuClassItem.id,
                    rule:this.ruleValueList[index].rule,
                    rule_index:i,
                    self_add:Number(i === index)
                })
            }
            this.CL.JU.cluster.clusterRuleSaveOrUpdate(saveList)
            
        },
        close(){
            this.CL.closeSideMenu()
        }
    }
}
</script>

<style lang="scss" scoped>
.qtClusterSideMenuWrapper{
    .qtClusterSideMenuZoom{
        width: 800px;
        display: flex;
        flex-direction: column;
        .qtClusterSpaceClusterSwitch{
            padding: 4px 0;
        }
        .qtClusterSideMenuZoomTable{
            flex: 1;
        }
        .qtClusterSideMenuZoomTableItemContainer{
            height: 100%;
            position: relative;
            .qtClusterSideMenuZoomTableItem{
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100%;
                .qtClusterSideMenuZoomTableItemTextArea{
                    flex: 1;
                    height: 100%;
                    border: 0;
                    outline: none;
                }
                .qtClusterSideMenuZoomTableItemSelect{
                    height: 30px;
                    width: 120px;
                }
                .qtClusterSideMenuZoomTableItemSaveBtn{
                    cursor: pointer;
                    user-select: none;
                }
            }
        }
    }
}

</style>

<style>
.qtClusterSideMenuZoomTableContent{
    width: 534px;
}
</style>