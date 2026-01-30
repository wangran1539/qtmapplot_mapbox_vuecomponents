<template>
  <div class="tsbhMatchingLabelEditPopup">
    <div class="tsbhMatchingLabelEditPopupTitle">
      搭配标号
    </div>
    <div class="tsbhMatchingLabelEditPopupContainer">
      <div class="labelClassification">
        <tsbhTree v-model="treeList"
                  @selectNodeChange="selectNodeChange"
                  @handleItemClick="handleItemClick"
                  :treeConfig="classConfig"
                  :childKey="childKey"
                  :selectNodeIndex="selectNodeIndex" />
      </div>
      <div class="labelListScroll">
        <div class="labelListContainer">
          <div :class="{labelListItem:true,labelListSelectItem:labelListSelectIndex === index}"
               v-for="(item,index) in labelList"
               :key="index"
               v-html="item.svg"
               @click="labelListItemClick(item,index)">
          </div>
        </div>

      </div>
    </div>
    <div class="tsbhMatchingLabelEditPopupDirection">
      <span class="tsbhMatchingLabelEditPopupDirectionTitle">
        标号方向
      </span>
      <tsbhRadio label="向前"
                 v-model="popupDirection"
                 radioKey="before"
                 class="tsbhMatchingLabelEditPopupDirectionRadio" />
      <tsbhRadio label="向后"
                 v-model="popupDirection"
                 radioKey="after"
                 class="tsbhMatchingLabelEditPopupDirectionRadio" />
      <tsbhRadio label="向左"
                 v-model="popupDirection"
                 radioKey="left"
                 class="tsbhMatchingLabelEditPopupDirectionRadio" />
      <tsbhRadio label="向右"
                 v-model="popupDirection"
                 radioKey="right"
                 class="tsbhMatchingLabelEditPopupDirectionRadio" />
    </div>
    <div class="tsbhMatchingLabelEditPopupBtns">
      <div class="tsbhMatchingLabelEditPopupBtn"
           @click="saveClick">
        确定
      </div>
      <div class="tsbhMatchingLabelEditPopupBtn"
           @click="cancelClick">
        取消
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'tsbhMatchingLabelEditPopup',
  props: {
    labelClass: {
      type: Array,
      default: () => {
        return []
      }
    },
    classConfig: {
      type: Array,
      default: () => {
        return []
      }
    },
    labelList: {
      type: Array,
      default: () => {
        return []
      }
    },
    childKey: {
      type: String,
      default: () => {
        return 'children'
      }
    },
  },
  data () {
    return {
      selectNodeIndex: [],
      svgConfig,
      treeList: [],
      popupDirection: 'before',
      labelListSelectIndex: 1,
    }
  },
  created () {
    this.treeList = this.labelClass
  },
  methods: {
    saveClick () {
      this.$emit('confirmEvent', this.labelListSelectIndex, this.popupDirection)
    },
    cancelClick () {
      this.$emit('cancelEvent')
    },
    labelListItemClick (item, index) {
      this.labelListSelectIndex = index
    },
    handleItemClick (key, index) {
      console.log(key, index)
    },
    selectNodeChange (index) {
      this.selectNodeIndex = index
      this.$emit('classChange', index)
    },
  }
}
</script>

<style lang="scss" scoped>
.tsbhMatchingLabelEditPopup {
  background: #f3f3f3;
  border: solid 1px #0d5da4;
  .tsbhMatchingLabelEditPopupTitle {
    height: 34px;
    background: #0d5da4;
    color: #fff;
    font-weight: bold;
    font-size: 20px;
    padding-left: 6px;
    display: flex;
    align-items: center;
  }
  .tsbhMatchingLabelEditPopupContainer {
    padding: 12px 10px;
    display: flex;
    .labelClassification {
      width: 162px;
      height: 270px;
      margin-right: 4px;
      border: solid 1px #737373;
      box-sizing: border-box;
      overflow-y: auto;
      scrollbar-color: #c4c4c4 #dadada;
      scrollbar-width: thin;
      -ms-overflow-style: none;
      &::-webkit-scrollbar {
        background-color: #dadada;
        width: 8px;
        height: 2px;
      }
      &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
      }
    }
    .labelListScroll {
      width: 214px;
      height: 270px;
      border: solid 1px #737373;
      box-sizing: border-box;
      overflow-y: scroll;
      scrollbar-color: #c4c4c4 #dadada;
      scrollbar-width: thin;
      -ms-overflow-style: none;
      &::-webkit-scrollbar {
        background-color: #dadada;
        width: 8px;
        height: 2px;
      }
      &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
      }
      .labelListContainer {
        display: flex;
        flex-wrap: wrap;
        .labelListItem {
          border-right: solid 1px #737373;
          border-bottom: solid 1px #737373;
          width: 46px;
          height: 46px;
          cursor: pointer;
          user-select: none;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2px;
        }
        .labelListSelectItem {
          background: #ffe699;
          &::before {
            content: "";
            position: absolute;
            width: 52px;
            height: 52px;
            border: solid 2px red;
            box-sizing: border-box;
            top: -1px;
            left: -1px;
            pointer-events: none;
          }
        }
      }
    }
  }
  .tsbhMatchingLabelEditPopupDirection {
    display: flex;
    margin-bottom: 16px;
    justify-content: center;
    .tsbhMatchingLabelEditPopupDirectionTitle {
      font-size: 18px;
      padding-right: 6px;
    }
    .tsbhMatchingLabelEditPopupDirectionRadio {
      margin-left: 8px;
    }
  }
  .tsbhMatchingLabelEditPopupBtns {
    display: flex;
    margin-bottom: 6px;
    justify-content: center;
    .tsbhMatchingLabelEditPopupBtn {
      font-size: 15px;
      border: solid 1px #8f8f8f;
      padding: 4px 20px;
      background: #e6e6e6;
      border-radius: 4px;
      cursor: pointer;
      user-select: none;
    }
    .tsbhMatchingLabelEditPopupBtn:first-child {
      margin-right: 10px;
    }
  }
}
</style>