<template>
    <div class="warningInfoWrapper">
        <div class="warningInfoTitle">预警信息</div>
        <div class="warningInfoContainer">
            <div class="warningInfoSelectContainer">
                <div
                    :class="{
                        SelectItem: true,
                    }"
                    v-for="(item, index) in warningInfoList"
                    :key="index"
                >
                    {{ item.label }}
                    <qtSeniorSearchSelect
                        class="qtSelect"
                        v-if="item.type == 'multiple'"
                        v-model="serachForm[item.key]"
                        :selectList="item.selectList"
                    />
                    <qtSelect
                        v-if="item.type == 'select'"
                        class="qtSelect"
                        :selectList="item.selectList"
                        v-model="serachForm[item.key]"
                        @change="($event) => {selectChange(item.label, $event);}
                        "
                    />
                </div>
                <div class="warnignInfoData">
                    <div v-for="(item, index) in warnlist" :key="index">
                        {{ item }}
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import pluginsManager from "@p/js/manager";

export default {
    name: "warningInfo",
    props: ["MW","RM","CC"],
    data() {
        return {
            date: "",
            svgConfig,
            warningInfoList: [
                {
                    key: "alertType",
                    label: "类型",
                    type: "select",
                    selectList: [
                        { label: "全部", value: 0 },
                        { label: "进入指定区域", value: 1 },
                        { label: "离开指定区域", value: 2 },
                        { label: "靠近指定区域", value: 3 },
                    ],
                },
                {
                    label: "等级",
                    key: "alertLevel",
                    type: "select",
                    selectList: [
                        { label: "全部", value: 0 },
                        { label: "一级", value: 1 },
                        { label: "二级", value: 2 },
                        { label: "三级", value: 3 },
                    ],
                },
                {
                    label: "规则",
                    key: "id",
                    type: "select",
                    selectList: [],
                },
                {
                    label: "立场",
                    key: "country",
                    type: "multiple",
                    selectList: [
                        [{ label: "全部", value: " " }],
                    ],
                },
            ],
            warnlist: [],
            serachForm: {
                id: "",
                alertLevel: 0,
                alertType: 0,
            },
            oftenUseCountryList:[],
        };
    },
    created() {
        this.CM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "countryManagement",
        });
        this.CM.on("userNationListChange", (e) => {
            //拿到常用的国家列表
            this.oftenUseCountryList = JSON.parse(JSON.stringify(e[0].children))
            this.oftenUseCountryList.forEach(item =>{
                item.label = item.name
            })
            this.warningInfoList[3].selectList.push(this.oftenUseCountryList)
        });
        this.$bus.$on("changeWarnList", this.changeWarnList);
        this.RM.H.listArea().then(res=>{
            this.warningInfoList[2].selectList = this.getRegionSelectList(res.data.data);
        })
        this.CC.on("getNowStandpoint", (e) => {
            if(e.campVOS.length){
                const newSelectList = e.campVOS.map((i) => {
                    return i.positionVOS.filter(item => item && item.name).map((item,index) => ({
                        label: item.name,
                        value: index + 1,
                    }));
                });
                let arr = []
                newSelectList.map(arrItem =>{
                    arrItem.forEach(childrenItem=>{
                        arr.push(childrenItem)
                    })
                })
                this.warningInfoList[3].selectList.splice(1, 0, arr);
            }
        });
    },
    beforeDestroy() {
        this.$bus.$off("changeWarnList", this.changeWarnList);
    },
    methods: {
        //拼接区域列表所需数据
        getRegionSelectList(list) {
            const newArr= list.map((item) => {
                return {
                    label: item.name,
                    value: item.id,
                };
            })
            newArr.unshift({label:"全部区域",value:0});
            return newArr
        },
        selectChange(item, val) {
            const obj = {
                ...this.serachForm
            };
            this.MW.H.listRuleAlert(obj).then((res) => {
                console.log(res);
            });
        },
        changeWarnList(val) {
            this.warnlist.push(val);
        },
        fomatDate(val) {
            return [`${val[0]} 00:00:00`, `${val[1]} 23:59:59`];
        },
    },
};
</script>

<style lang='scss' scoped>
.warningInfoWrapper {
    width: 100%;
    // height: 650px;
    .warningInfoTitle {
        color: #3074b0;
        font-weight: bold;
    }
    .warningInfoContainer {
        width: 90%;
        margin: 0 auto;
        position: relative;
        padding-top: 10px;
        .qtTextInput {
            width: 100%;
            height: 30px;
        }
        .warningInfoSearch {
            width: 20px;
            height: 20px;
            position: absolute;
            right: 6px;
            top: 15px;
        }
        .warningInfoSelectContainer {
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            .warnignInfoData {
                padding: 20px;
                margin-top: 20px;
                border: #868686 solid 1px;
                width: 100%;
                height: 400px;
                background-color: #fff;
                overflow-y: auto;
                &::-webkit-scrollbar {
                    width: 6px;
                }
                &::-webkit-scrollbar-thumb {
                    background-color: #969696;
                }
                div {
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    margin-bottom: 20px;
                }
            }
            .SelectItem {
                margin-top: 10px;
                width: 45%;
                display: flex;
                align-items: center;
                .qtSelect {
                    height: 30px;
                    margin-left: 5px;
                    flex: 1;
                    max-width: 105px;
                }
            }
            .SelectDateItem {
                width: 100%;
                display: flex;
                justify-content: space-between;
                .elDatePicker {
                    width: 88%;
                    height: 35px;
                    border: #868686 solid 1px;
                }
            }
        }
    }
}
</style>