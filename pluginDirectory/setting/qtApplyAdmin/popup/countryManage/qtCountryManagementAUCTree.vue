<template>
    <div class="qtCountryManagementAUCTreeWrapper">
        <div v-for="(item, index) in countryContinentList" :key="index">
            <div
                :class="{
                    qtCountryManagementAUCTreeItem: true,
                    qtCountryManagementAUChildren: !item.children,
                    qtCountryManagementAUChildrenSelected:selectList.includes(item),
                }"
                @click="NodeClick(item, $event)">
                <div class="qtCountryManagementAUCTreebtnWrapper" v-if="item.children" @click="ExpandClick(item)">
                    <div class="qtCountryManagementBtn" :style="`transform: rotate(${expandIds.includes(item.id) ? 225 : 135}deg);`"></div>
                </div>
                <div class="qtCountryManagementName">{{ item.name }}</div>
            </div>
            <qtCountryManagementAUCTree v-show="expandIds.includes(item.id)" :countryContinentList="item.children"/>
        </div>
    </div>
</template>
<script>
import pluginsManager from "@p/js/manager";

export default {
    name: "qtCountryManagementAUCTree",
    props: ["http", "baseUrl", "countryContinentList"],
    data() {
        return {
            expandIds: [],
            selectList: [],
        };
    },
    created() {
        this.CM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "countryManagement",
        });
        this.CM.on("selectListChange", (e) => {
            this.selectList = e;
        });
    },
    methods: {
        //展开收起
        ExpandClick(item) {
            if (this.expandIds.includes(item.id)) {
                this.expandIds = this.expandIds.filter((i) => i != item.id);
            } else {
                this.expandIds.push(item.id);
            }
        },
        NodeClick(item, e) {
            if (item.children) {
                return;
            }
            if (!e.ctrlKey) {
                this.selectList = [];
            }
            this.selectList.push(item);
            this.CM.changeClassData("selectList", this.selectList);
        },
    },
};
</script>

<style lang='scss' scoped >
.qtCountryManagementAUCTreeWrapper {
    width: 100%;
    background-color: #fff;
    .qtCountryManagementAUCTreeItem {
        font-weight: bold;
        display: flex;
        font-size: 16px;
        align-items: center;
        margin-top: 10px;
        padding-left: 10px;
        .qtCountryManagementBtn {
            width: 6px;
            height: 6px;
            border-left: 1px solid #303030;
            border-top: 1px solid #303030;
            margin-right: 6px;
            &:hover{
                cursor: pointer;
            }
        }
        .qtCountryManagementName {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
    }
    .qtCountryManagementAUChildren {
        margin-top: 0px;
        height: 40px;
        font-weight: normal;
        padding-left: 40px;
        &:hover {
            cursor: pointer;
        }
    }
    .qtCountryManagementAUChildrenSelected {
        background-color: #ffe699;
    }
}
</style>