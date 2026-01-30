<template>
    <div class="qtClusterWrapper">
        <div class="qtClusterWrapperHeader">
            <div class="qtClusterTitle">聚合解聚配置</div>
            <div class="qtClusterAddBtn" @click="addRule">新增</div>
        </div>

        <qtFlexScrollContainer class="qtClusterContainer">
            <div class="qtClusterParentItem" v-for="(item,index) in ruleList" :key="index">
                <div class="qtClusterParentItemContent">
                    {{ item.allName }}
                </div>

                <div class="qtClusterParentItemChildrenItem" v-for="(cv,ci) in item.children" :key="ci">
                    <div class="qtClusterParentItemChildrenItemName">
                        {{ cv.name }}
                    </div>
                    <qtSwitch v-model="switchObj[cv.id]" @change="applyChange($event,item,cv)" />
                    <div class="qtClusterParentItemChildrenItemEditBtn" @click="openSideMenu(item,cv)">
                        编辑
                    </div>
                    
                </div>
            </div>
        </qtFlexScrollContainer>

        <clusteDialog :CL="CL" :classList="classList" />

        <sideMenuVue :CL="CL" :mapLevelList="mapLevelList" />

    </div>
</template>

<script>
import clusteDialog from './dialog.vue'
import sideMenuVue from './sideMenu.vue';
import pluginsManager from "@p/js/manager";
  
export default {
    name: "qtCluster",
    components:{ clusteDialog, sideMenuVue },
    data(){
        return{
            classTreeData:[],
            classList:[],
            mapLevelList: [],
            ruleList:[],
            switchObj:{},
        }
    },
    created(){
        this.CL = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'cluster'
        })

        this.CL.JU.cluster.on('classTreeMapChange',e=>{
            this.classTreeData = this.CL.JU.cluster.classTreeData
            let classList = []
            this.CL.U.eachTreeData({ tree:this.classTreeData, callback:(item,indexs,parent,parentList)=>{
                if(item.class_keys || item.data_keys){
                    classList.push({
                        ...item,
                        allName:[...parentList,item].map(v=>v.name).join('->')
                    })
                }
            }})
            this.classList = classList
        })

        this.CL.JU.cluster.on('ruleDataMapChange',e=>{
            this.CL.JU.cluster.initCompleted().then(()=>{
                let returnList = []
                this.classList.forEach(v=>{
                    let itemChildren = []
                    for(let i in e){
                        if(e[i].class_id === v.id && e[i].pid === 'root'){
                            this.switchObj[e[i].id] = Boolean(e[i].apply_flag)
                            itemChildren.push(e[i])
                        }
                    }
                    if(itemChildren.length){
                        returnList.push({ ...v, children:itemChildren })
                    }
                })
                this.ruleList = returnList
            })
        })

        this.ML = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'mapLevel'
        })
        this.ML.on('currentLevelListChange',e=>{
            this.mapLevelList = e
        })
    },
    methods:{
        applyChange(e,item,cv){
            let saveList = []
            if(e){
                // 其他变false
                item.children.forEach(v=>{
                    saveList.push({ id:v.id, apply_flag:Number(v.id === cv.id) })
                })
            }else{
                // 自己变false
                saveList.push({ id:cv.id, apply_flag:0 })
            }
            this.CL.JU.cluster.clusterRuleSaveOrUpdate(saveList)
        },
        openSideMenu(classItem,ruleItem){
            this.CL.openSideMenu(classItem,ruleItem)
        },
        addRule(){
            this.CL.openDialog('rule')
        }
    }

}
</script>

<style lang="scss" scoped>
.qtClusterWrapper {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    .qtClusterWrapperHeader{
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-right: 10px;
        .qtClusterTitle{
            color: #3074b0;
            font-weight: bold;
            align-items: center;
        }

        .qtClusterAddBtn{
            background: #e6e6e6;
            border: 1px solid #737373;
            cursor: pointer;
            user-select: none;
            border-radius: 6px;
            padding: 2px 8px;
        }
    }
    .qtClusterContainer{
        margin: 6px 10px 0 10px;
        flex: 1;
        background: #fff;
        border: 1px solid #808080;
        box-sizing: border-box;
        overflow-y: auto;
        .qtClusterParentItem{
            .qtClusterParentItemContent{

            }
            .qtClusterParentItemChildrenItem{
                padding: 0 10px 0 40px;
                display: flex;
                justify-content: space-between;
                .qtClusterParentItemChildrenItemEditBtn{
                    cursor: pointer;
                    user-select: none;
                }
            }
        }
    }
}
</style>