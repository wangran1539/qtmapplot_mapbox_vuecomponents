<template>
    <div class="qtAggregationCCDContainer">
        <div class="AggregationCCDtitle">敌我方的标号的颜色</div>
        <div class="AggregationCCDtitle" style="margin-top:4px">将使用按照"预设立场"中第一个立场的颜色</div>
        <!-- table顶部 -->
        <div class="AggregationCCDTable AggregationCCDTableTitle">
            <div class="AggregationCCDTableContainer" style="border-bottom: none;">
                <div class="AggregationCCDTableLeft"> 敌我 </div>
                <div class="AggregationCCDTableRight"> 预设立场 </div>
            </div>
        </div>
        <!-- table内容 -->
        <div class="AggregationCCDTable">
            <div class="AggregationCCDTableContainer" :class="{ AggregationCCDTableBlack: index % 2 !== 0,AggregationCCDTableWhite:index % 2 === 0 }" v-for="(item,index) in classConfigData" :key="index" >
                <div class="AggregationCCDTableLeft" @contextmenu.prevent="itemContextmenu($event,item,index)">
                    <div>{{item.name}}</div>
                    <input v-if="item.id === inputShow"  class="AggregationCCDTableLeftinput" type="text" v-model="item.name" @change="changeName(item)">
                </div>
                <div class="AggregationCCDTableRight">
                    <div class="AggregationCCDTableStyleList">
                        <div class="AggregationCCDTableStyleItem" v-for="(styleItem,styleIndex) in item.styleChildren" :key="styleIndex" > {{styleItemName(styleItem.name)}}、 </div>
                        <!-- <div class="AggregationCCDTableStyleItem" v-if="!item.styleChildren.length">暂无预设立场</div> -->
                    </div>
                    <el-popover
                        placement="right"
                        width="80"
                        trigger="click"
                        popper-class="popper"
                        @show="openCheckCountry(item)"
                    >
                        <div class="AggregationCountryList">
                            <qtThreeStatueCheckBox
                                v-for="(itemCheckBox, key) in standpointList"
                                v-model="itemCheckBox.checked"
                                :key="key"
                                :label="itemCheckBox.name"
                                :isThreeStatu = itemCheckBox.isThreeStatu
                                @change="changeConfig($event, itemCheckBox,item)"
                            />
                        </div>
                        <div class="countryText" slot="reference">
                            <div class="AggregationCCDTableRightSvg" v-html="svgConfig.toolBarEagleEyeSet"></div>
                        </div>
                    </el-popover>
                </div>
            </div>
        </div>
        <!-- table + 号 增加table内容 -->
        <div class="AggregationCCDTable" style="border-top:none">
            <div class="AggregationCCDTableContainer" :class="{ AggregationCCDTableWhite: classConfigData.length % 2 === 0}">
                <div class="AggregationCCDTableLeft" style="cursor:pointer" @click="addConfig()"> + </div>
                <div class="AggregationCCDTableRight"></div>
            </div>
        </div>
        <div class="AggregationCCDButton">
            <div class="ButtonSure" style="margin-right:10px" @click="close">确定</div>
            <div class="ButtonSure" style="margin-left:10px" @click="close">取消</div>
        </div>
        <!-- 右击菜单 -->
        <qtContextMenu  ref="qtContextMenu" :contextMenuList="contextMenuList"  @contextMenuItemClick="contextMenuItemClick"/>
    </div>
</template>
 
<script>
import svgConfig from "@p/svgConfig";

export default {
    props: ["AE",'classConfigData','treeData'],
    data(){
        return{
            svgConfig,
            allStyleChildrenList:[], //所有的预设立场id集合
            standpointIdList:[], //当前默认立场id集合
            contextMenuList:[
                [
                    { name: "重命名" },
                    { name: "删除" },
                ],
            ],
            inputShow:false,
            standpointList:[],
        }
    },
    methods:{
        close(){
            this.$emit("closeDia")
        },
        // 打开立场列表
        openCheckCountry(checkItem) {
            let checkArr = []
            checkItem.styleChildren.forEach(element =>{
                checkArr.push(element.name)
            })
            this.standpointList.forEach(item =>{
                item.checked = checkArr.includes(item.id) ? true : false;
            })
        },
        async addConfig(){
            let param = {
                name:"新增分类",
                pid:this.treeData.空间关系[0].children[1].id
            }
            await this.AE.D.managerSaveOrUpdateBatch([param])
            this.AE.getTypeTreeById()
        },
        async changeConfig(flag, itemCheckBox,item){
            // itemCheckBox  选择的立场   item 立场所在的的分类
            this.allStyleChildrenList = []
            this.classConfigData.forEach(element => {
                element.styleChildren.forEach(childrenItem =>{
                    this.allStyleChildrenList.push(childrenItem.name)
                })
            })
            if(flag){
                //如果在别的分类中已经有了的话先删除 然后再添加
                if(this.allStyleChildrenList.includes(itemCheckBox.id)){
                    let itemIn = null
                    this.classConfigData.forEach(allItem =>{
                        allItem.styleChildren.forEach(childrenItem =>{
                            if(childrenItem.name === itemCheckBox.id){
                                itemIn = allItem
                            }
                        })
                    })
                    let param = []
                    itemIn.styleChildren.forEach(styleItem =>{
                        if(styleItem.name === itemCheckBox.id){
                             param.push(styleItem.id)
                        }
                    })
                    this.AE.D.styleDeleteBatch(param)
                }
                let param = {
                    name:itemCheckBox.id,
                    speciesId:item.id
                }
                await this.AE.D.styleSaveOrUpdateBatch([param])
            }else{
                this.delStyle(itemCheckBox,item)
            }
            this.AE.getTypeTreeById()
        },
        delStyle(itemCheckBox,item){
            let param = []
            let styleChildrenArr = []
            item.styleChildren.forEach(itemChildren =>{
                styleChildrenArr.push(itemChildren.name)
                if(styleChildrenArr.includes(itemCheckBox.id)){
                    param.push(itemChildren.id)
                }
            })
            this.AE.D.styleDeleteBatch(param)
        },
        itemContextmenu(e, item, index) {
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        contextMenuItemClick(item, contextMenu, e) {
            switch (item.name) {
                case "重命名":
                    this.inputShow = contextMenu.item.id
                break;
                case "删除":
                    let param = []
                    param.push(contextMenu.item.id)
                    this.AE.D.managerDeleteBatch(param)
                    this.AE.getTypeTreeById()
                break;
            }
        },
        async changeName(item){
            let param = {
                name:item.name,
                pid:item.pid,
                id:item.id,
            }
            await this.AE.D.managerSaveOrUpdateBatch([param])
            this.AE.getTypeTreeById()
            this.inputShow = null
        },
        styleItemName(name){
            const standpointList = this.AE.DATAPASSAGE("countryColorAdmin","nowStandpoint").positionVOS
            const styleItem=standpointList.find(item =>name===item.id)
            return styleItem?styleItem.name:""
        }
    },
};
</script>

<style scoped lang="scss">
.qtAggregationCCDContainer {
    width: calc(100% - 40px);
    padding: 20px;
    .AggregationCCDTableTitle{
        background: #66666640;
        margin-top: 10px;
    }
    .AggregationCCDTable{
        width: 100%;
        border: 1px solid #929292;
        border-bottom: none;
        .AggregationCCDTableBlack{
            background: #f0f0f0;
        }
        .AggregationCCDTableWhite{
            background: #ffffff;
        }
        .AggregationCCDTableContainer{
            display: flex;
            border-bottom: 1px solid #929292;
            .AggregationCCDTableLeft{
                border-right: 1px solid #929292;
                text-align: center;
                width: 90px;
                height: 25px;
                line-height: 25px;
                cursor: pointer;
                position: relative;
                padding: 4px;
                .AggregationCCDTableLeftinput{
                    width: 100%;
                    height: 100%;
                    font-weight: 600;
                    border: none;
                    box-sizing: border-box;
                    outline: none;
                    position: absolute;
                    text-align: center;
                    left: 0px;
                    top: 0px;
                }
            }
             .AggregationCCDTableRight{
                flex: 1;
                text-align: center;
                line-height: 25px;
                position: relative;
                padding: 4px;

                .AggregationCCDTableRightSvg{
                    position: absolute;
                    top: 2px;
                    right: 10px;
                    cursor: pointer;
                    ::v-deep svg{
                        width: 50%;
                        height: 50%;
                        background: #333;
                    }
                }
                .AggregationCCDTableStyleList{
                    display: flex;
                    justify-content: center;
                    .AggregationCCDTableStyleItem{
                        overflow: hidden;
                        white-space: nowrap;
                        text-overflow: ellipsis;
                    }
                }
            }
        }
    }
    .AggregationCCDButton{
        display: flex;
        justify-content: center;
        margin-top: 20px;
        .ButtonSure{
            padding: 4px 15px;
            border: 1px solid #000000;
            border-radius: 6px;
            cursor: pointer;
            user-select: none;
            background: #e6e6e6;
        }
    }
}
</style>