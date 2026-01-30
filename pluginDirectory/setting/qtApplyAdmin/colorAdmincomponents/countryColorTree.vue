<template>
    <div class="countryColorTreeContainer">
        <div class="countryColorTreeItem" v-for="(item, index) in colorList" :key="index">
            <div    
                class="countryColorTreeItemContainer"  
                :class="{
                    'TreeItemNameBackground':isCheck === item.id,
                    'TreeItemNameActive': item.applied === 1 
                }" 
                @contextmenu.prevent="itemContextmenu($event,item,[index])"
            >
                <div class="countryColorTreeItemContainerLeft"  @click="changeTreeBtn(item,index)">
                    <div class="countryColorTreeExpandBtnContainer">
                        <div class="countryColorTreeExpandBtn" :style="`transform: rotate(${item.isExpand ? 225 : 135}deg);`">
                        </div>
                    </div>
                    <div  class="countryColorTreeItemName">
                        <span class="countryColorTreeItemText"> {{ item.name }} </span>
                    </div>
                </div>
                <div class="countryColorTreeItemRight" v-if="item.dataType===2" @click="openSetDialog(item)">编辑</div>
                <div class='countryColorTreeItemRight' v-else @click='openSetDialog(item)'>查看</div>
            </div>
            <div class="countryColorTreeChildrenList" v-show="item.isExpand">
                <span
                    class="countryColorTreeChildrenItem"
                    v-for="(ite, ind) in item.children"
                    :key="ind"
                    :style="{
                        background: ite.color,
                        cursor: 'pointer',
                    }"
                >
                    {{ ite.name }}
                </span>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "countryColorTree",
    props: ['CC'],
    data() {
        return {
            colorList:[],
            isCheck:null,
        };
    },
    created(){
        this.CC.on('userColorList',e=>{ 
            // console.log(e,'eeeee');
            this.colorList = [...e]   
        })
    },
    methods: {
        changeTreeBtn(item){
            item.isExpand = !item.isExpand
            this.isCheck = item.id
            this.CC.getSchemeList(item)
            this.$emit('close')
        },
        itemContextmenu(e,item,index){
            this.$emit('itemContextmenu',e, item, index)
        },
        openSetDialog(item){
            this.$emit('openSetDialog',item)
            this.isCheck = item.id
        }
    }
};
</script>

<style lang="scss" scoped>
.countryColorTreeContainer {
    .countryColorTreeItem {
        padding-bottom: 4px;
        .qtTreeItemContent {
            display: grid;
            align-items: center;
            grid-template-columns: auto 1fr;
            height: 100%;
        }
        .TreeItemNameBackground{
            background: #ffe699;
        }
        .TreeItemNameActive{
            background: #def0d8;
        }
        .countryColorTreeItemContainer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            cursor: pointer;
            user-select: none;
            // grid-template-columns: auto 1fr;
            .countryColorTreeItemContainerLeft{
                display: flex;
                align-items: center;
                .countryColorTreeExpandBtnContainer {
                    width: 20px;
                    height: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    cursor: pointer;
                    user-select: none;
                    .countryColorTreeExpandBtn {
                        width: 6px;
                        height: 6px;
                        border-left: 1px solid #303030;
                        border-top: 1px solid #303030;
                    }
                }

            }

     
            .countryColorTreeItemName {
                display: grid;
                // grid-template-columns: 1fr 1fr 1fr;
                height: 100%;
                align-items: center;
                // background: #ffe699;
                padding: 4px 10px 4px 4px;
                .countryColorTreeItemText {
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    cursor: pointer;
                    user-select: none;
                }
            }
          
        }
        .countryColorTreeItemRight{
            cursor: pointer;
        }
         .countryColorTreeChildrenList {
            width: calc(100% - 30px);
            padding: 0 10px 0 20px;
            display: flex;
            flex-wrap: wrap;
            .countryColorTreeChildrenItem {
                border: 1px solid #000;
                padding: 2px;
                width: 19%;
                color: #fff;
                font-weight: bolder;
                text-align: center;
                overflow: hidden;
                white-space: nowrap;
                margin: 5px 10px 5px 0;
                text-overflow: ellipsis;
            }
        }
    }
}
</style>