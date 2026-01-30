<template>
    <div class="BattlefieldEnvironmentTreeWrapper">
        <div class="BattlefieldEnvironmentTreeContainer">
            <div class="BattlefieldEnvironmentTreeItem" v-for="(item,index) in treeDataList" :key="index">
                <div class="BETreeItemTitle" @click="item.ExpandBtn = !item.ExpandBtn">
                    <div class="treeExpandBtn" :style="`transform: rotate(${item.ExpandBtn ? 225 : 135}deg);`"></div>
                    <div class="BETreeItemName">{{item.name}}</div>
                </div>
                <div class="BETreeItemTitleChildren" v-for="(itemChildren,indexChildren) in item.children" :key="indexChildren" v-show="item.ExpandBtn">
                    <div class="BETreeItemTitleChildrenItem">
                        <div class="BETreeItemTitleChildrenItemLeft">
                            <tsbhCheckbox class="BETreeChildrenItemCheckbox" v-model="itemChildren.check" @change="addMapStyle(itemChildren,indexChildren)" />
                            <div class="BETreeChildrenItemName">{{itemChildren.name}}</div>
                        </div>
                        <!-- <qtSelect class="BETreeChildrenItemSelect" v-model="itemChildren.selectList[0].value" :selectList="itemChildren.selectList" @change="changeStyle()" /> -->
                    </div>
                    <gradientColorVue class="gradientColor" v-if="colorShow === indexChildren" :colors="getItemColor(itemChildren.style[0])" :CD="CD"  :colorShowItem="itemChildren" :http="http" :baseUrl="baseUrl" @diaStatuChange="diaStatuChange"/>
                </div>
            </div>
            <qtDialogWrapper class="gradientColorDialog"  dialogTitle="样式编辑" v-if="gradientColorDiaShow" :isShowClose="true"   @close="gradientColorDiaShow = false">
                    <gradientColorDialogVue :checkStyleColorItem="checkStyleColorItem" :CD="CD" :http="http" :baseUrl="baseUrl" @closeDia="gradientColorDiaShow = false" />
            </qtDialogWrapper>
        </div>
    </div>
</template>

<script>
import gradientColorVue from './gradientColor.vue';
import gradientColorDialogVue from './gradientColorDialog.vue';

export default {
    name: "qtNewBattlefieldEnvironment",
    props: ["http", "baseUrl","treeDataList",'CD'],
    components:{
        gradientColorVue,gradientColorDialogVue
    },
    data() {
        return { 
            colorShow:null,
            gradientColorDiaShow:false,
            checkStyleColorItem:null,
            treeDataLists:null
        };
    },
    created(){
        this.CD.on('listInit',e =>{
            this.treeDataLists = e
            this.treeDataList.forEach(element => {
                this.checkStyleColorItem = element.children.filter(item => item.check === true)[0];
            });
        })
    },
    mounted(){
        // return new Promise((resolve, reject) => {
        //     const checkData = async () => {
        //         if (this.CD.treeMHDataList && this.treeDataLists) {
        //             for (let i = 0;i<this.CD.treeMHDataList.children.length;i++){
        //                 for (let j = 0;j<this.treeDataLists.length;j++){
        //                     if(this.CD.treeMHDataList.children[i].id === this.treeDataLists[j].bind_id){
        //                         this.colorShow = i
        //                         console.log(this.colorShow);debugger
        //                         break
        //                     }
        //                 }
        //             }
        //         } else {
        //             this.timerIds = setTimeout(checkData, 300);
        //         }
        //     };
        //     checkData();
        // });
        this.colorShow = 0
    },
    methods: {
        changeTitleData(){},
        search(){},
        addMapStyle(item,index){
            this.checkStyleColorItem = item
            let nodes = [{ bind_id: item.id}]
            this.CD.getMHMapStyle(item)
            if(item.check){
                this.colorShow = index
                //这里添加到场景
                this.CD.JU.scene.bindNodesToScene(nodes,'meteorologyHydrology')
            }else{
                this.colorShow = null
                //从场景解绑  
                this.CD.JU.scene.unBindNodesToScene(nodes,'meteorologyHydrology')
                this.CD.removeStyle(item)
            }
            this.gradientColorDiaShow = false
        },
     
        //设置弹框的打开和关闭
        diaStatuChange(){
            this.gradientColorDiaShow = !this.gradientColorDiaShow
        },
        //获取颜色列表
        getItemColor(colorList){
           return this.CD.getItemColor(colorList)
        }
    },
}
</script>

<style lang="scss" scoped>
.BattlefieldEnvironmentTreeWrapper{
    padding: 0 10px 0px 10px;
    box-sizing: border-box;
    border: 1px solid black;
    background: #fff;
    height: 90%;
    margin-top: 10px;
    overflow: hidden;
    overflow-y: auto;
    margin-left: 10px;
    .BattlefieldEnvironmentTreeItem{
        cursor: pointer;
        .BETreeItemTitle{
            display: flex;
            align-items: center;
            user-select: none;
            margin-top: 10px;
            .treeExpandBtn{
                width: 6px;
                margin-right: 8px;
                height: 6px;
                border-left: 1px solid #303030;
                border-top: 1px solid #303030;
                transform: rotate(225deg);
            }
        }
    }
    .BETreeItemTitleChildren{
        .BETreeItemTitleChildrenItem{
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-left: 15px;
            margin-top: 10px;
            .BETreeItemTitleChildrenItemLeft{
                display: flex;
                align-items: center;
                .BETreeChildrenItemCheckbox{
                    margin-right: 5px;
                }
            }
            .BETreeChildrenItemSelect{
                width: 40%;
                height: 30px;
            }
        }
    }
    .gradientColor{
        position: fixed;
        right: 40px;
        bottom: 50px;
    }
    .gradientColorDialog{
        position: fixed;
        top: 500px;
        left: 1650px;
    }
}
</style>