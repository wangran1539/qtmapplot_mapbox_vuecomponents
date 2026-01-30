<template>
    <qtDialogWrapper class="qtCountryManagementWrapperDialog" v-show="isshowDialog"  dialogTitle="国家/地区管理" :isShowClose="true" @close="concel">
            <div class="qtCountryManagementTreeContainer">
                <div class="qtCountryManagementCUCTreeWrapper">
                    <p>常用国家/地区</p>
                    <qtCountryManagementCUCTree class="qtCountryManagementCUCTree"
                        :treeData="userNationList"
                        :selectList="selectList"
                        :userNationList="userNationList"
                        />
                </div>
                <button class="qtCountryManagementWrapperDialogBtn" @click="btnClick()">&lt;</button>
                <div class="qtCountryManagementAUCTreeWrapper">
                    <p>国家/地区</p>
                    <div class="qtCountryManagementInputWrapper">
                        <input class="qtTextInput" v-model="countrySearch" @keyup.enter="searchCountry()" />
                        <div class="qrCMqtPlotLibrarySearch" v-html="svgConfig.qtPlotLibrarySearch" @click="searchCountry"></div>
                    </div>
                    <qtCountryManagementAUCTree class="qtCountryManagementAUCTree" :countryContinentList="countryContinentList" :selectList="selectList"/>
                </div>
            </div>
            <!-- <div class="qtCountryManagementTreeBtnContainer">
                <button @click="concel">保存</button>
                <button @click="concel">取消</button>
            </div> -->
            <qtCountryManagementContextMenu class="qtCountryManagementContextMenu" :selectList="selectList"/>
    </qtDialogWrapper>
</template>

<script>
import pluginsManager from "@p/js/manager";
import qtCountryManagementCUCTree from "./qtCountryManagementCUCTree.vue";
import qtCountryManagementAUCTree from "./qtCountryManagementAUCTree.vue";
import qtCountryManagementContextMenu from "./qtCountryManagementContextMenu.vue";
import svgConfig from "@p/svgConfig";
export default {
    name: "qtCountryManagementWrapperDialog",
    components: {
        qtCountryManagementCUCTree,
        qtCountryManagementAUCTree,
        qtCountryManagementContextMenu,
    },
    props: ["http", "baseUrl"],
    data() {
        return {
            isshowDialog: false,
            svgConfig,
            countryContinentList: [],
            userNationList: [],
            selectList: [],
            countrySearch: "",
        };
    },
    created() {
        this.CM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "countryManagement",
        });
        this.CM.on("countryContinentListChange", (e) => {
            this.countryContinentList = e;
        });
        this.CM.on("userNationListChange", (e) => {
            this.userNationList = e;
        });
        this.CM.on("selectListChange", (e) => {
            this.selectList = e;
        });
        this.CM.getCountryContinentList();
        this.CM.getUserNationList();
    },
    methods: {
        openCountryDialog() {
            this.isshowDialog = true;
        },
        searchCountry() {
            this.countryContinentList = this.CM.countryContinentList;
            if (this.countrySearch == "") {
                return;
            }
            let countryarr = [];
            this.countryContinentList.forEach((item) => {
                item.children.forEach((i) => {
                    if (i.name.includes(this.countrySearch)) {
                        countryarr.push(i);
                    }
                });
                this.countryContinentList = countryarr;
            });
        },
        concel() {
            this.$emit("closeCountryDialog");
        },
        btnClick() {
            if (this.selectList.length === 0) {
                return;
            }
            this.selectList.forEach((i, index) => {
                this.userNationList[0].children.forEach((item) => {
                    //说明常用国家中已经存在
                    if (i.name == item.name) {
                        this.selectList = this.selectList.filter(
                            (witem) => witem.name != i.name
                        );
                    }
                });
            });
            if (this.selectList.length === 0) {
                return;
            }
            let obj = []
            this.selectList.map((item) => {
                if(!item.type){
                   obj.push({ name: item.name, type: 1 })
                }
            });
            console.log(obj);
            if(obj[0].type === 1){
                this.CM.saveUserNation(obj).then((res) => {
                    this.CM.getUserNationList();
                    this.$message.success("添加成功!")
                });
            }else{
                this.$message.warning("自定义国家不可以加入常用国家列表!")
            }
            
        },
    },
};
</script>

<style lang="scss" scoped >
.qtCountryManagementWrapperDialog {
        position: fixed;
        top:50px;
        left:100px;
        width: 400px;
        height: 780px;
        background-color: #f1f1f1;
        border: #7d7d7d solid 1px;
        border-radius: 5px;
    .qtCountryManagementWDtitle {
        width: 100%;
        height: 38px;
        background-color: #284977;
        font-size: 18px;
        color: #ffffff;
        display: flex;
        align-items: center;
        font-weight: bold;
        p {
            margin-left: 6px;
        }
    }
    .qtCountryManagementTreeContainer {
        height: 700px;
        margin: 0 auto;
        width: 90%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .qtCountryManagementCUCTreeWrapper,
        .qtCountryManagementAUCTreeWrapper {
            height: 100%;
            width: 42%;
            display: flex;
            flex-direction: column;
            justify-content: start;
            p {
                margin-top: 10px;
                color: #000;
                font-weight: bold;
                margin-bottom: 8px;
            }
            .qtCountryManagementInputWrapper {
                position: relative;
                .qtTextInput {
                    width: 100%;
                    outline: none;
                    border-radius: 5px;
                    height: 30px;
                    margin-bottom: 10px;
                    border: #969696 solid 1px;
                    box-sizing: border-box;
                    padding-left: 10px;
                    font-size: 14px;

                }
                .qrCMqtPlotLibrarySearch {
                    width: 20px;
                    height: 20px;
                    position: absolute;
                    top: 5px;
                    right: 5px;
                    &:hover {
                        cursor: pointer;
                    }
                }
            }
        }
        .qtCountryManagementCUCTree,
        .qtCountryManagementAUCTree {
            border: #969696 solid 1px;
            flex: 1;
            width: 100%;
            overflow-y: auto;
            overflow-x: hidden;
            box-sizing: border-box;
            &::-webkit-scrollbar {
                background-color: #dadada;
                width: 5px;
                height: 2px;
            }

            &::-webkit-scrollbar-thumb {
                background: #c4c4c4;
            }
        }
        .qtCountryManagementWrapperDialogBtn {
            width: 25px;
            height: 35px;
            background-color: #e6e6e6;
            border: #000000 solid 1px;
            &:hover{
                cursor: pointer;
            }
        }
    }
    .qtCountryManagementTreeBtnContainer {
        width: 55%;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        margin-top: 30px;
        button {
            width: 100px;
            height: 40px;
            border-radius: 8px;
            border: #000 solid 2px;
            background-color: #e6e6e6;
            &:hover {
                cursor: pointer;
            }
        }
    }
}
</style>
