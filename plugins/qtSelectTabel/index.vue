<template>
  <div class="qtSelectTabel">
    <div class="head">
      <div class="head_list">
        <label>国家/地区筛选</label>
        <qtSelect v-model="countryValue1" :selectList="countryOptions" @change="selectChange" placeholder="国家/地区"
          class="qtSelect" :isMoreChoose="true">
        </qtSelect>
        <qtTextInput class="formOptionItem" ref="formOptionItemCountry" :value="countryValue1"  :disabled="true"
          @change="inputChange" @textInputClear="textInputClear"/>
      </div>
      <div class="head_list">
        <label>类型筛选</label>
        <qtNewTreeSelect ref="qtNewTreeSelect" class="qtSelect" :treeData="treeData" :http="http" :baseUrl="baseUrl" @chooseObj="chooseObj" />
        <qtTextInput class="formOptionItem" ref="formOptionItem" :value="chooseText1" :disabled="true"
          @textInputClear="textInputClear" />
      </div>
      <div class="head_list">
        <label>排序方式</label>
        <qtSelect v-model="pxValue1" :selectList="options" @change="selectChangePx" class="qtSelect">
        </qtSelect>
        <div class="qt-button_right">
          <div class="qt-button" @click="clearPlot">清除图上显示</div>
        </div>
      </div>
    </div>
    <div class="table_box">
      <qtTable class="qtTable" :tableHeadObj="tableHeadObj" :desserts="desserts" :selectList="selectList" :isShowCheck="true"
        @nodeCheckObj="nodeCheckObj" @handleTr="handleTr" :tableChooseList="tableChooseList" @contextmenu="contextmenu"
        @currentChange="currentChange" @sizeChange="sizeChange" :size="sizePage" :total="total" :current="current"
        @selectValue="selectValue" />
    </div>
    <div class="qt-button_bottom">
      <div class="qt-button" @click="addTo">加入当前体系／子系统</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "qtSelectTabel",
  props: ['http','baseUrl','changeSelectTabelNum','tableHeadObj','desserts','selectList','tableChooseList','countryOptions','options','countryValue','pxValue','treeData','chooseText','current','sizePage','total'],
  data() {
    return {
      pxValue1:this.pxValue,
      countryValue1:this.countryValue,
      chooseText1:this.chooseText,
    };
  },
  watch: {
    changeSelectTabelNum(val){
      this.selectChange('country')
      this.pxValue1 = 'country'
      this.countryValue1 = ''
      this.chooseText1 = ''
    }
  },
  mounted(){
    this.$refs.formOptionItemCountry.$el.children[0].style.backgroundColor = "#ccc"
    this.$refs.formOptionItem.$el.children[0].style.backgroundColor = "#ccc"
  },
  methods: {
    selectChange(val) {
      this.$emit('selectChange',val)
    },
    selectChangePx(val){
      this.$emit('selectChangePx',val)
    },
    inputChange(val) {
      this.$emit('inputChange',val)
    },
    textInputClear(val){
      this.$emit('textInputClear',val)
    },
    chooseObj(val){
      this.chooseText1 = val.chooseText
      this.$emit('chooseObj',val)
    },
    nodeCheckObj(val){
      this.$emit('nodeCheckObj',val)
    },
    handleTr(val){
      this.$emit('handleTr',val)
    },
    contextmenu(val){
      this.$emit('contextmenu',val)
    },
    currentChange(val){
      this.$emit('currentChange',val)
    },
    sizeChange(val){
      this.$emit('sizeChange',val)
    },
    selectValue(val){
      this.$emit('selectValue',val)
    },
    clearPlot() {
      this.$emit("clearPlot");
    },
    addTo(){
      this.$emit("addTo");
    }
  },
  beforeDestroy(){
    this.clearPlot()
  },
}
</script>

<style lang="scss" scoped>
  .qtSelectTabel{
    width: 100%;
    height: 100%;
    .head {
      margin: 20px 0 10px 0;
      width: 100%;
      .head_list {
        display: flex;
        flex-direction: row;
        margin-bottom: 8px;
        label {
          display: flex;
          align-items: center;
          margin-right: 10px;
          width: 110px;
          justify-content: right;
        }
        .qt-button_right {
          flex: 1;
          display: flex;

          justify-content: right;

          .qt-button {
            width: 110px;
          }
        }
        .qtSelect {
          height: 36px;
          width: 130px;
          margin-right: 8px;
        }
        .formOptionItem {
          height: 36px;
          flex: 1;
        }
      }
    }
    .table_box{
      height: calc(100% - 210px);
    }
    .qt-button_bottom{
      flex: 1;
      display: flex;
      justify-content: center;
      .qt-button {
        width: 250px;
      }
    }
  }
</style>