<template>
  <div class="editColorNumberWrapper">
    <div
      class="editColorNumbeContent"
      ref="editColorNumbeContent"
      v-show="isShowColorNumberMenu"
      :style="`top:${colorNumberMenu.top}px;left:${colorNumberMenu.left}px;`"
    >
      <div class="editColorNumbeValueContent">
            <qtNumberInput class="editColorNumbeInput"
                                :step="1"
                                v-model="numberScope.minValue" />
            <span>-</span>
            <qtNumberInput class="editColorNumbeInput"
                                :step="1"
                                v-model="numberScope.maxValue" />
      </div>
      <div class="editColorNumbeBtnContent">
        <div class="editColorNumbeBtn" @click="editNumber">确定</div>
        <div class="editColorNumbeBtn" @click="cancel">取消</div>
      </div>

    </div>
  </div>
</template>
  
  <script>
export default {
  props: [],

  data() {
    return {
      isShowColorNumberMenu: false,
      colorNumberMenu: { top: 100, left: 100 },
      numberScope:{}
    };
  },
  methods: {
    itemColorNumberMenu(e, item) {
        this.numberScope=item
        this.colorNumberMenu.item = item;
        this.colorNumberMenu.event=e;
        this.colorNumberMenu.top = e.clientY;
        this.colorNumberMenu.left = e.clientX;
       this.isShowColorNumberMenu = true;
    },
    editNumber(){
        this.$emit("changeScope",this.numberScope)
        this.isShowColorNumberMenu = false;
    },
    cancel(){
        this.isShowColorNumberMenu = false;
    }
  },
};
</script>
  
  <style lang="scss" scoped>
.editColorNumberWrapper {
  .editColorNumbeContent {
    width: 160px;
    background: red;
    position: fixed;
    background: #f3f3f3;
    border: solid 1px #7f7f7f;
    padding: 10px;
    z-index: 10;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    .editColorNumbeValueContent{
        display: flex;
        grid-gap: 10px;
        height: 30px;
    }
    .editColorNumbeBtnContent{
        display: flex;
        grid-gap: 10px;
        justify-content: center;
        .editColorNumbeBtn{
            height: 30px;
            border: 1px solid #4d4d4d;
            background: #e6e6e6;
            border-radius: 6px;
            line-height: 24px;
            cursor: pointer;
            user-select: none;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 0 10px;
        }
    }
  }
  .colorNumberMenuHideInput {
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