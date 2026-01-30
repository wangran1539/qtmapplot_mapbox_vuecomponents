<template>
  <div :class="`tsbhSelectContainer selectSize${selectSize}`"
       ref="tsbhSelectContainer">
    <div class="tsbhSelectContent"
         :style="isDisabled ? `cursor: not-allowed;color:#c0c4cc;` : ''"
         @click="toggleSelectListOpen"
         @mousedown="toggleIsOpened"
         v-html="getSelectContent()">
    </div>
    <div :class="{tsbhSelectBtn:true,opacityAllow:opacityAllow}"
         :style="isDisabled ? `cursor: not-allowed;` : ''"
         @click="toggleSelectListOpen"
         @mousedown="toggleIsOpened">
      <tsbhButtonAllow :rotateDeg="isOpen ? 0 : 90" />
    </div>
    <!-- 如果下拉列表类型是svg则宽度为自适应，否则使用下拉框的宽度 -->
    <div class="tsbhSelectList"
         :style="`${selectListType === 'svg' ? '' : ('width:' + tsbhSelectListWidth + 'px;')}top:${tsbhSelectListTop}px;left:${tsbhSelectListLeft}px;`"
         v-show="isOpen">
      <div :class="{ tsbhSelectListItem: true, tsbhSelectListItemSelect: value === item.label ,tsbhSelectListItemMini:selectSize === 'mini' }"
           v-for="(item, index) in tsbhSelectList"
           :key="index"
           @mousedown="tsbhSelectListItemClick(item, index)">
        <div v-html="item[selectListType]"></div>
        <span v-if="type==='svgLibrary'"
              style="margin-left:10px">{{item.label}}</span>
      </div>
    </div>
    <input type="text"
           class="tsbhSelectContainerHideInput"
           @blur="closeSelectList"
           ref="tsbhSelectContainerRef">
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  props: ['type', 'value', 'showLabel', 'selectSize', 'isDisabled', 'selectList', 'opacityAllow'],
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      svgConfig,
      isOpen: false,
      tsbhSelectList: [],
      tsbhSelectListWidth: 100,
      selectListType: '',
      isOpened: false,
      tsbhSelectListTop: 0,
      tsbhSelectListLeft: 0,
    }
  },
  created () {
    switch (this.type) {//根据不同类型加载不同的下拉列表 selectListType为下拉列表项的类型，目前有svg和label两种
      case 'strokeWidth'://描边宽度
        this.tsbhSelectList = [
          { label: '1' },
          { label: '2' },
          { label: '3' },
          { label: '4' },
          { label: '5' },
        ]
        this.selectListType = 'label'
        break;
      case 'fontSize'://字号
        this.tsbhSelectList = [
          { label: '一号' },
          { label: '二号' },
          { label: '三号' },
          { label: '四号' },
          { label: '五号' },
        ]
        this.selectListType = 'label'
        break;
      case 'maxZoom'://最大可见层级
        this.tsbhSelectList = [
          { label: '无上限' },
          { label: '22' },
          { label: '21' },
          { label: '20' },
          { label: '19' },
        ]
        this.selectListType = 'label'
        break;
      case 'minZoom'://最小可见层级
        this.tsbhSelectList = [
          { label: '无下限' },
          { label: '4' },
          { label: '5' },
          { label: '6' },
          { label: '7' },

        ]
        this.selectListType = 'label'
        break;
      case 'textDirection'://文字方向
        this.tsbhSelectList = [
          { label: '横排' },
          { label: '竖排' },
        ]
        this.selectListType = 'label'
        break;
      case 'alignment'://居中
        this.tsbhSelectList = [
          { label: '居中' },
          { label: '居左' },
          { label: '居右' },
          { label: '居上' },
          { label: '居下' },
        ]
        this.selectListType = 'label'
        break;
      case 'isMirrorFlip'://是否镜像
        this.tsbhSelectList = [
          { label: '镜像' },
          { label: '无' },
        ]
        this.selectListType = 'label'
        break;
      case 'country'://国别选择器
        this.tsbhSelectList = [
          { label: '中国', color: '#d20001' },
          { label: '俄罗斯', color: '#c800a8' },
          { label: '朝鲜', color: '#c87d00' },
          { label: '美国', color: '#0000dc' },
          { label: '印度', color: '#0071c1' },
          { label: '日本', color: '#538234' },
          { label: '英国', color: '#538234' },
          { label: '澳大利亚', color: '#538234' },
          { label: '加拿大', color: '#538234' },
          { label: '越南', color: '#807700' },
          { label: '蒙古', color: '#767070' },
        ]
        this.selectListType = 'label'
        break;
      case 'lineType'://线型
        this.tsbhSelectList = [
          { label: '1', svg: svgConfig.lineType1 },
          { label: '2', svg: svgConfig.lineType2 },
          { label: '3', svg: svgConfig.lineType3 },
          { label: '4', svg: svgConfig.lineType4 },
          { label: '5', svg: svgConfig.lineType5 }
        ]
        this.selectListType = 'svg'
        break
      case 'lineStyle'://线段
        this.tsbhSelectList = [
          { label: '1', svg: svgConfig.lineStyle1 },
          { label: '2', svg: svgConfig.lineStyle2 },
          { label: '3', svg: svgConfig.lineStyle3 },
          { label: '4', svg: svgConfig.lineStyle4 },
          { label: '5', svg: svgConfig.lineStyle5 },
          { label: '6', svg: svgConfig.lineStyle6 },
          { label: '7', svg: svgConfig.lineStyle7 },
          { label: '8', svg: svgConfig.lineStyle8 }
        ]
        this.selectListType = 'svg'
        break
      case 'lineBeforeArrow'://线段头部箭头
        this.tsbhSelectList = [
          { label: '1', svg: svgConfig.lineBeforeArrow1 },
          { label: '2', svg: svgConfig.lineBeforeArrow2 },
          { label: '3', svg: svgConfig.lineBeforeArrow3 },
          { label: '4', svg: svgConfig.lineBeforeArrow4 },
          { label: '5', svg: svgConfig.lineBeforeArrow5 },
          { label: '6', svg: svgConfig.lineBeforeArrow6 },
        ]
        this.selectListType = 'svg'
        break
      case 'lineAfterArrow'://线段尾部箭头
        this.tsbhSelectList = [
          { label: '1', svg: svgConfig.lineAfterArrow1 },
          { label: '2', svg: svgConfig.lineAfterArrow2 },
          { label: '3', svg: svgConfig.lineAfterArrow3 },
          { label: '4', svg: svgConfig.lineAfterArrow4 },
          { label: '5', svg: svgConfig.lineAfterArrow5 },
          { label: '6', svg: svgConfig.lineAfterArrow6 },
        ]
        this.selectListType = 'svg'
        break
      case 'lineArrowSize'://线段箭头大小
        this.tsbhSelectList = [
          { label: '1', svg: svgConfig.lineArrowSize1 },
          { label: '2', svg: svgConfig.lineArrowSize2 },
          { label: '3', svg: svgConfig.lineArrowSize3 },
          { label: '4', svg: svgConfig.lineArrowSize4 },
          { label: '5', svg: svgConfig.lineArrowSize5 },
          { label: '6', svg: svgConfig.lineArrowSize6 },
          { label: '7', svg: svgConfig.lineArrowSize7 },
          { label: '8', svg: svgConfig.lineArrowSize8 },
          { label: '9', svg: svgConfig.lineArrowSize9 },
        ]
        this.selectListType = 'svg'
        break
      case 'serifType'://衬线类型
        this.tsbhSelectList = [
          { label: '内衬' },
          { label: '外衬' },
          { label: '内外衬' },
        ]
        this.selectListType = 'label'
        break
      case 'contentTextIndex':
        this.tsbhSelectList = [
          { label: '索引1' },
          { label: '索引2' },
          { label: '索引3' },
        ]
        this.selectListType = 'label'
        break
      case 'fontType'://字体
        this.tsbhSelectList = [
          { label: '黑体' },
          { label: '粗体' },
          { label: '斜体' },
        ]
        this.selectListType = 'label'
        break
      case 'outTextPosition'://注记文字方向
        this.tsbhSelectList = [
          { label: '下' },
          { label: '上' },
          { label: '右' },
          { label: '左' },
          { label: '左上' },
          { label: '右上' },
          { label: '左下' },
          { label: '右下' },
        ]
        this.selectListType = 'label'
        break
      case 'labelLibrary'://标号库
        this.tsbhSelectList = [
          { label: '标准标号库' },
          { label: '扩展标号库' },
          { label: '常用标号库' },
        ]
        this.selectListType = 'label'
        break
      case 'svgLibrary'://标号库
        this.tsbhSelectList = this.selectList
        this.selectListType = 'svg'
        break
      case 'timeEditTabelType'://甘特图表头类型
        this.tsbhSelectList  = [
          { label: '阶段' },
          { label: '声音' },
        ]
        break
      default:
        break;
    }
    if (this.selectList && this.selectList.length > 0 && this.type !== 'svgLibrary') {
      this.tsbhSelectList = this.selectList
      this.selectListType = 'label'
    }
  },
  mounted () {//这里想监听弹框元素的滚动事件，但是没有监听到
    // const config = { attributeFilter: ['scrollTop', 'scrollLeft'] };
    // const observer = new MutationObserver(this.refCallBack);
    // observer.observe(this.$refs.tsbhSelectContainer, config)
  },
  methods: {
    refCallBack (...param) {
      console.log(param)
    },
    toggleIsOpened () {//鼠标落下时记录当前的下拉状态
      this.isOpened = this.isOpen
    },
    toggleSelectListOpen () {
      this.tsbhSelectListWidth = this.$refs.tsbhSelectContainer.clientWidth
      this.tsbhSelectListTop = this.$refs.tsbhSelectContainer.getBoundingClientRect().top + this.$refs.tsbhSelectContainer.clientHeight
      let selectListLeft = this.$refs.tsbhSelectContainer.getBoundingClientRect().left + Math.abs(this.$refs.tsbhSelectContainer.clientLeft - 1)
      if (this.opacityAllow) selectListLeft -= 2
      this.tsbhSelectListLeft = selectListLeft
      if (this.isDisabled) return
      if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
        this.isOpen = true
        this.$refs.tsbhSelectContainerRef.focus()
      }
    },
    closeSelectList () {
      this.isOpen = false
    },
    tsbhSelectListItemClick (item, index) {
      if(this.type==='svgLibrary'){
        this.$emit('change', item.value)
      }else{
        this.$emit('change', item.label)
      }
      this.isOpen = false
    },
    getSelectContent () {
      if (this.showLabel) {//如果有特定显示的label则直接显示
        return this.showLabel
      }
      if (this.selectListType === 'label') {//返回文字label
        return this.value
      }
      if (this.selectListType === 'svg') {//展示选中的svg
        if (this.type === 'svgLibrary') {
          if (this.tsbhSelectList.find(v => v.value === this.value)) {
            let selectPlot = this.tsbhSelectList.find(v => v.value === this.value);
            if(!selectPlot) return null
            let html = ` <div style="display:flex;grid-gap:10px">
           ${selectPlot.svg}
      <span>${selectPlot.label}</span>
       </div>`
            return html
          } else {
            let selectPlot = this.tsbhSelectList[0]
             if(!selectPlot) return null
            let html = ` <div style="display:flex;grid-gap:10px">
           ${selectPlot.svg}
      <span>${selectPlot.label}</span>
       </div>`
            return html
          }
        } else {
          if (this.tsbhSelectList.find(v => v.label === this.value)) {
            return this.tsbhSelectList.find(v => v.label === this.value).svg
          } else {
            return this.tsbhSelectList[0].svg
          }
        }

      }
    }
  }

}
</script>

<style lang="scss" scoped>
.tsbhSelectContainer {
  flex: 1;
  box-sizing: border-box;
  min-width: 70px;
  height: 28px;
  border: solid 1px #747474;
  background: #fff;
  position: relative;
  display: flex;
  align-items: center;
  font-size: 15px;
  .tsbhSelectContent {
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

  .tsbhSelectBtn {
    height: 28px;
    width: 28px;
    background: #e6e6e6;
    box-sizing: border-box;
    border: solid 2px #747474;
    position: absolute;
    right: -1px;
    top: -1px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    user-select: none;
  }
  .opacityAllow {
    border-color: transparent;
    background: unset;
  }

  .tsbhSelectList {
    padding: 4px 0;
    position: fixed;
    border: solid 1px #747474;
    background: #fff;
    transition: all 0.4s;
    z-index: 400;
    max-height: 200px;
    overflow-y: auto;

    .tsbhSelectListItem {
      margin: 2px;
      padding: 2px 0;
      display: flex;
      align-items: center;
      cursor: pointer;
      user-select: none;
      font-size: 15px;
    }

    :hover {
      background: #ffe699;
    }
    .tsbhSelectListItemMini {
      font-size: unset;
    }
  }

  .tsbhSelectListItemSelect {
    background: #ffe699;
  }

  .tsbhSelectContainerHideInput {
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
  font-size: unset;

  .tsbhSelectBtn {
    width: 19px;
    height: 19px;
    top: 1px;
    right: 3px;
  }
}
</style>