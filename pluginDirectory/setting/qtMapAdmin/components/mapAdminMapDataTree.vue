<template>
    <div class="qtMapAdminMapDatatreeContainer">
        <div 
            class="qtMapAdminMapDatatreeItem"
            v-for="(item, index) in data"
            :key="index">
            <div class="MapDatatreeItemTitle" :style="`margin-left: ${10+ treeZIndex * 15}px;`">
                <div class="titleLeft">
                    <div  v-if="item.children && item.children.length" class="treeExpandBtnBox"  @click="ExpandClick(item)">
                        <div class="treeExpandBtn"
                            :style="`transform: rotate(${controls.expandIds.includes(item.id) ? 225 : 135
                            }deg);`"
                        ></div>
                    </div>
                    <!-- 占位符 将元素向右挤-->
                    <div v-else class="soltBox"></div>
                    <!-- 单选框 -->
                    <tsbhCheckbox v-model="item.select" :isIndeterminate="item.indeterminate || undefined"  @change="itemSelectChange($event,item)"/>
                    <div class="treeItemName" :class="{'oneTitle' : treeZIndex == 0}"   @click="ExpandClick(item)">{{item.name}}</div>
                </div>
                <div class="titleRight" v-if="treeZIndex !== 0">
                    <input type="text" v-model="item.minLayer" class="titleRightInput" @change="inputValueChange(item)"/>
                    <div class="titleRightline">-</div>
                    <input type="text" v-model="item.maxLayer" class="titleRightInput" @change="inputValueChange(item)"/>
                </div>
            </div>
            <mapAdminMapDatatree 
                :treeIndex="[...treeIndex,index]"
                :controls="controls"
                :pid="item.id"
                :treeZIndex="treeZIndex + 1"
                :data="item.children"
                v-if="item.children && item.children.length"
                v-show="controls.expandIds.includes(item.id)"
                :MA='MA'
            />
        </div>
    </div>
</template>
<script>
import pluginsManager from "@p/js/manager";

export default {
    name: "mapAdminMapDatatree",
    props: {
        MA:{ type: Object },
        pid:{ type: String },
        classType: { type: String, default: () => { return '0'; } },
        // treeData: { type: Array, default: () => { return []; } },
        treeZIndex: { type: Number, default: () => { return 0; } },
        controls: { type: Object, default: () => { return { expandIds: [],  treeNodeShowIds: [] }; } },
        treeIndex: {
            type: Array,
            default: (() => {
                return []
            })
        },
        data: {
            type: Array,
            default: []
        },
    },

    data(){
        return{
            borderShow:false,
            // classType: 0,
            qtPlotManageTreeItemFlag: true,
            params:[] ,// 存放所有选中check框id的数组
            getClassType:'',
        }
    },
    created(){
        pluginsManager.add(this);
        this.MA.on('classTypeChange',e=>{ this.getClassType = e })
    },

    beforeDestroy() {
        pluginsManager.remove(this);
    },
    methods:{
        ExpandClick(item) {
            this.MA.ExpandClick(item)
        },

        itemSelectChange (flag, item) {//复选框状态改变事件
            this.MA.itemSelectChange(flag, item,this.treeIndex)
        },

        inputValueChange(item){
            // console.log(item,'item');
            let param = [
                {
                    id:item.dataId,
                    maxLayer: Number(item.maxLayer),
                    minLayer: Number(item.minLayer),
                    selected:item.select ? 1 : 0,
                    styleMapId:item.id
                }
            ];
            this.MA.H.updateBatches(param).then(res =>{
                if(res.data.code == 200){
                    this.$message.success("修改成功");
                }
            })
        },
    }
};

</script>

<style scoped lang="scss">
.qtMapAdminMapDatatreeItem{
    margin-top: 5px;
    .MapDatatreeItemTitle{
        display: flex;
        align-items: center;
        justify-content:space-between;
        .titleLeft{
            display: flex;
            align-items: center;
            .treeExpandBtnBox{
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            cursor: pointer;
                .treeExpandBtn{
                    width: 6px;
                    margin-right: 10px;
                    height: 6px;
                    border-left: 1px solid #303030;
                    border-top: 1px solid #303030;
                    transform: rotate(225deg);
                }
            }
          
            .treeItemName{
                margin-left: 2px;
                cursor: pointer
            }
            .oneTitle{
                font-weight: 600;
            }
            .soltBox{
                width: 14px;
                height: 14px;
                margin-left: 15px;
            }
        }
        .titleRight{
            display: flex;
            align-items: center;
            .titleRightInput{
                width: 20px;
                height: 14px;
                border: none;
                background: #fff;
                font-size: 14px;
                box-sizing: border-box;
                outline: none;
                text-align: center;
                line-height: 14px;
                &:hover{
                    border: 1px solid #8e8e8e;
                }
            }
            .titleRightline{
                margin: 0 5px;
                text-align: center;
                line-height: 14px;
            }
        }
      
    }
}

</style>