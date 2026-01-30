<template>
    <div class="qtQuickGetStart">
        <div class="qtQuickGetStartBtn" @click="btnClick" v-if="isShowBtn">
            ?
        </div>
        <div class="qtQuickGetStartNav" v-if="isNavShow">
            <div
                :class="{
                    qtQuickGetStartNavLi: true,
                    qtQuickGetStartNavLiActive: checkIndex === index,
                }"
                v-for="(item, index) in navTextData"
                :key="index"
                @click="checkIndex = index"
            >
                {{ item.text }}
            </div>
        </div>
        <div
            class="qtQuickGetStartContent"
            v-if="isNavShow && checkIndex !== ''"
        >
            <div
                class="qtQuickGetStartContentLi"
                v-for="(item, index) in navTextData[checkIndex].desc"
                :key="index"
            >
                {{ item }}
            </div>
        </div>
    </div>
</template>

<script>
import pluginsManager from "@p/js/manager";
import svgConfig from "@p/svgConfig";
export default {
    name: "qtQuickGetStart",
    props: ["http", "baseUrl"],
    data() {
        return {
            isShowBtn: true,
            svgConfig,
            navTextData: [
                {
                    text: "第1步:创建态势场景",
                    desc: [
                        "第一步创建态势场景",
                        "第一步，先来态势场景模块创建你的场景吧！",
                        "点击左侧态势场景模块，选择态势场景，在这里你可以新建场景和打开场景。",
                        "可以输入名称、分类进行场景新建，分类支持选择已有分类，也可以输入新的分类名称进行新增分类，点击确定就可以完成场景创建啦！",
                        "点击打开，当前用户下所有的场景以分类的方式进行，你可以点击分类，寻找该分类下的场景，右键可以针对场景进行打开、协同、共享、导出、删除操作。",
                        "场景打开后，这里显示你目前打开的场景名称，场景编辑中显示当前场景中的所有数据信息。右键点击标绘图可进行创建、添加新的标绘图。您可以选中某一张标绘图，可以通过点击小眼睛开关进行标绘图显隐控制，点击编辑小按钮就可以进行标绘图编辑啦！",
                    ],
                },
                {
                    text: "第2步:编辑标绘图",
                    desc: [
                        "第二步编辑标绘图",
                        "第二步，来态势标绘模块编辑你的标绘图吧！",
                        "点击左侧态势标绘模块，点击常规标号，可从标号分类中选择自己要使用的标号，选中后，光标移动到要绘制的地图上，出现十字光标，在你想要添加标号的位置上左键点击即可添加一个标号，可连续添加，鼠标右键退出添加标号。",
                        "你也可以在高级标绘中体验更高阶的标绘功能，如通过坐标定位、地名定位进行标注，以及对标号进行线段连线、截取、形状组合、分割、缓存区等设置；",
                        "在智能标绘中，标绘功能结合AI能力，可以让你通过输入一段文本，自动识别标绘内容进行标绘上图！",
                        "内置丰富、专业的军标库，快来标绘吧！",
                    ],
                },
                {
                    text: "第3步:态势演播",
                    desc: [
                        "第三步态势演播",
                        "第三步，来态势演播进行你的动画效果标记吧！",
                        "点击态势场景模块中的态势演播功能，显示当前场景下的所有章节列表，章节是为整体的演播计划进行分组，双击某一章节进行章节编辑。可以通过给标号加动作效果、增加相机、字幕、根据时间线调整不同效果来调整你演播的效果。",
                        "可以通过行动预览查看编排好的演播内容！",
                    ],
                },
                {
                    text: "第4步:场景联播",
                    desc: [
                        "第四步场景联播",
                        "第四步，来场景联播将多个场景进行联播编排吧！",
                        "点击态势场景模块中的态势联播，可创建、打开联播计划，联播计划中可以进行场景的增加、场景切换的动效编排，以及针对播放效果进行多功能播放控制。",
                    ],
                },
            ],
            checkIndex: "",
            isNavShow: false,
        };
    },
    created() {
    },
    mounted() {},
    methods: {
        btnClick() {
            this.isNavShow = !this.isNavShow;
            this.checkIndex = "";
        },
    },
};
</script>

<style lang="scss" scoped>
.qtQuickGetStart {
    display: flex;
    justify-content: center;
    position: relative;
    .qtQuickGetStartContent {
        border: 1px solid #ededed;
        background: #ffffff;
        box-sizing: border-box;
        width: 650px;
        position: absolute;
        padding: 10px;
        left: 260px;
        bottom: -60px;
        .qtQuickGetStartContentLi {
            margin-bottom: 5px;
        }
        .qtQuickGetStartContentLi:last-child {
            margin: 0;
        }
        .qtQuickGetStartContentLi:first-child {
            font-weight: 600;
        }
    }
    .qtQuickGetStartNav {
        border: 1px solid #ededed;
        background: #ffffff;
        box-sizing: border-box;
        width: 190px;
        position: absolute;
        padding: 8px 10px;
        left: 70px;
        top: 50%;
        transform: translateY(-50%);
        cursor: pointer;
        user-select: none;
        .qtQuickGetStartNavLi {
            padding: 5px;
            border-bottom: 2px solid #f2f2f2;
        }
        .qtQuickGetStartNavLiActive {
            color: #4990fa;
        }
        .qtQuickGetStartNavLi:last-child {
            border: none;
        }
    }
    .qtQuickGetStartBtn {
        width: 26px;
        height: 26px;
        box-sizing: border-box;
        cursor: pointer;
        user-select: none;
        border-radius: 14px;
        text-align: center;
        background: #7c9ac0;
        line-height: 26px;
        color: #284977;
        font-weight: bold;
    }
}
</style>