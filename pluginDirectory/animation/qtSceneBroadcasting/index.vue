<template>
    <div class="qtSceneBroadcastingWrapper">
        <sceneManagementDialog class="sceneManagementDialog" ref="sceneManagementDialog" :http="http" :baseUrl="baseUrl" />
        <qtScenePlanAddDialog class="qtScenePlanAddDialog" ref="qtScenePlanAddDialog" :SB="SB" :http="http"
            :baseUrl="baseUrl" />
        <!-- 场景名称 -->
        <div class="qtSceneBroadcastingName">
            <span class="qtSceneBroadcastingNameSpan">联播计划</span>
            <div class="qtSceneBroadcastingNameText" ref="qtSceneBroadcastingNameText" :title="''"
                @contextmenu.prevent="contextmenu($event, scenesInfo.name)">
                {{ scenesInfo.name }}
            </div>
        </div>
        <div class="qtsbBtnsContainer">
            <div class="qtsbBtns">
                <div v-for="(item, index) in qtsbBtns" :key="index" class="qtsbBtnsItem"
                    @click="qtsbBtnsItemClick($event, item, index)" :title="item.label" v-html="item.icon">
                </div>
            </div>
        </div>
        <div class="qtsbPlanListContainer">
            <span class="qtsbPlanListHeader">计划编辑</span>
            <div class="qtsbPlanListContent">
                <div class="qtsbPlanListTree">
                    <qtSceneTree v-model="sceneTree" :treeConfig="sceneTreeConfig" :playControlList="playControlList"
                        @itemContextmenu="itemContextmenu" />
                    <qtContextMenu ref="qtContextMenu" :contextMenuList="contextMenuList"
                        :contextMenuTypeConfig="contextMenuTypeConfig" @contextMenuItemClick="contextMenuItemClick" />
                </div>
                <div class="schemeControlContainer">
                    <div v-for="(item, index) in btns" :key="index" class="btn" @click="btnsItemClick($event, item, index)">
                        {{ item.label }}
                    </div>
                </div>
            </div>
        </div>
        <div class="actionHeader">态势演播</div>
        <scenePlanPlay class="qtPlotAnimationEditPlayFlooterContainer" :A="A" :isDisableSelectPlay="true" />
        <div class="treeRightMenu" v-show="isShowTreeRightMenu"
            :style="`top:${treeRightMenu.top}px;left:${treeRightMenu.left}px;`">
            <div v-for="(item, index) in treeRightMenuList[treeRightMenu.listIndex]" :key="index"
                @mousedown="treeRightMenuItemClick($event, item)" :class="`treeRightMenuRow${item.type || ''}`"
                :style="{ color: item.disabled ? '#ccc' : '#000000' }">
                <span v-html="item.icon" class="btnImg"></span>
                {{ item.name || "" }}
            </div>
        </div>
        <!-- 隐藏input用于实现失焦 -->
        <input class="treeRightMenuHideInput" ref="treeRightMenuHideInput" @blur="closeMenu" @focus="openMenu"
            type="text" />
    </div>
</template>
<script>
import svgConfig from '@p/svgConfig'
import pluginsManager from '@p/js/manager'
import scenePlanPlay from './components/scenePlanPlay.vue'
import sceneManagementDialog from './components/sceneManagementDialog.vue'
import qtScenePlanAddDialog from './components/qtScenePlanAddDialog.vue'
import qtSceneTree from './components/qtSceneTree.vue'
export default {
    name: "qtSceneBroadcasting",
    props: ['http', 'baseUrl'],
    components: { scenePlanPlay, sceneManagementDialog, qtScenePlanAddDialog, qtSceneTree },
    data() {
        return {
            svgConfig,
            treeRightMenu: { top: 100, left: 100, index: [], listIndex: 0 },
            isShowTreeRightMenu: false,
            treeRightMenuList: [
                [
                    { name: "修改联播计划名称" },
                ]
            ],
            scenesInfo: { name: "测试" },
            qtsbBtns: [
                { label: '新建', value: '创建', icon: svgConfig.qtSceneAddIcon },
                { label: '打开', value: '打开', icon: svgConfig.qtSceneOpenIcon },
                { label: '另存', value: '另存', icon: svgConfig.qtSceneSaveIcon },
            ],
            btns: [
                { label: '增加态势场景', value: '增加态势场景' },
                { label: '增加场景章节', value: '增加场景章节' },
            ],
            sceneTreeConfig: [undefined, { checkbox: true, section: true }],
            sceneTree: [],
            playControlList: [],
            contextMenuList: [
                [
                    { name: "选项设置" },
                    { name: "删除" }
                ],
            ],
            contextMenuTypeConfig: ["parent", "name"]
        }
    },
    created() {
        this.A = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'animationEditPlay'
        })
        this.SB = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'qtSceneBroadcasting'
        })
        this.sceneTree = this.SB.sceneTreeList
        this.playControlList = this.SB.playControlList
        this.getTime()
    },
    methods: {
        contextMenuItemClick(item, contextMenu, e) {
            switch (item.name) {
                case "选项设置":
                    this.$refs.qtScenePlanAddDialog.showChangeSettingFlag(contextMenu.item);
                    break;
                case "删除":
                    if (contextMenu.item.type === "parent") {
                        
                    }
                    break;
            }
        },
        itemContextmenu(e, item, index) {
            if (index.length === 1) {
                item.type = "parent"
            }
            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
        getTime() {
            this.sceneTree[0].children.forEach(item => {
                item.playTime = this.A.getTimeStr(item.endTime - item.startTime)
                console.log(item.playTime, 'asdkjaskdj');
            });
        },
        qtsbBtnsItemClick(event, item, index) {
            if (item.value === '创建') {
                this.$refs.sceneManagementDialog.showAddScenePlanFlag()
            }
            else if (item.value === '打开') {
                this.$refs.sceneManagementDialog.showManageScenePlanFlag()
            }
        },
        btnsItemClick(event, item, index) {
            if (item.value === '增加态势场景') {
                this.$refs.qtScenePlanAddDialog.showAddScenarioFlag()
            }
            else if (item.value === '增加场景章节') {
                this.$refs.qtScenePlanAddDialog.showAddScenarioSectionFlag()
            }
        },
        treeRightMenuItemClick(event, item) {
            let dom = this.$refs.qtSceneBroadcastingNameText
            this.resetName(event, dom, true)
        },
        //event 点击事件 dom 重命名项的dom，id重命名项的id，index 重命名项所在树层级index
        resetName(event, dom, isShowOldName) {
            event.preventDefault();
            let that = this;
            //获取div的文本
            let oldHtml = dom.innerText;
            //创建input输入框并赋予属性值
            dom.innerHTML = "";
            let newInput = document.createElement("input");
            newInput.type = "text";
            isShowOldName ? (newInput.value = oldHtml) : (newInput.value = "");
            newInput.style.fontSize = "16px";
            newInput.style.padding = "3px";
            newInput.style.outline = "none";
            newInput.style.boxSizing = "border-box";
            newInput.style.width = "calc(100% + 15px)";
            newInput.style.height = "34px";
            newInput.style.borderRadius = "5px";
            newInput.style.marginLeft = "-7px";
            newInput.style.marginTop = "-7px";
            //将input置入div中
            dom.appendChild(newInput);
            newInput.focus();
            let flag = false;
            document.addEventListener("keydown", keyDownMethod);
            //input失焦事件
            newInput.onblur = function () {
                document.removeEventListener("keydown", keyDownMethod);
                if (newInput.value !== "") {
                    dom.innerHTML = newInput.value;
                } else {
                    dom.innerHTML = oldHtml;
                }
            };
            function keyDownMethod(event) {
                if (event.code === "Enter") {
                    flag = true;
                    newInput.blur();
                } else if (event.code === "Escape") {
                    newInput.blur();
                }
            }
        },
        // 场景名称右键
        contextmenu(e, item) {
            this.treeRightMenu.item = item;
            this.treeRightMenu.top = e.clientY;
            this.treeRightMenu.left = e.clientX;
            this.$refs.treeRightMenuHideInput.focus();
        },
        closeMenu() {
            this.isShowTreeRightMenu = false;
        },
        openMenu() {
            this.isShowTreeRightMenu = true;
        },
    }
}
</script>
<style scoped lang="scss">
.qtSceneBroadcastingWrapper {
    width: 100%;
    height: 100%;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;

    .qtSceneBroadcastingName {
        width: 100%;
        height: 30px;
        display: flex;
        align-items: center;
        margin-top: 0px;
        margin-bottom: 10px;

        .qtSceneBroadcastingNameSpan {
            margin-left: 20px;
        }

        .qtSceneBroadcastingNameText {
            width: 70%;
            height: 100%;
            border: 1px solid #878383;
            padding-left: 6px;
            border-radius: 6px;
            box-sizing: border-box;
            line-height: 30px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            margin-left: 5px;
        }
    }

    .qtsbBtnsContainer {
        display: flex;
        align-items: center;
        margin-bottom: 4px;
        margin-left: 83px;

        .qtsbBtns {
            display: flex;
            height: 100%;

            .qtsbBtnsItem {
                flex: 1;
                background: #e6e6e6;
                border: 1px solid #737373;
                border-radius: 6px;
                display: flex;
                justify-content: center;
                align-items: center;
                cursor: pointer;
                user-select: none;
                margin-right: 10px;
                width: 30px;
                height: 30px;
            }
        }
    }

    .qtsbPlanListContainer {
        flex: 1;
        display: flex;
        flex-direction: column;
        margin-top: 20px;

        .qtsbPlanListHeader {
            color: #3074b0;
            font-weight: bold;
            display: flex;
            align-items: center;
        }

        .qtsbPlanListContent {
            flex: 1;
            padding: 10px 10px 0 20px;
            display: flex;
            flex-direction: column;
            grid-gap: 10px;

            .schemeControlContainer {
                display: flex;
                justify-content: center;
                margin-bottom: 30px;

                .btn {
                    height: 30px;
                    border: 1px solid #4d4d4d;
                    background: #e6e6e6;
                    border-radius: 6px;
                    line-height: 24px;
                    cursor: pointer;
                    user-select: none;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 0 20px;
                    margin: 0 10px;
                }
            }

            .qtsbPlanListTree {
                background: #fff;
                border: 1px solid #a8a8a8;
                flex: 1;
                padding: 4px 0 4px 4px;
            }
        }

    }

    .actionHeader {
        color: #3074b0;
        font-weight: bold;
        display: flex;
        align-items: center;

        i {
            width: 18px;
            height: 18px;
            display: inline-block;
            margin-left: 10px;
            cursor: pointer;
            user-select: none;
        }
    }

    .qtPlotAnimationEditPlayFlooterContainer {
        padding: 10px 10px 0 20px;
    }

    .sceneManagementDialog,
    .qtScenePlanAddDialog {
        position: absolute;
        top: 10px;
        left: 420px;
    }

    .treeRightMenu {
        position: fixed;
        background: #fff;
        border: solid 1px #7f7f7f;
        padding: 10px;
        z-index: 11;
        display: flex;
        flex-direction: column;
        grid-gap: 10px;

        .treeRightMenuRow {
            display: flex;
            cursor: pointer;
            user-select: none;

            &:hover {
                background: #ffe699;
            }
        }

        .treeRightMenuRowDashline {
            height: 1px;
            border-bottom: 1px solid #d9d9d9;
        }
    }
}

.treeRightMenuHideInput {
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
</style>