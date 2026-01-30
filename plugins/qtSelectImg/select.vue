<template>
  <div :class="`qtSelectContainer selectSize${selectSize}`"
       ref="qtSelectContainer">
    <div class="qtSelectContent"
         v-if="selectListType !== 'labelSvg'"
         :style="isDisabled ? `cursor: not-allowed;color:#c0c4cc;` : ''"
         @click="toggleSelectListOpen"
         @mousedown="toggleIsOpened"
         v-html="getSelectContent()">
    </div>
    <div v-if="selectListType === 'labelSvg'"
         :class="{ qtSelectListItem: true}"
         :style="isDisabled ? `cursor: not-allowed;color:#c0c4cc;` : ''"
         @click="toggleSelectListOpen"
         @mousedown="toggleIsOpened">
      <img class="listsvg" :src="svgToBase64(getSelectContent('svg'))">
    </div>
    <div :class="{qtSelectBtn:true,opacityAllow:opacityAllow}"
         :style="(isDisabled ? `cursor: not-allowed;` : '')+`transform: rotate(${isOpen?45:-135}deg);`"
         @click="toggleSelectListOpen"
         @mousedown="toggleIsOpened">
    </div>
    <div class="qtSelectList"
         v-if="selectListType === 'svg' || selectListType === 'label' "
         :style="`${selectListType === 'svg' ? '' : ('width:' + qtSelectListWidth + 'px;')}top:${qtSelectListTop-3}px;left:${qtSelectListLeft}px;`"
         v-show="isOpen">
      <div
          :class="{ qtSelectListItem: true, qtSelectListItemDisabled: item.disabled,qtSelectListItemSelect: typeof(value)==='object'&&value!==null? value.indexOf(item.label) !== -1 : value === item.label }"
          v-for="(item, index) in selectList"
          :key="index"
          @mousedown="qtSelectListItemClick(item, index)"
          v-html="item[selectListType]">
      </div>
    </div>
    <div class="qtSelectList"
         v-if="selectListType === 'labelSvg'"
         :style="`${selectListType === 'svg' ? '' : ('width:' + qtSelectListWidth + 'px;')}top:${qtSelectListTop}px;left:${qtSelectListLeft}px;`"
         v-show="isOpen">
      <div :class="{ qtSelectListItem: true, qtSelectListItemSelect: value === item.label }"
           v-for="(item, index) in selectList"
           :key="index"
           @mousedown="qtSelectListItemClick(item, index)">
        <img class="listsvg" :src="svgToBase64(item.svg)">
      </div>
    </div>
    <input type="text"
           class="qtSelectContainerHideInput"
           @blur="closeSelectList"
           ref="qtSelectContainerRef">
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  props: {
    selectListType: {
      type: String,
      default: () => {
        return "label";
      }
    },
    value: null,
    showLabel: Boolean,
    selectSize: null,
    isDisabled: null,
    selectList: Array,
    opacityAllow: null,
    isMoreChoose: null,
  },
  model: {
    prop: "value",
    event: "change",
  },
  data() {
    return {
      svgConfig,
      isOpen: false,
      qtSelectListWidth: 100,
      isOpened: false,
      qtSelectListTop: 0,
      qtSelectListLeft: 0,
      nowValue: []
    }
  },
  created() {
  },
  mounted() {
  },
  methods: {
    refCallBack(...param) {
      console.log(param)
    },
    toggleIsOpened() {//鼠标落下时记录当前的下拉状态
      this.isOpened = this.isOpen
    },
    toggleSelectListOpen() {
      this.qtSelectListWidth = this.$refs.qtSelectContainer.clientWidth
      this.qtSelectListTop = this.$refs.qtSelectContainer.getBoundingClientRect().top + this.$refs.qtSelectContainer.clientHeight
      this.qtSelectListLeft = this.$refs.qtSelectContainer.getBoundingClientRect().left + Math.abs(this.$refs.qtSelectContainer.clientLeft - 1)
      if (this.isDisabled) return
      if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
        this.isOpen = true
        this.$refs.qtSelectContainerRef.focus()
      }
    },
    closeSelectList() {
      this.isOpen = false
    },
    qtSelectListItemClick(item, index) {
      if (item.disabled) return
      // let nowValue = []
      if (this.isMoreChoose) {
        if (this.nowValue.indexOf(item.label) !== -1) {
          this.nowValue = this.nowValue.filter(j => j !== item.label)
        } else {
          this.nowValue.push(item.label)
          if (Object.keys(item).includes('value')) this.nowValue.push(item.value)
        }
        this.$emit('change', this.nowValue)
      } else {
        this.nowValue = item.label
        if (Object.keys(item).includes('value')) this.nowValue = item.value
        this.$emit('change', this.nowValue)
        this.isOpen = false
      }
    },
    getSelectContent(type) {
      if (this.showLabel) {//如果有特定显示的label则直接显示
        return this.showLabel
      }
      if (this.selectListType === 'label') {//返回文字label
        const findValue = this.selectList.find(v => this.compareArray(v.value, this.value))
        const findLabel = this.selectList.find(v => this.compareArray(v.label, this.value))
        if (findValue) var returnValue = findValue.label
        if (findLabel) var returnValue = findLabel.label
        if (this.isMoreChoose) var returnValue = this.nowValue.toString()
        return returnValue
      }
      if (this.selectListType === 'svg') {//展示选中的svg
        if (this.selectList.find(v => v.label === this.value)) {
          return this.selectList.find(v => v.label === this.value).svg
        } else {
          return this.selectList[0].svg
        }
      }
      if (this.selectListType === 'labelSvg') {//返回label svg
        if (type == 'svg') {
          if (this.selectList.find(v => v.label === this.value)) {
            return this.selectList.find(v => v.label === this.value).svg
          } else {
            return this.selectList[0].svg
          }
        } else {
          return this.value
        }
      }
    },
    compareArray(a1, a2) {
      if (a1 === a2) return true
      if ((!a1 && a2) || (a1 && !a2)) return false
      if (a1 === undefined || a2 === undefined) return false
      if (a1 === null || a2 === null) return false
      if (a1.length !== a2.length) return false
      for (let i = 0; i < a1.length; i++) {
        if (a1[i] !== a2[i]) return false
      }
      return false
    },
    svgToBase64(svgStr) {
      return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svgStr)))}`;
    }
  }

}
</script>

<style lang="scss" scoped>
.qtSelectListItem {
  padding: 0px 40px 0px 10px;
  display: flex;
  align-items: center;
  cursor: pointer;
  user-select: none;
  width: 100%;

  .listsvg {
    width: 100%;
    height: 20px;
  }
}


.qtSelectContainer {
  flex: 1;
  box-sizing: border-box;
  min-width: 70px;
  height: 100%;
  border: 1px solid #8e8e8e;
  border-radius: 6px;
  background: #fff;
  position: relative;
  display: flex;
  align-items: center;

  .qtSelectContent {
    box-sizing: border-box;
    width: calc(100% - 27px);
    height: 100%;
    cursor: pointer;
    user-select: none;
    padding-left: 6px;
    padding-right: 4px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    display: flex;
    align-items: center;
  }

  .qtSelectBtn {
    box-sizing: unset;
    width: 6px;
    height: 6px;
    border-top: 1px solid #000;
    border-left: 1px solid #000;
    transition: all 0.4s;
    position: absolute;
    right: 8px;
    cursor: pointer;
    user-select: none;
  }

  .opacityAllow {
    border-color: transparent;
    background: unset;
  }

  .qtSelectList {
    padding: 4px 0;
    position: fixed;
    border: solid 1px #8e8e8e;
    border-top: 0;
    background: #fff;
    transition: all 0.4s;
    z-index: 400;
    border-radius: 0 0 6px 6px;

    .qtSelectListItem {
      padding: 4px 40px 4px 10px;
      display: flex;
      align-items: center;
      cursor: pointer;
      user-select: none;
      width: auto;

      .listsvg {
        width: 100%;
        height: 20px;
      }
    }


    .qtSelectListItemDisabled {
      color: #ccc;
    }

    :hover {
      background: #ffe699;
    }
  }

  .qtSelectListItemSelect {
    background: #ffe699;
  }

  .qtSelectContainerHideInput {
    width: 0;
    height: 0;
    position: absolute;
    border: 0;
    outline: none;
    right: 0;
    box-sizing: border-box;
    z-index: -100;
  }
}

.selectSizemini {
  height: 21px;
  border: 0;

  .qtSelectBtn {
    width: 19px;
    height: 19px;
    top: 1px;
    right: 3px;
  }
}
</style>
