<template>
  <div class="qtTextInputContent_box">
    <input
      class="qtTextInputContent"
      :disabled="disabled"
      :value="value"
      ref="qtTextInput"
      @blur="inputBlur"
      @focus="inputFocus"
      @keydown.enter="keydownEnter"
      type="text"
      :placeholder="placeholder"
      @compositionstart="handleCompositionstart"
    />
    <span
      class="qtClose"
      v-if="value && isClearable"
      @click="clearValue"
      v-html="svgConfig.qtPlotManageDel"
    ></span>
    <span
        class="qtClose"
        v-if="!value && isSearch"
        v-html="svgConfig.placeSearchInputIcon"
        @click="search"
    ></span>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
export default {
  name: "qtTextInput",
  data() {
    return {
      isClearable: false,
      svgConfig,
      isSearch:false,
    };
  },
  props: ["value", "placeholder", "disabled", "clearable",'searchShow'],
  model: {
    prop: "value",
    event: "change",
  },
  created() {
    if (this.clearable === "") {
      this.isClearable = true;
    } else {
      this.isClearable = Boolean(this.clearable);
    }
    if (this.searchShow === "") {
      this.isSearch = true;
    } else {
      this.isSearch = Boolean(this.searchShow);
    }
  },
  methods: {
    inputFocus(event){
      this.$emit('focus',event)
    },
    inputBlur(event) {
      this.$emit("change", this.$refs.qtTextInput.value);
      this.$emit('blur',event)
    },
    keydownEnter() {
      this.$emit("change", this.$refs.qtTextInput.value);
      this.$emit("keydownEnter", this.$refs.qtTextInput.value);
    },
    clearValue() {
      this.$emit("change", "");
      this.$emit("textInputClear");
    },
   handleCompositionstart(){
     this.$emit("handleCompositionstart")
   },
    search(){
        this.$emit("search")
    }
  },
};
</script>

<style lang="scss" scoped>
.qtTextInputContent_box {
  width: auto;
  display: flex;
  align-items: center;
  position: relative;
  .qtClose {
    cursor: pointer;
    position: absolute;
    width: 20px;
    height: 20px;
    right: 5px;
    color: red;
  }
  .qtTextInputContent {
    color:inherit;
    border: 1px solid #8e8e8e;
    border-radius: 6px;
    width: 100%;
    height: 100%;
    background: #fff;
    outline: none;
    padding-left: 8px;
    font-size: unset;
    box-sizing: border-box;
    outline: none;
    &:disabled {
      cursor: no-drop;
    }
  }
}
</style>