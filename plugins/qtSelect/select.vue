<template>
  <div :class="`qtSelectContainer selectSize${selectSize}`" ref="qtSelectContainer">
    <div v-if="selectListType === 'labelSvg'" :class="{ qtSelectListItem: true }"
      :style="isDisabled ? `cursor: not-allowed;color:#c0c4cc;` : ''" @click="toggleSelectListOpen" class="selectListRow"
      @mousedown="toggleIsOpened">
      <div class="listsvg" v-html="getSelectContent('svg')"></div>
      <div class="listlabel" v-html="getSelectContent('label')"></div>
    </div>
    <div class="qtSelectContent" v-if="selectListType === 'divLine'"
      :style="isDisabled ? `cursor: not-allowed;color:#c0c4cc;` : ''" @click="toggleSelectListOpen"
      @mousedown="toggleIsOpened" v-html="getSelectContent()">
    </div>
    <div class="qtSelectContent" v-else
      :style="isDisabled ? `cursor: not-allowed;color:#c0c4cc;` : ''" @click="toggleSelectListOpen"
      @mousedown="toggleIsOpened" v-html="getSelectContent()">
    </div>
    <!-- 当下拉框没有值的时候  展示下拉提示 -->
    <div class="qtSelectPlaceholder" v-if="!value && selectPlaceholder">{{ selectPlaceholder }}</div>
    <div :class="{ qtSelectBtn: true, opacityAllow: opacityAllow }"
      :style="(isDisabled ? `cursor: not-allowed;` : '') + `transform: rotate(${isOpen ? 45 : -135}deg);`"
      @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
    </div>
    <!-- 如果下拉列表类型是svg则宽度为自适应，否则使用下拉框的宽度 -->
    <div class="qtSelectList" ref="qtSelectList" v-if="(selectListType === 'svg' || selectListType === 'label') && isOpen"
      :style="{
        width: selectListType === 'svg' ? '' : (qtSelectListWidth + 'px'), top: qtSelectListTop, left: qtSelectListLeft,
        '--beforeBottom': qtSelectListBeforeStyle.bottom, '--beforeTop': qtSelectListBeforeStyle.top,
        '--afterBottom': qtSelectListAfterStyle.bottom, '--afterTop': qtSelectListAfterStyle.top,
        '--beforeBorderColor': qtSelectListBeforeStyle.borderColor, '--afterBorderColor': qtSelectListAfterStyle.borderColor
      }">
      <div class="selectCon scrollbar">
        <div
          :class="{ qtSelectListItem: true, oneSpace:true, qtSelectListItemDisabled: item.disabled, qtSelectListItemSelect: typeof (value) === 'object' && value !== null ? value.indexOf(item[defaultProps.label]) !== -1 : value === item[defaultProps.label] }"
          v-for="(item, index) in selectList" :key="index" @mousedown="qtSelectListItemClick(item, index)" :title="item[defaultProps.label]"
          v-html="item[defaultProps.label]">
        </div>
      </div>
    </div>
    <div class="qtSelectList" v-if="selectListType === 'labelSvg' && isOpen" :style="{
      width: selectListType === 'svg' ? '' : (qtSelectListWidth + 'px'), top: qtSelectListTop, left: qtSelectListLeft,
      '--beforeBottom': qtSelectListBeforeStyle.bottom, '--beforeTop': qtSelectListBeforeStyle.top,
      '--afterBottom': qtSelectListAfterStyle.bottom, '--afterTop': qtSelectListAfterStyle.top,
      '--beforeBorderColor': qtSelectListBeforeStyle.borderColor, '--afterBorderColor': qtSelectListAfterStyle.borderColor
    }">
      <div class="selectCon">
        <div :class="{ qtSelectListItem: true, qtSelectListItemSelect: value === item[defaultProps.label] }" class="selectListRow"
          v-for="(item, index) in selectList" :key="index" @mousedown="qtSelectListItemClick(item, index)">
          <div class="listsvg" v-html="item.svg"></div>
          <div class="listlabel" v-html="item[defaultProps.label]"></div>
        </div>
      </div>
    </div>
    <div class="qtSelectList" ref="qtSelectList"  v-if="selectListType === 'divLine' && isOpen"  :style="{
      width: (qtSelectListWidth + 'px'), top: qtSelectListTop, left: qtSelectListLeft,
      '--beforeBottom': qtSelectListBeforeStyle.bottom, '--beforeTop': qtSelectListBeforeStyle.top,
      '--afterBottom': qtSelectListAfterStyle.bottom, '--afterTop': qtSelectListAfterStyle.top,
      '--beforeBorderColor': qtSelectListBeforeStyle.borderColor, '--afterBorderColor': qtSelectListAfterStyle.borderColor}">
      <div class="selectCon">
        <div :class="{ qtSelectListItem: true,qtSelectListItemDisabled: item.disabled, qtSelectListItemSelect: value === item[defaultProps.label] }" 
          v-for="(item, index) in selectList" :key="index" @mousedown="qtSelectListItemClick(item, index)">
          <div class="divLine" v-html="getDivLine(item)"></div>
        </div>
      </div>
    </div>
    <input type="text" class="qtSelectContainerHideInput" @blur="closeSelectList" ref="qtSelectContainerRef">
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  // props: ['type', 'value', 'showLabel', 'selectSize', 'isDisabled', 'selectList', 'opacityAllow', 'isMoreChoose'],
  props:{
    type:{},
    value:{},
    showLabel:{},
    selectSize:{},
    isDisabled:{},
    selectList:{},
    opacityAllow:{},
    isMoreChoose:{},
    defaultProps:{
      type:Object,
      default:(()=>{
        return {
          label:"label",
          value:"value"
        }
      })
    },
    selectPlaceholder: {},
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
      selectListType: 'label',
      isOpened: false,
      qtSelectListTop: '0',
      qtSelectListLeft: '0',
      nowValue: [],
      qtSelectListAfterStyle: {
        top: "-12px",
        bottom: "auto",
        borderColor: "transparent transparent #fff"
      },
      qtSelectListBeforeStyle: {
        top: "-14px",
        bottom: "auto",
        borderColor: "transparent transparent #8e8e8e"
      }
    }
  },
  watch: {
    selectPlaceholder(newVal, oldVal) {
    }
  },
  created() {
    if (this.selectList && this.selectList.length > 0) {
      this.selectListType = 'label'
      if(this.type) this.selectListType = this.type
    }
  },
  mounted() {//这里想监听弹框元素的滚动事件，但是没有监听到
    // const config = { attributeFilter: ['scrollTop', 'scrollLeft'] };
    // const observer = new MutationObserver(this.refCallBack);
    // observer.observe(this.$refs.qtSelectContainer, config)
  },
  methods: {
    getDivLine(item){
      if(!Array.isArray(item[this.defaultProps.value])) return
      let linearStyle = ""
      let i = 0
      item[this.defaultProps.value].forEach((v,n)=> {
        v = v*3
        linearStyle = linearStyle+ ( n%2===0?`red ${0}px,red ${i+v}px`:`transparent ${i}px, transparent ${i+v}px` )+ ((n===item[this.defaultProps.value].length -1) ?"":",")
        i=i+v
      });
      let dom = `<div  style="height: 3px;width:100%;  background: repeating-linear-gradient(to right, ${linearStyle});"></div>`
      return dom
    },
    refCallBack(...param) {
      console.log(param)
    },
    toggleIsOpened(event) {//鼠标落下时记录当前的下拉状态
      this.isOpened = this.isOpen
    },
    toggleSelectListOpen(event) {
      this.triangleBottom = "auto"
      this.qtSelectListWidth = this.$refs.qtSelectContainer.clientWidth
      this.qtSelectListTop = this.$refs.qtSelectContainer.getBoundingClientRect().top + this.$refs.qtSelectContainer.clientHeight + 10 + 'px'
      this.qtSelectListLeft = this.$refs.qtSelectContainer.getBoundingClientRect().left + Math.abs(this.$refs.qtSelectContainer.clientLeft - 1) + 'px'
      this.qtSelectListAfterStyle.top = '-12px'
      this.qtSelectListAfterStyle.bottom = 'auto'
      this.qtSelectListAfterStyle.borderColor = 'transparent transparent #fff'
      this.qtSelectListBeforeStyle.top = '-14px'
      this.qtSelectListBeforeStyle.bottom = 'auto'
      this.qtSelectListBeforeStyle.borderColor = 'transparent transparent #8e8e8e'
      if (this.isDisabled) return
      if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
        this.isOpen = true
        this.$refs.qtSelectContainerRef.focus()
      }
      this.$nextTick(() => {
        // 判断底部是否能放下
        if (this.isOpen) {
          let screenBound = document.documentElement.clientHeight - (event.screenY + 10)
          let baseHeight = this.$refs.qtSelectList.clientHeight
          if (screenBound - baseHeight <= 0) {
            this.qtSelectListTop = "auto"
            this.qtSelectListTop = this.$refs.qtSelectContainer.getBoundingClientRect().top + this.$refs.qtSelectContainer.clientHeight - 40 - this.$refs.qtSelectList.clientHeight + 'px'
            this.qtSelectListAfterStyle.top = 'auto'
            this.qtSelectListAfterStyle.bottom = '-12px'
            this.qtSelectListAfterStyle.borderColor = '#fff transparent transparent'
            this.qtSelectListBeforeStyle.top = 'auto'
            this.qtSelectListBeforeStyle.bottom = '-14px'
            this.qtSelectListBeforeStyle.borderColor = '#8e8e8e transparent transparent'
          }
        }
      })
    },
    closeSelectList() {
      this.isOpen = false
    },
    qtSelectListItemClick(item, index) {
      if (item.disabled) return
      // let nowValue = []
      if (this.isMoreChoose) {
        if (this.nowValue.indexOf(item[this.defaultProps.label]) !== -1) {
          this.nowValue = this.nowValue.filter(j => j !== item[this.defaultProps.label])
        } else {
          this.nowValue.push(item[this.defaultProps.label])
          // if(Object.keys(item).includes('value'))this.nowValue.push(item.value)
        }
        this.$emit('change', this.nowValue)
      } else {
        this.nowValue = item[this.defaultProps.label]
        if (Object.keys(item).includes(this.defaultProps.value)) this.nowValue = item[this.defaultProps.value]
        this.$emit('change', this.nowValue)
        this.isOpen = false
        setTimeout(() => {
           this.$emit('selectChange',this.nowValue)
        }, 0);
      }
    },
    getSelectContent(type) {
      if (this.showLabel) {//如果有特定显示的label则直接显示
        return this.showLabel
      }
      if (this.selectListType === 'label') {//返回文字label
        const findValue = this.selectList.find(v => this.compareArray(v[this.defaultProps.value], this.value))
        const findLabel = this.selectList.find(v => this.compareArray(v[this.defaultProps.label], this.value))
        if (findValue) var returnValue = findValue[this.defaultProps.label]
        if (findLabel) var returnValue = findLabel[this.defaultProps.label]
        if (this.isMoreChoose) var returnValue = this.nowValue.toString()
        return returnValue
      }
      if (this.selectListType === 'svg') {//展示选中的svg
        if (this.selectList.find(v => v[this.defaultProps.label] === this.value)) {
          return this.selectList.find(v => v[this.defaultProps.label] === this.value).svg
        } else {
          return this.selectList[0].svg
        }
      }
      if (this.selectListType === 'labelSvg') {//返回label svg 
        if (type == 'svg') {
          if (this.selectList.find(v => v[this.defaultProps.label] === this.value)) {
            return this.selectList.find(v => v[this.defaultProps.label] === this.value).svg
          } else {
            return this.selectList[0].svg
          }
        } else {
          return this.value
        }
      }
      if (this.selectListType === 'divLine') {//线条
        return this.getDivLine({value:this.value})
      }
    },
    compareArray(a1, a2) {
      if (a1 === a2) return true
      if ((!a1 && a2) || (a1 && !a2)) return false
      if (a1 === undefined || a2 === undefined) return false
      if (a1 === null || a2 === null) return false
      if (a1.length !== a2.length) return false
      if (JSON.stringify(a1) === JSON.stringify(a2)) return true
      for (let i = 0; i < a1.length; i++) {
        if (a1[i] !== a2[i]) return false
      }
      return false
    },
  }

}
</script>

<style lang="scss" scoped>
.selectListRow {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding-left: 5px;

  .listsvg {
    width: 20px;
    height: 20px;
    margin-right: 3px;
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
  .qtSelectPlaceholder{
    position: absolute;
    top: 2px;
    left: 10px;
    font-size: 14px;
    color: #ccc;
  }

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
    // border-top: 0;
    background: #fff;
    // transition: all 0.4s;
    z-index: 400;
    border-radius: 6px;

    &::after,
    &::before {
      position: absolute;
      left: 8px;
      border: 7px solid;
      content: '';
    }

    &::after {
      top: var(--afterTop);
      bottom: var(--afterBottom);
      border-color: var(--afterBorderColor);
    }

    &::before {
      top: var(--beforeTop);
      bottom: var(--beforeBottom);
      border-color: var(--beforeBorderColor);
    }

    .selectCon {
      max-height: 200px;
      overflow-y: auto;
      overflow-x: hidden;
    }
    .divLine{
      width: 100%;
      height: 30px;
      display: flex;
      align-items: center;
    }

    .qtSelectListItem {
        margin: 2px;
        padding: 2px 0;
        display: flex;
        align-items: center;
        cursor: pointer;
        user-select: none;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        &:hover {
            background: #ffe699;
        }
    }

    .qtSelectListItemDisabled {
      color: #ccc;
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
