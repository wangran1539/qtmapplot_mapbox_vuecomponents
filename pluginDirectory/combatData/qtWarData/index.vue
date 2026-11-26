<template>
    <div class="qtWarDataWrapper">
        <div class="qtWarDataHeaderSelect">
            <div class="qtWarDataHeaderSelectName">
                数据
            </div>
            <qtSelect class="qtWarDataHeaderSelectInput" v-model="dataType" :selectList="dataTypeSelect" />
        </div>
        <div class="qtWarDataContainer">
            <div class="qtWarDataCountry">
                <div class="qtWarDataCountryName">
                    国家/地区
                </div>
                <qtSelect class="qtWarDataCountryInput" :selectList="[]" />
            </div>
            <qtFlexScrollContainer class="qtWarDataList">
                <div class="qtWarDataListItem">
                    <qtDragTree 
                        :treeData="valueListDict[dataType]" 
                        :isDrag="true" :isCheck="true"
                        :expandIds="treeParam.expandIds"
                        :checkIds="treeParam.checkIds"
                        parentKey="parent_id"
                        @treeEvent="treeEvent"
                        v-slot:default="slotProps"
                    >
                        <div class="qtWarDataListItemContent">
                            {{ slotProps.item.name }}
                        </div>
                    </qtDragTree>
                </div>
                
                
            </qtFlexScrollContainer>
        </div>

        <div class="qtWarDataFooter">
            <div class="qtWarDataFooterItem">
                <div class="qtWarDataFooterItemBtn" @click="openStyleConfig">
                    分类样式配置
                </div>
            </div>
            <div class="qtWarDataFooterItem">
                <div class="qtWarDataFooterItemBtn">
                    组织关系
                </div>
                <div class="qtWarDataFooterItemBtn">
                    编队关系
                </div>
            </div>
        </div>

        <warDataStyleConfig v-show="isShowStyleConfig"
            :treeClass="valueListDict[dataType]"
            :WD="WD"
            :http="http"
            :baseUrl="baseUrl"
            :selectClass="selectClass"
        />
    </div>
</template>
 
<script>
import pluginsManager from "@p/js/manager";
import warDataStyleConfig from './styleConfig.vue'

export default {
    name: "qtWarData",
    props: ['http', 'baseUrl'],
    components:{ warDataStyleConfig },
    data () { 
        return {
            selectClass:null,
            dataType:'',
            isShowStyleConfig:false,
            dataTypeSelect: [],
            treeParam:{
                expandIds:[],
                checkIds:[]
            },
            valueListDict:{}
            
        }
    },
    created () {
        this.WD = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'warData'
        })
        this.WD.JU.scene.on('sceneUserInfoMapChange', e => {
            this.treeParam.checkIds = this.WD.JU.scene.getBindListBySource('warData').map(v=>v.bind_id)
        })
        this.WD.on('classTreeDataChange',e=>{
            this.applyClassTreeData(e)
        })
        // 事件是纯推送无重放，emit 早于本组件创建时会永久丢失，主动同步一次当前状态
        this.syncWDState()
        this.WD.on('isShowStyleConfigChange',e=>{
            this.isShowStyleConfig = e
        })
    },
    methods: {
        applyClassTreeData(e){
            if(!e || !e.children) return
            let dataTypeSelect = []
            let valueListDict = {}
            e.children.forEach(v=>{
                dataTypeSelect.push({ label: v.name, value: v.id, item:v })
                valueListDict[v.id] = v.children
            })
            this.valueListDict = valueListDict
            this.dataTypeSelect = dataTypeSelect
            if(dataTypeSelect.length){
                this.dataType = dataTypeSelect[0].value
            }
        },
        syncWDState(){
            const WD = this.WD
            if(!WD) return
            this.applyClassTreeData(WD.classTreeData)
            this.isShowStyleConfig = Boolean(WD.isShowStyleConfig)
            const scene = WD.JU && WD.JU.scene
            if(scene && scene.bindSourceDict && scene.bindSourceDict.warData && scene.sceneUserInfoMap){
                this.treeParam.checkIds = scene.getBindListBySource('warData').map(v=>v.bind_id)
            }
        },
        openStyleConfig(){
            this.selectClass = this.dataTypeSelect.find(v=>v.value === this.dataType)
            this.WD.openStyleConfig(this.selectClass)
        },
        treeEvent({ type, val }){
            switch (type) {
                case 'expandBtnClick':
                    this.treeParam.expandIds = val.ids
                    break;
                case 'checkClick':
                    this.treeParam.checkIds = val.ids
                    this.sceneBind(val)
                    break;
                default:
                    break;
            }
        },
        sceneBind (val) {
            let nodes = []
            this.WD.U.eachTreeData({ tree: [val.item], callback: itemCB })
            function itemCB(item){
                nodes.push({ bind_id: item.id, pid:item.pid })
            }
            if (val.checkType === 'add') {
                val.parentList.forEach(itemCB)
                this.treeParam.checkIds.push(...nodes.map(v=>v.bind_id))
                this.WD.JU.scene.bindNodesToScene(nodes,'warData')
            } else {
                this.WD.JU.scene.unBindNodesToScene(nodes,'warData')
            }
        },
    }
    
};
</script>

<style scoped lang="scss">
.qtWarDataWrapper{
    flex: 1;
    padding: 40px 10px 0 10px;
    display: flex;
    flex-direction: column;
    .qtWarDataHeaderSelect{
        height: 30px;
        display: flex;
        .qtWarDataHeaderSelectName{
            width: 50px;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #3074b0;
            font-weight: bold;
        }
        .qtWarDataHeaderSelectInput{
            flex: 1;
        }

    }
    .qtWarDataContainer{
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 10px 0 0 20px;
        .qtWarDataCountry{
            height: 30px;
            display: flex;
            align-items: center;
            .qtWarDataCountryName{
                margin-right: 6px;
            }
            .qtWarDataCountryInput{
                flex: 1;
                height: 100%;
            }
        }
        .qtWarDataList{
            margin-top: 10px;
            flex: 1;
            background: #fff;
            border: 1px solid #808080;
            box-sizing: border-box;
            overflow-y: auto;
            .qtWarDataListItemContent{
                height: 24px;
                display: flex;
                align-items: center;
                flex: 1;
            }
            // .qtWarDataListItem{
            //     display: flex;
            //     height: 30px;
            //     align-items: center;
            //     .qtWarDataListItemInput{
            //         margin-right: 6px;
            //     }
            // }
        }
    }
    
    .qtWarDataFooter{
        display: flex;
        justify-content: space-between;
        margin: 14px 0 20px 20px;
        .qtWarDataFooterItem{
            display: flex;
            &:last-child{
                .qtWarDataFooterItemBtn{
                    margin-left: 6px;
                    color: #ccc;
                    cursor: no-drop;
                }
            }
            .qtWarDataFooterItemBtn{
                background: #E6E6E6;
                border: 1px solid #5B5B5B;
                border-radius: 6px;
                padding: 4px 6px;
                cursor: pointer;
                user-select: none;
            }
        }
    }
}
</style>