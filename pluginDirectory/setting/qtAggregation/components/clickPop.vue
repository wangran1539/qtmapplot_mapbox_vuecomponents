<template>
    <div class="qtAggregationCPWrapper"  @mouseover="pickerOver" @mouseout="pickerOut">
        <div
            class="qtAggregationCPContainer"
            ref="qtAggregationCPContainer"
            v-show="isShowPopup"
            :style="`top:${popupMenu.top}px;left:${popupMenu.left}px;`">
            <div
                v-for="(param, index) in popupMenuList"
                :key="index"
                :style="{ color: param.disabled ? '#ccc' : '#000000' }"
            >
                <div class="qtAggregationCPItemContainer" v-if="param.type==='select'">
                    <div class="qtAggregationCPItemLabel"> {{ param.label }}</div>
                    <qtSelect class="qtAggregationCPItemInput" v-model="popupMenu.item[param.code]" :selectList="param.selectList" @selectChange="popupSave"/>
                </div>
                <div class="qtAggregationCPItemContainer" v-if="param.type==='number'">
                    <div class="qtAggregationCPItemLabel"> {{ param.label }}</div>
                    <qtNumberInput class="qtAggregationCPItemInput"  :minNum="0" :step=".1" v-model="popupMenu.item[param.code]" @change="popupSave"/>
                </div>
                <div class="qtAggregationCPItemContainer" v-if="param.type==='text'">
                    <div class="qtAggregationCPItemLabelText" @click="changeData(param.label,index)"> {{ param.label }}</div>
                </div>
            </div>

        </div>
        <!-- 隐藏input用于实现失焦 -->
        <input
            class="popupMenuHideInput"
            ref="popupMenuHideInput"
            @blur="closeMenu"
            type="text"
        />
    </div>
</template>
  
<script>

export default {
    props: {
        popupMenuList: { type: Array, default: () => { return []; },},
        AE:{ type: Object, default: () => { return {}; }, },
        from:{ type: String, default: () => { return ""; },},
    },

    data() {
        return {
            isShowPopup: false,
            popupMenu: { top: 100, left: 100, index: [], item:{} },
            isOnFocus:false,
        };
    },
    mounted(){
        document.addEventListener("mousedown",this.judgeInputFocus)
    },
    destroyed(){
        document.removeEventListener("mousedown",this.judgeInputFocus)
    },
    methods: {
        judgeInputFocus(e){
            if(this.isShowPopup&&e.target.tagName !== "INPUT"){
                this.$refs.popupMenuHideInput.focus()
            }
        },
        closeMenu() {
            //判断鼠标是否在弹框内
            if (this.isOnFocus) {
                //在：不关闭弹框并使input再次聚焦
                // this.$refs.popupMenuHideInput.focus();
            } else {
                //不在：关闭弹框
                this.isShowPopup = false;
            }
        },
        popupSave(){
            if(this.from !=="BDGXF"){
                this.$emit("clickPopSave",this.popupMenu);
            } 
        },
        openMenu() {
            this.isShowPopup = true;
        },
        pickerOver(){
            this.isOnFocus = true;
        },
        pickerOut(){
            this.isOnFocus = false;
        },
        itemPopClick(e, item, index, isDefault,defaultObj) {
            let domRect=e.currentTarget.getBoundingClientRect()
            if(isDefault) Object.assign(item,defaultObj)
            this.popupMenu.item = item;
            this.popupMenu.index = index;
            this.popupMenu.event=e;
            this.popupMenu.top = domRect.y
            this.popupMenu.left = domRect.x+domRect.width;
            this.$refs.popupMenuHideInput.focus();
            this.openMenu()
            this.$nextTick(()=>{
                let dom=this.$refs.qtAggregationCPContainer
                if(Number(e.clientY)+Number(dom.offsetHeight)>document.body.offsetHeight){
                    this.popupMenu.top = e.clientY-Number(dom.offsetHeight);
                }
            })
        },
        //点击 一二三级 关闭弹框处理逻辑
        async changeData(label){
            this.$emit("clickPopSave",this.popupMenu,label);
            this.isShowPopup = false
        },
    },
};
</script>
  
  <style lang="scss" scoped>
.qtAggregationCPWrapper {
    .qtAggregationCPContainer {
        position: fixed;
        background: #f3f3f3;
        border: solid 1px #0d5da4;
        padding: 20px;
        z-index: 1;
        display: flex;
        flex-direction: column;
        grid-gap: 10px;
        .qtAggregationCPItemContainer {
            display: flex;
            grid-gap: 10px;
            height: 30px;
            line-height: 30px;
            .qtAggregationCPItemLabel{

            }
            .qtAggregationCPItemInput{
                width: 100px;
            }
            .qtAggregationCPItemLabelText{
                cursor: pointer;
                grid-gap: 0px;
                &:hover{
                    background-color: rgb(255, 230, 153);
                }
            }
        }
    }
    .popupMenuHideInput {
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
}
</style>