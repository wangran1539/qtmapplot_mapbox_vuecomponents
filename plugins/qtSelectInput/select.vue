<template>
  <div :class="`qtSelectContainer selectSize${selectSize}`"
       ref="qtSelectContainer">
    <div class="qtSelectContent"
         :style="isDisabled ? `cursor: not-allowed;color:#c0c4cc;` : ''">
          <qtTextInput class="qtSelectInputContent" :placeholder="placeholder" v-model="returnLabel" @change="textInputChange"/>
    </div>
    <div class="qtSelectBtnBox"  @click="toggleSelectListOpen">
        <div :class="{qtSelectBtn:true,opacityAllow:opacityAllow}"
            :style="(isDisabled ? `cursor: not-allowed;` : '')+`transform: rotate(${isOpen?45:-135}deg);`"
            @mousedown="toggleIsOpened">
        </div>
    </div>
    <!-- 如果下拉列表类型是svg则宽度为自适应，否则使用下拉框的宽度 -->
    <div class="qtSelectList"
        ref="qtSelectList"
         :style="{width: qtSelectListWidth + 'px',top:qtSelectListTop,left:qtSelectListLeft,
        '--beforeBottom': qtSelectListBeforeStyle.bottom, '--beforeTop': qtSelectListBeforeStyle.top,
        '--afterBottom': qtSelectListAfterStyle.bottom, '--afterTop': qtSelectListAfterStyle.top,
        '--beforeBorderColor': qtSelectListBeforeStyle.borderColor, '--afterBorderColor': qtSelectListAfterStyle.borderColor}"
        v-show="isOpen">
      <div :class="{ qtSelectListItem: true, qtSelectListItemDisabled: item.disabled }"
           v-for="(item, index) in selectList"
           :key="index"
           @mousedown="qtSelectListItemClick(item, index)"
           v-html="item[defaultProps.label] || item.name">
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
  props:{
    value:{},
    showLabel:{},
    selectSize:{},
    isDisabled:{},
    selectList:{},
    opacityAllow:{},
    placeholder:{},
    defaultProps:{
      type:Object,
      default:(()=>{
        return {
          label:"label",
          value:"value"
        }
      })
    }
  },
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      svgConfig,
      isOpen: false,
      qtSelectListWidth: 100,
      isOpened: false,
      qtSelectListTop: '0',
      qtSelectListLeft: '0',
    qtSelectListAfterStyle: {
        top: "-12px",
        bottom: "auto",
        borderColor: "transparent transparent #fff"
      },
      qtSelectListBeforeStyle: {
        top: "-14px",
        bottom: "auto",
        borderColor: "transparent transparent #8e8e8e"
      },
      returnLabel:'',
    }
  },
  methods: {
    textInputChange(val){
        let obj={
            type:"input",
            value:val
        }
        this.$emit('change', obj);
    },
    toggleIsOpened () {//鼠标落下时记录当前的下拉状态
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
    closeSelectList () {
      this.isOpen = false
    },
    qtSelectListItemClick (item, index) {
        if(item.disabled) return
        let nowValue = item[this.defaultProps.label]
        if(Object.keys(item).includes(this.defaultProps.value))nowValue=item[this.defaultProps.value]
        let obj={
            type:'select',
            value:nowValue
        }
        this.$emit('change', obj)
        setTimeout(() => {
            this.returnLabel=this.getSelectContent()
        }, 0);
        this.isOpen = false
    },
    getSelectContent (type) {
        if (this.showLabel) {//如果有特定显示的label则直接显示
            return this.showLabel
        }
        const findValue = this.selectList.find(v => this.compareArray(v[this.defaultProps.value], this.value.value))
        const findLabel = this.selectList.find(v => this.compareArray(v[this.defaultProps.label], this.value.value))
        if(findValue)var returnValue = findValue[this.defaultProps.label]
        if(findLabel)var returnValue = findLabel[this.defaultProps.label]
        return returnValue
    },
    compareArray(a1,a2){
      if(a1 === a2) return true
      if((!a1 && a2) || ( a1 && !a2 ))return false
      if(a1 === undefined || a2 === undefined)return false
      if(a1 === null || a2 === null) return false
      if(a1.length !== a2.length)return false
      for(let i=0;i<a1.length;i++){
        if(a1[i] !== a2[i])return false
      }
      return false
    },
  },
  watch:{
    value:{
      handler(newVal,oldVal){
        this.$nextTick(()=>{
          if( typeof newVal !== "object" && newVal!==""){
            let returnValue = newVal
            const findValue = this.selectList.find(v => this.compareArray(v[this.defaultProps.value], newVal))
            const findLabel = this.selectList.find(v => this.compareArray(v[this.defaultProps.label], newVal))
            if(findValue)returnValue = findValue[this.defaultProps.label]
            if(findLabel)returnValue = findLabel[this.defaultProps.label]
            this.returnLabel=returnValue
          }
        })
      },
      immediate:true
    }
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
    .qtSelectInputContent{
      width: 100%;
      height: 100%;
     ::v-deep .qtTextInputContent{
        border: 0px solid #8e8e8e;
        padding-left: 0px;
     }
    }
  }
  .qtSelectBtnBox{
    position: relative;
    padding: 20px;
    cursor: pointer;
     .qtSelectBtn {
        box-sizing: unset;
        width: 6px;
        height: 6px;
        border-top: 1px solid #000;
        border-left: 1px solid #000;
        transition: all 0.4s;
        position: absolute;
        right: 15px;
        top: 16px;
        user-select: none;
    }
  }

 

  .opacityAllow {
    border-color: transparent;
    background: unset;
  }

  .qtSelectList {
    padding: 4px 0;
    position: fixed;
    border: solid 1px #8e8e8e;
    background: #fff;
    z-index: 400;
    border-radius: 0 0 6px 6px;
    max-height: 500px;
    overflow-y: auto;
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


    .qtSelectListItem {
      margin: 2px;
      padding: 2px 0;
      display: flex;
      align-items: center;
      cursor: pointer;
      user-select: none;
    }
    .qtSelectListItemDisabled{
      color: #ccc;
    }

    :hover {
      background: #ffe699;
    }
    &::-webkit-scrollbar {
            background-color: #dadada;
            width: 5px;
            height: 2px;
    }

    &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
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
