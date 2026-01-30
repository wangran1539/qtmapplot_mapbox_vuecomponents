<template>
    <dialogWrapper
            class="qtRegionalThemesDialogWrapper"
            :style="contentStyle"
            v-show="dialogVisible"
            :dialogTitle="title"
            :isShowClose="true"
            @close="closeDialog">
        <div class="qtEventWallTable" ref="qtEventWallTable">
            <div v-for="(item, key ,index) in tableList" :key="key">
                <div class="qtEventWallTableList" >
                    <div class="qtEventWallTableCircle">
                        <span>{{ index +1}}</span>
                        <div class="circleLine" ref="circleLine" v-show="(Object.keys(tableList).length - 1) - index != 0"></div>
                    </div>
                    <div class="qtEventWallTableContent" ref="qtEventWallTableContent">
                        <div class="contentHead">
                            <div class="headLeft">
                                <p class="country" v-html="getImg(item.country)" >
                                </p>
                                <div class="classStyle" :style="{'background':typeColorDict[item.type],'border-color':'#b9c0c9'}">
                                    <span>{{item.type}}</span>
                                </div>
                                <span class="time">{{item.date}}</span>
                            </div>
                            <div class="headRight">
                                <!-- <p v-html="svgConfig.qtEventWallLocation" @click="tableItemClick(item)"></p> -->
                                <!-- <p v-html="svgConfig.qtEventWallDetails" @mousedown="operateClick($event, item)"
                                    ref="qtEventWallDetails" @mouseover="pickerOver" @mouseout="pickerOut"></p> -->
                            </div>
                        </div>
                        <div class="contentBody">
                            <span>{{ item.title }}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="operate" ref="operate" v-show="operateShow"
                :style="{ top: operateStyleTop + 'px', left: operateStyleLeft + 'px' }" @mouseover="pickerOver"
                @mouseout="pickerOut">
                <div class="select" v-for="(item, index) in selectList" :key="index" @click="btnClick(item, index)">
                    <div v-html="item.svg"></div>
                    <span>{{ item.name }}</span>
                </div>
            </div>
            <!-- 隐藏的input用来实现失焦关闭 -->
            <input class="qtEventWallTableInput" ref="qtEventWallTableInput" @blur="closePicker" @focus="openPicker"
                type="text">
        </div>
    </dialogWrapper>
</template>
<script>
import svgConfig from '@p/svgConfig'
import dialogWrapper from "./components/dialogWrapper.vue"
export default {
    name: 'qtEventWall',
    components:{dialogWrapper},
    props: {
        tableList: {
            type: Object,
            default: () => {
                return {}
            }
        },
        title:{
            type: String,
            default: () => {
                return "事件墙"
            }
        },
        contentStyle:{
            type: String,
            default: () => {
                return "top:0;right:0;"
            }
        }
    },
    data() {
        return {
            svgConfig,
            typeColorDict:{
                "军事":"#e3f6e7",
                "政治":"#f3eae3",
                "外交":"#c8eaf3",
                "社会":"#cb97eb",
                "军事":"#e3f6e7",
                "战役":"#d84b4b"
            },
            tableItem: {},
            operateShow: false,
            isOnFocus: false,
            selectList: [{
                name: "事件回退",
                svg: svgConfig.qtEventBack
            }, {
                name: "坐标拾取",
                svg: svgConfig.qtEventLocation
            }, {
                name: "编辑",
                svg: svgConfig.qtEventEdit
            }, {
                name: "删除",
                svg: svgConfig.qtEventDel
            }],
            operateStyleTop: 0,
            operateStyleLeft: 0,
            customTableList: [],
            deductionTableList: [],
            dialogVisible:false
        }
    },
    watch: {
        tableList: {
            handler(val) {
                if (val && val.length) {
                    this.$nextTick(() => {
                        this.$refs['circleLine'].forEach((element, index) => {
                            element.style.height = this.$refs['qtEventWallTableContent'][index].clientHeight + 'px'
                            element.style.bottom = '-' + this.$refs['qtEventWallTableContent'][index].clientHeight + 'px'
                        })
                    })
                }
            },
            immediate: true
        },
    },
    mounted() {

    },
    methods: {
        closeDialog(){
            this.dialogVisible=false
        },
        pickerOver() {//设置移入移出状态
            this.isOnFocus = true
        },
        pickerOut() {//设置移入移出状态
            this.isOnFocus = false
        },
        closePicker() {
            //判断鼠标是否在弹框内
            if (this.isOnFocus) {//在：不关闭弹框并使input再次聚焦
                this.$refs.qtEventWallTableInput.focus()
            } else {//不在：关闭弹框
                this.operateShow = false
            }
        },
        openPicker() {
            this.operateShow = true
        },
        getDate(date) {
            if (!date) return ""
            return date.substr(5)
        },
        getImg(type) {
            if (!type) return ""
            let itemSvg
            for(let i in PlotDict){
                if(PlotDict[i].name === type){
                    itemSvg = PlotDict[i].html.replace('<%=width%>',25).replace('<%=height%>',18)
                    break
                }
            }
            if (itemSvg) {
                return itemSvg
            } else {
                return ""
            } 
        },
        tableItemClick (item) {
                this.$emit("tableItem", item)
        },
        operateClick(e, item) {
            if (item.groupId != 0) {
                this.selectList = [{
                    name: "事件回退",
                    svg: svgConfig.qtEventBack
                }, {
                    name: "坐标拾取",
                    svg: svgConfig.qtEventLocation
                }, {
                    name: "编辑",
                    svg: svgConfig.qtEventEdit
                }, {
                    name: "删除",
                    svg: svgConfig.qtEventDel
                }]
            } else {
                this.selectList = [{
                    name: "事件回退",
                    svg: svgConfig.qtEventBack
                }, {
                    name: "坐标拾取",
                    svg: svgConfig.qtEventLocation
                }]
            }
            this.operateStyleTop = e.clientY - 40
            this.operateStyleLeft = e.clientX - 112
            this.operateShow = true
            this.tableItem = item
            this.$refs.qtEventWallTableInput.focus()
            this.isOnFocus = true
        },
        btnClick(item, index) {
            switch (item.name) {
                case "事件回退":
                    this.$emit("eventBack", this.tableItem, true)
                    // this.$set(item, 'name', "恢复初始")
                    break;
                case "恢复初始": this.removeEventFeature();
                    break;
                case "坐标拾取": break;
                case "编辑": this.$emit("edit", this.tableItem);
                    break;
                case "删除":
                    this.$emit("del", this.tableItem)
                    break;
                default:
                    break;
            }
            this.isOnFocus = false
            this.$refs.qtEventWallTableInput.blur()
        },
    }
}
</script>
<style lang="scss" scoped>
.qtRegionalThemesDialogWrapper{
    .qtEventWallTable {
        padding: 10px;
        height: 800px;
        overflow-y: auto;
        width: 360px;
        border: 2px solid #597085;
        background: rgba($color: #fff, $alpha: 0.5);

        &::-webkit-scrollbar-thumb {
            background-color: #98ABBD;
        }

        &::-webkit-scrollbar-track {
            background-color: transparent;
        }

        &::-webkit-scrollbar {
            width: 4px;
            border-radius: 50%;
        }

        .qtEventWallTableList {
            display: flex;
            align-items: center;

            .qtEventWallTableCircle {
                position: relative;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background-color: #D9E6F2;
                border: 1px solid #C3CDD4;
                text-align: center;
                line-height: 40px;
                font-weight: bold;

                .circleLine {
                    position: absolute;
                    bottom: -100px;
                    width: 2px;
                    height: 100px;
                    background-color: #C6D3E6;
                    margin-left: 50%;
                }
            }

            .qtEventWallTableContent {
                // min-height: 100px;
                border: 1px solid #B9C0C9;
                width: calc(100% - 50px);
                margin-left: 10px;
                border-radius: 6px;
                margin-top: 10px;
                position: relative;
                background-color: #DDE7EF;
                user-select: none;

                &::before {
                    position: absolute;
                    bottom: calc(50% - 5px);
                    left: -20px;
                    display: block;
                    font-size: 0;
                    line-height: 0;
                    border-color: transparent #B9C0C9 transparent transparent;
                    border-style: solid;
                    border-width: 10px;
                    content: "";
                }

                &::after {
                    left: -19px;
                    border-color: transparent #DDE7EF transparent transparent;
                    position: absolute;
                    bottom: calc(50% - 5px);
                    display: block;
                    font-size: 0;
                    line-height: 0;
                    border-style: solid;
                    border-width: 10px;
                    content: "";
                }

                .contentHead {
                    width: 100%;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-top: 10px;

                    .headLeft {
                        padding-left: 10px;
                        display: flex;
                        align-items: center;

                        .country {
                            width: 30px;
                            height: 18px;
                            margin-right: 4px;
                        }
                        .classStyle{
                            width: 40px;
                            height: 18px;
                            border: 1px solid #ccc;
                            font-size: 10px;
                            text-align: center;
                            line-height: 18px;
                        }

                        .tag {
                            width: 35px;
                            height: 18px;
                            margin-left: 5px;
                        }

                        .time {
                            margin-left: 10px;
                            font-family: system-ui;
                        }
                    }

                    .headRight {
                        padding-right: 10px;
                        display: flex;
                        align-items: center;

                        p {
                            width: 25px;
                            height: 25px;
                            cursor: pointer;

                            &:nth-child(2) {
                                &:hover {
                                    background-color: #CED8DE;
                                    border-radius: 5px;
                                }
                            }
                        }
                    }
                }

                .contentBody {
                    width: 94%;
                    padding: 10px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;

                }
            }
        }

        .operate {
            position: absolute;
            background-color: #EBF0F3;
            border-radius: 5px;
            box-shadow: 2px 2px 5px #00000080;
            width: 120px;
            min-height: 30px;
            padding: 5px;

            .select {
                width: calc(100% - 10px);
                height: 30px;
                border-radius: 5px;
                display: flex;
                align-items: center;
                padding: 0 5px;
                margin-bottom: 5px;
                cursor: pointer;

                &:hover {
                    background-color: #B3DAA8;
                }

                div {
                    width: 25px;
                    height: 25px;
                }
            }
        }

    }

    .qtEventWallTableInput {
        position: fixed;
        width: 0px;
        height: 0px;
        overflow: hidden;
        max-width: 0px;
        max-height: 0px;
        border: 0;
        left: -100%;
        top: -100%;
    }
}

</style>