<template>
    <div class="qsctEditingWrapper">
        <div class="qsctEditingHeader">
            <span class="qsctEditingTitle">
                统计图表编辑
                <i class="qsctEditingClose" v-html="svgConfig.qtToolBarCloseGray" @click="close"></i>
            </span>
            <div class="qsctEditingHeaderContent">
                <div class="qsctEditingHeaderItem" style="flex:1">
                    <div class="qsctEditingHeaderItemLabel"> 图表名称 </div>
                    <qtTextInput class="qsctEditingHeaderItemInput" v-model="chartData.name" :placeholder="`请输入名称`" />
                </div>
                <div class="qsctEditingHeaderItem">
                    <div class="qsctEditingHeaderItemLabel"> 分类 </div>
                    <qtSelectInput class="qsctEditingHeaderItemInput" v-model="chartData.pid" :selectList="SCT.D.treeData[0].children" :placeholder="`请输入或选择分类`" :defaultProps="{label:'name',value:'id'}"/>
                </div>
            </div>
        </div>
        <div class="qsctEditingTab">
            <div class="qsctEditingTabItem" :class="{ qsctEditingTabItemCheck: item.key === tabCheckKey }" v-for="(item, index) in tabList" :key="index" @click="qtThemesEditTabItemClick(item)">
                {{ item.label }}
            </div>
        </div>
        <div class="qsctEditingContent">
            <styleEditing ref="styleEditing" v-show="tabCheckKey==='chartStyle'" :SCT="SCT"/>
            <dataEditing ref="dataEditing" v-show="tabCheckKey==='chartData'" :SCT="SCT"/>
        </div>
        <createColorThemeDialog class="createColorThemeDialog" ref="createColorThemeDialog" :SCT="SCT"/>
        <addDataDialog class="addDataDialog" ref="addDataDialog" :SCT="SCT" :chartData="chartData"/>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import styleEditing  from './styleEditing.vue'
import dataEditing from './dataEditing.vue'
import createColorThemeDialog from '../dialog/createColorTheme.vue'
import addDataDialog from '../dialog/addData.vue'



export default {
    props: ["SCT"],
    components: { styleEditing,dataEditing,createColorThemeDialog,addDataDialog},
    data() {
        return {
            svgConfig,
            tabCheckKey: 'chartStyle',
            tabList: [
                { label: '图表样式', key: 'chartStyle' },
                { label: '数据编辑', key: 'chartData' },
            ],
            chartData: {},
        }
    },
    created() {},
    methods: {
        open(chartItem) {
            this.tabCheckKey = 'chartStyle'
            this.chartData = chartItem
            this.$refs.styleEditing.init(this.chartData)
            this.$refs.dataEditing.init(this.chartData)
        },

        qtThemesEditTabItemClick(item) {
            this.tabCheckKey = item.key
        },
        close() {
            this.$emit("close")
        },
        openColorTheme(type) {
            this.$refs.createColorThemeDialog.open(this.chartData,type)
        },
        addData(from) {
            this.$refs.addDataDialog.open(from)
        }
    }
}
</script>

<style lang="scss" scoped>
.qsctEditingWrapper {
    display: flex;
    flex-direction: column;
    background: #f3f3f3;
    height: 100%;
    width: 100%;
    padding: 42px 36px 60px 44px;
    box-sizing: border-box;
    position: relative;
    &::after {
        content: "";
        height: 100%;
        width: 15px;
        position: absolute;
        top: 0;
        right: -15px;
        background: linear-gradient(90deg, rgba(0, 0, 0, 0.4), transparent);
    }
    .qsctEditingHeader {
        .qsctEditingTitle {
            font-size: 24px;
            font-weight: 500;
            display: flex;
            color: #161616;
            margin-bottom: 14px;
            .qsctEditingClose {
                cursor: pointer;
                user-select: none;
                width: 24px;
                height: 24px;
                display: inline-block;
                margin-left: 10px;
                margin: auto 0 auto 10px;
            }
        }
        .qsctEditingHeaderContent {
            display: flex;
            grid-gap: 24px;
            .qsctEditingHeaderItem {
                display: flex;
                height: 30px;
                grid-gap: 6px;
                .qsctEditingHeaderItemLabel {
                    display: flex;
                    align-items: center;
                    color: #161616;
                }
                .qsctEditingHeaderItemInput {
                    height: 100%;
                    flex: 1;
                }
            }
        }
    }
    .qsctEditingTab {
        display: flex;
        border-bottom: 1px solid #808080;
        margin-bottom: 14px;
        .qsctEditingTabItem {
            padding: 10px 15px;
            margin-right: 10px;
            font-size: 18px;
            font-weight: bold;
            position: relative;
            color: #a6a6a6;
            cursor: pointer;
            user-select: none;
        }

        .qsctEditingTabItemCheck {
            color: #0f5ea4;
            &::after {
                content: "";
                width: 100%;
                height: 2px;
                position: absolute;
                bottom: -2px;
                background: #0f5ea4;
                left: 0;
            }
        }

    }
    .qsctEditingContent {
        flex: 1;
    }
    .createColorThemeDialog{
        width: 640px;
        position: absolute;
        left: calc(100% + 10px);
        top: 0;
        z-index: 1;
    }
    .addDataDialog{
        width: 360px;
        position: absolute;
        left: calc(100% + 10px);
        top: 0;
        z-index: 1;
    }
}
</style>