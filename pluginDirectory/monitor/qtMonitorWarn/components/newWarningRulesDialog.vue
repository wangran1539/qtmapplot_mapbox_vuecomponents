<template>
    <div class="newWraningRulesDialogWrapper">
        <div class="newWraningRulesDialogtitle">预警规则</div>
        <div class="newWraningRulesDialogContianer">
            <div class="newWraningRulesItem" v-for="(item, index) in warningRulesList" :key="index">
                {{ item.label }}
                <qtTextInput
                    class="qtTextInput"
                    v-if="item.type == 'input'"
                    v-model="formData[item.key]"
                />
                <qtSelect
                    class="qtSelect"
                    v-if="item.type == 'select'"
                    :selectList="item.selectList"
                    v-model="formData[item.key]"
                />
                <qtSeniorSearchSelect
                    class="qtSelect"
                    :selectList="item.selectList"
                    v-if="item.type == 'multiple'"
                    v-model="formData[item.key]"
                />
            </div>
            <div class="newWraningRulesItem">
                 <div class="newWraningRulesItemBtn" @click="changeShowStatus">区域范围</div>
            </div>
            <div class="newWraningRulesItem" v-if="formData['alertType'] == 3">
                靠近距离
                <qtNumberInput class="qtNumberInput" v-model="formData['distanceMetre']" unit="千米"/>
            </div>
            <div class="newWraningRulesItem">
                预警区域
                <qtSelect
                    class="qtSelect"
                    :selectList="regionList"
                    v-model="formData['areaId']"
                />
            </div>
        </div>
        <div class="newWraningRulesDialogBtnContainer">
            <button @click="saveOrUpdate">确定</button>
            <button @click="close">取消</button>
        </div>
    </div>
</template>
<script>
import pluginsManager from "@p/js/manager";

export default {
    name: "newWraningRulesDialog",
    props: ["MW", "RM", "newRuleData","CC"],
    data() {
        return {
            regionList: [],
            formData: {
                name: "",
                geoJson: "",
                categoryId: "",
                ruleList: "",
                areaId: "",
                alertLevel: "",
                alertType: "",
                distanceMetre: 0,
                alertTarget: "",
                status:0
            },
            warningRulesList: [
                {
                    label: "规则名称",
                    type: "input",
                    key: "name",
                },
                {
                    label: "规则类别",
                    type: "select",
                    selectList: [],
                    key: "categoryId",
                },
                {
                    label: "预警目标",
                    type: "multiple",
                    selectList: [
                        [{label: "全部",value: "全部",},],
                        [{label: "空中目标",value: "空中目标",},
                        {label: "海上目标",value: "海上目标",},
                        {label: "地面目标",value: "地面目标",},
                        {label: "太空目标",value: "太空目标",}],
                    ],
                    key: "alertTarget",
                },
                {
                    label: "国家立场",
                    type: "multiple",
                    selectList: [
                        [{ label: "全部", value: " " }],
                    ],
                    key: "country",
                },  
                {
                    label: "预警类型",
                    type: "select",
                    selectList: [{label: "进入指定区域",value: 1,},{label: "离开指定区域",value: 2,},{label: "靠近指定区域",value: 3,},],
                    key: "alertType",
                },
                {
                    label: "预警等级",
                    type: "select",
                    selectList: [{label: "一级",value: 1,},{label: "二级",value: 2,},{label: "三级",value: 3,},],
                    key: "alertLevel",
                },
            ],
            oftenUseCountryList:[],
            nowStandpoint:null,
        };
    },
    created() {
        this.CM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "countryManagement",
        });
        this.oftenUseCountryList = JSON.parse(JSON.stringify(this.CM.userNationList[0].children))
        this.CM.on("userNationListChange", (e) => {
            //拿到常用的国家列表
            this.oftenUseCountryList = JSON.parse(JSON.stringify(e[0].children))
        });
        this.init();
    },
    methods: {
        init() {
            this.RM.on("listAreaChange", (e) => {
                this.regionList = this.getRegionSelectList(e);
            });
            this.MW.on("ruleCategoryListChange", (e) => {
                this.warningRulesList[1].selectList = e;
            });
            this.RM.H.listArea().then(res=>{
                this.regionList = this.getRegionSelectList(res.data.data);
            })
            this.oftenUseCountryList.forEach(item =>{
                item.label = item.name
                item.value = item.name
            })
            this.warningRulesList[3].selectList.push(this.oftenUseCountryList)
            if(this.CC.nowStandpoint && this.CC.nowStandpoint.campVOS.length){
                const newSelectList = this.CC.nowStandpoint.campVOS.map((i) => {
                    return i.positionVOS.filter(item => item && item.name).map((item,index) => ({
                        label: item.name,
                        value: item.name,
                    }));
                });
                let arr = []
                newSelectList.map(arrItem =>{
                    arrItem.forEach(childrenItem=>{
                        arr.push(childrenItem)
                    })
                })
                this.warningRulesList[3].selectList.splice(1, 0, arr);
            }
            this.warningRulesList[1].selectList = this.MW.ruleCategoryList;
            this.formData = JSON.parse(JSON.stringify(this.newRuleData));
        },
        saveOrUpdate() {
            const obj = {
                ...this.formData,
            };
            this.RM.listArea.map((item) => {
                if ((item.id = obj.areaId)) {
                    obj.geoJson = item.geoJson
                }
            });
            obj.ruleList = {
                // alertTarget: obj.alertTarget,
            };
            this.MW.H.upsertRule(obj).then((res) => {
                this.MW.refreshTree();
                this.MW.H.reloadReidsRule()
                this.close();
            });
        },
        //拼接区域列表所需数据
        getRegionSelectList(list) {
            return list.map((item) => {
                return {
                    label: item.name,
                    value: item.id,
                };
            });
        },
        close() {
            this.$parent.isShowDialog = false;
        },
        changeShowStatus(){
            this.RM.changeShowStatus()
        }
    },
};
</script>

<style lang="scss" scoped>
.newWraningRulesDialogWrapper {
    width: 290px;
    background-color: #f3f3f3;
    position: fixed;
    top: 720px;
    left: 480px;
    z-index: 2;
    border: green solid 1px;
    .newWraningRulesDialogtitle {
        box-sizing: border-box;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 6px 10px;
        width: 100%;
        background-color: #284977;
        color: #fff;
        font-size: 18px;
    }
    .newWraningRulesDialogContianer {
        width: 100%;
        box-sizing: border-box;
        padding: 20px 20px 6px 20px;
        .newWraningRulesItem {
            margin-bottom: 14px;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            .qtSelect,
            .qtTextInput,
            .qtNumberInput {
                width: 150px;
                height: 30px;
                margin-left: 10px;
            }
            .newWraningRulesItemBtn{
                width: 150px;
                height: 25px;
                border: 1px solid #4d4d4d;
                background: #e6e6e6;
                border-radius: 6px;
                cursor: pointer;
                user-select: none;
                text-align: center;
                line-height: 25px;
                margin-left: 70px;
            }
        }
    }
    .newWraningRulesDialogBtnContainer {
        width: 60%;
        margin: 0 auto;
        margin-bottom: 20px;
        display: flex;
        justify-content: space-between;
        button {
            height: 30px;
            width: 70px;
            border: 1px solid #4d4d4d;
            background: #e6e6e6;
            border-radius: 6px;
            cursor: pointer;
            user-select: none;
        }
    }
}
</style>