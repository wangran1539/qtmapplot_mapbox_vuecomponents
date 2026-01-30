<template>
  <div class="tsbhLabelTable">
    <div class="tsbhLabelTableHeader">
      <div class="tableItemIndex">
        #
      </div>
      <div class="tableItemType">
        类型
      </div>
      <div class="tableItemText">
        文字
      </div>
      <div class="tableItemSize"
           v-if="type === 'targetOutside'">
        大小
      </div>
      <div class="tableItemHandle tableItemHandleHeader">

      </div>
    </div>
    <div class="tsbhLabelTableScroll">
      <div class="tsbhLabelTableContainer">
        <!-- 表格行数据 -->
        <div :class="{tableItem:true,tableItemFirst:index === 0,tableItemLast:index === tableList.length - 1}"
             v-for="(item,index) in tableList"
             :key="index">
          <div class="tableItemIndex">
            {{ index + 1 }}
          </div>
          <tsbhSelect type='contentTextIndex'
                      v-model="tableList[index].type"
                      @change="emitChange"
                      class="tableItemType"
                      selectSize='mini' />
          <input class="tableItemText"
                 v-model="tableList[index].text"
                 @change="emitChange">
          <tsbhSelect type='contentTextIndex'
                      v-if="type === 'targetOutside'"
                      v-model="tableList[index].size"
                      @change="emitChange"
                      class="tableItemSize"
                      selectSize='mini' />
          <div class="tableItemHandle">
            <div class="tableItemHandleBtn"
                 v-html="svgConfig.labelTableUpArrow"
                 @click="moveTableItem(index,-1)">

            </div>
            <div class="tableItemHandleBtn"
                 v-html="svgConfig.labelTableDownArrow"
                 @click="moveTableItem(index,+1)">

            </div>
            <div class="tableItemHandleBtn"
                 v-html="svgConfig.labelTableCloseBtn"
                 @click="removeTableItem(index)">

            </div>
          </div>
        </div>
        <!-- 最后一行为添加行 -->
        <div class="tableItem">
          <div class="tableItemIndex">
            {{ tableList.length + 1 }}
          </div>
          <tsbhSelect type='contentTextIndex'
                      v-model="addInfo.type"
                      class="tableItemType"
                      selectSize='mini'
                      @change="addInfoToTableList" />
          <input class="tableItemText"
                 @blur="addInfoToTableList('input')"
                 v-model="addInfo.text">
          <tsbhSelect type='contentTextIndex'
                      v-model="addInfo.size"
                      class="tableItemSize"
                      selectSize='mini'
                      v-if="type === 'targetOutside'"
                      @change="addInfoToTableList" />
          <div class="tableItemHandle">

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {//标注表格
  name: 'tsbhLabelTable',
  props: ['type', 'value'],
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      svgConfig,
      addInfo: {},
      tableList: [
        // { type: '1', text: '1', size: '1' },
        // { type: '1', text: '3', size: '1' },
        // { type: '1', text: '4', size: '1' },
      ]
    }
  },
  created () {
    this.tableList = this.value
    this.refreshAddInfo()
  },
  methods: {
    emitChange () {
      this.$emit('change', this.tableList)
    },
    refreshAddInfo () {
      // 给添加行赋默认值
      if (this.tableList[0]) {
        Object.keys(this.tableList[0]).forEach(item => {
          this.addInfo[item] = ''
        })
      }
    },
    addInfoToTableList (flag) {//触发时将添加行的值push到表格数据中完成添加
      if (flag === 'input') {
        if (this.addInfo.text === '') {
          return
        }
      }
      this.tableList.push(JSON.parse(JSON.stringify(this.addInfo)))
      this.refreshAddInfo()
      this.$emit('change', this.tableList)
    },
    removeTableItem (index) {
      this.tableList.splice(index, 1)
      this.$emit('change', this.tableList)
    },
    moveTableItem (index, move) {
      const copyItem = this.tableList[index]
      this.tableList.splice(index, 1)
      this.tableList.splice(index + move, 0, copyItem)
      this.$emit('change', this.tableList)
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhLabelTable {
  width: 100%;
  height: 100%;
  border: solid 1px #737373;
  position: relative;
  .tsbhLabelTableHeader {
    display: flex;
    width: 100%;
    position: absolute;
    z-index: 200;
    div {
      background: #f3f3f3;
      border-bottom: solid 1px #737373;
    }
  }
  .tsbhLabelTableScroll {
    width: 100%;
    height: 100%;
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
    .tsbhLabelTableContainer {
      padding-top: 22px;
      .tableItem {
        display: flex;
        border-bottom: solid 1px #737373;
      }
      .tableItemFirst {
        .tableItemHandle {
          .tableItemHandleBtn:first-child {
            display: none;
          }
          .tableItemHandleBtn:nth-child(2) {
            margin-left: 26px;
          }
        }
      }
      .tableItemLast {
        .tableItemHandle {
          .tableItemHandleBtn:nth-child(2) {
            display: none;
          }
          .tableItemHandleBtn:last-child {
            margin-left: 26px;
          }
        }
      }
    }
  }
}

.tableItemIndex,
.tableItemType,
.tableItemText,
.tableItemSize,
.tableItemHandle {
  font-size: 15px;
  border-right: solid 1px #737373;
  display: flex;
  justify-items: center;
  justify-content: center;
  height: 22px;
}
.tableItemIndex {
  min-width: 14px;
  width: 14px;
}
.tableItemType {
  min-width: 80px;
  width: 80px;
}
.tableItemText {
  flex: 1;
  border-width: 0;
  padding: 0;
  margin: 0;
  outline: none;
  border-right-width: 1px;
}
input.tableItemText {
  padding-left: 4px;
  width: 0;
  box-sizing: border-box;
}
.tableItemSize {
  min-width: 70px;
  width: 70px;
}
.tableItemHandle {
  width: 70px;
  min-width: 70px;
  align-items: unset;
  justify-content: unset;
  .tableItemHandleBtn {
    width: 18px;
    height: 18px;
    margin-top: 2px;
    margin-left: 4px;
    cursor: pointer;
    user-select: none;
  }
}
.tableItemHandleHeader {
  margin-right: 8px;
}
</style>