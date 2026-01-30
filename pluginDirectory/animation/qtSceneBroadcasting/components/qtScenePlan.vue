<template>
    <div class="qtScenePlanWrapper">
        <div class="qtScenePlanContainer">
            <div class="qtScenePlanItem" v-if="scenePlanType == 'addScenario'">
                <label class="qtScenePlanItemlabel">场景名称</label>
                <qtSelectTree class="qtScenePlanItemInput" v-model="scenePlanParam.name" :selectList="selectTreeList"
                    :treeConfig="[{ checkbox: true }]" @treeSelectChange="treeSelectChange" />
            </div>
            <div class="qtScenePlanItem" v-else-if="scenePlanType == 'addScenarioSection'">
                <label class="qtScenePlanItemlabel">场景章节</label>
                <qtSelectTree class="qtScenePlanItemInput" v-model="scenePlanParam.name" :selectList="selectTreeList"
                    :treeConfig="[undefined, { checkbox: true }]" @treeSelectChange="treeSelectChange" />
            </div>
            <div class="qtScenePlanItem">
                <label class="qtScenePlanItemlabel">切换控制</label>
                <qtSelect class="qtScenePlanItemInput" v-model="scenePlanParam.action" :selectList="controlSelectList" />
            </div>
            <div class="qtScenePlanItem">
                <label class="qtScenePlanItemlabel">切换显隐</label>
                <qtSelect class="qtScenePlanItemInput" v-model="scenePlanParam.visible" :selectList="visibleSelectList" />
            </div>
            <div class="qtScenePlanItem">
                <label class="qtScenePlanItemlabel">切换模式</label>
                <qtSelect class="qtScenePlanItemInput" v-model="scenePlanParam.mode" :selectList="modeSelectList" />
            </div>
            <div class="qtScenePlanItem">
                <label class="qtScenePlanItemlabel">切换时长</label>
                <qtTimeInput class="qtScenePlanItemInput" v-model="scenePlanParam.time" />
            </div>
            <div class="qtScenePlanItemBtns">
                <div class="qtScenePlanItemBtn" @click="submit">确定</div>
                <div class="qtScenePlanItemBtn" @click="close">取消</div>
            </div>
        </div>
    </div>
</template>
<script>
import qtSelectTree from './qtSelectTree.vue'
export default {
    props: ["scenePlanType", "scenePlanInfo", "SB"],
    components: { qtSelectTree },
    data() {
        return {
            scenePlanParam: {},
            selectTreeList: [{
                id: '123321',
                name: "测试萨达萨达萨达萨达撒旦撒旦实打实1",
                children: [{
                    id: "321",
                    name: "测试的二级"
                }]
            }, {
                id: '234432',
                name: "测试2",
            }],
            controlSelectList: [{
                label: "与上一项同时", value: 1,
            }, {
                label: "上一项结束后开始", value: 2,
            }, {
                label: "手动开始", value: 0,
            }],
            visibleSelectList: [{
                label: "隐藏之前的态势",
                value: 1,
            }, {
                label: "显示之前的态势",
                value: 0
            }],
            modeSelectList: [{
                label: "直接切换",
                value: 1
            }]
        }
    },
    watch: {
        scenePlanInfo: {
            handler(val) {
                console.log(val, 'vall===val');
                this.scenePlanParam = val || {}
            },
            immediate: true
        }
    },
    created() {

    },
    methods: {
        treeSelectChange(index, flag, item, nodes) {
            console.log(nodes, 'nodes====nodes');
            this.scenePlanParam.name = nodes.map(item => {
                return item.name
            }).toString()
            this.$forceUpdate()
        },
        submit() {
            if (this.scenePlanType === 'changeSetting') {
                this.SB.updateScenePlan();
            } else {
                this.SB.addScenePlan();
            }
            this.$emit("close")
        },
        close() {
            this.$emit("close")
        }
    }
}
</script>
<style lang="scss" scoped>
.qtScenePlanWrapper {
    display: flex;
    flex-direction: column;

    .qtScenePlanContainer {
        display: flex;
        flex-direction: column;
        padding: 0 10px;

        .qtScenePlanItem {
            display: flex;
            height: 30px;
            align-items: center;
            margin-bottom: 20px;

            .qtScenePlanItemlabel {
                margin-right: 20px;
            }

            .qtScenePlanItemInput {
                height: 100%;
                flex: 1;
            }


        }

        .qtScenePlanItemBtns {
            display: flex;
            align-items: center;
            justify-content: space-around;

            // margin-top: 30px;
            .qtScenePlanItemBtn {
                text-align: center;
                padding: 5px 40px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }
    }
}
</style>