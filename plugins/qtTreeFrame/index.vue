<template>
  <div class="qtTreeFrame ">
    <div class="qtTreeFrameItem"
         v-for="(item,index) in value"
         :key="index"
         :title="item.name">
      <!-- 树节点容器 -->
      <div class="qtTreeFrameItemContainer"
           :style="getTsbhTreeItemStyle(item,index)">
        <!-- 树节点箭头 -->
        <div class="tsbhTreeItemAllow"
             @click="item[childKey] && item[childKey].length > 0 ? expandItem(item,index) : null ">
          <tsbhButtonAllow :rotateDeg="item.isExpand ? 0 : -90"
                           v-if="item[childKey] && item[childKey].length > 0" />
        </div>
        <!-- 树节点文字 -->
        <span class="qtTreeFrameItemText"
              :style="getItemStyle(item.stateList)"
              @click="expandItem(item,index)">
          <!-- {{ [...treeIndex] }} -->
          {{ item.name }}
          <!-- {{ item.isExpand }} -->
        </span>
      </div>
      <!-- 如果有子节点则调用组件本身形成递归 -->
      <qtTreeFrame class="tsbhTreeChildNode"
                   @selectNodeChange="selectNodeChange"
                   :disabledColor="disabledColor"
                   :treeIndex="[...treeIndex,index]"
                   :selectNodeIndex="selectNodeIndex"
                   :childKey="childKey"
                   v-if="item[childKey] && item[childKey].length > 0"
                   v-show="item.isExpand"
                   v-model="item[childKey]" />
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'qtTreeFrame',
  props: {
    childKey: {
      type: String,
      default: (() => {
        return 'childNode'
      })
    },
    selectNodeIndex: {
      type: Array,
      default: (() => {
        return []
      })
    },
    treeIndex: {
      type: Array,
      default: (() => {
        return []
      })
    },
    value: {
      type: Array,
      default: []
    },
    disabledColor: {
      type: String,
      default: (() => {
        return '#b3b1b2'
      })
    }
  },
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      svgConfig
    }
  },
  mounted () {
    this.addExpand()
  },
  methods: {
    getItemStyle (stateList) {//根据树节点不同的state赋予节点文字不同的样式
      if (stateList && stateList.length > 0) {
        let styleCode = ''
        if (stateList.includes('bold')) {
          styleCode += 'font-weight: bold;'
        }
        if (stateList.includes('disabled')) {
          styleCode += `color:${this.disabledColor};`
        }
        if (stateList.includes('success')) {
          styleCode += 'color:#67C23A;'
        }
        if (stateList.includes('lock')) {
          styleCode += 'color:#0D5DA4;'
        }
        return styleCode
      } else {
        return ''
      }
    },
    getTsbhTreeItemStyle (item, index) {//设置选中的树节点样式
      let styleCode = ''
      if ([...this.treeIndex, index].join(',') === this.selectNodeIndex.join(',')) {
        styleCode += 'background-color:#d9d9d9;'
      }
      return styleCode
    },
    selectNodeChange (index, item) {//树结构中选中节点改变了
      this.$emit('selectNodeChange', index, item)
    },
    expandItem (item, index) {//展开并选中节点
      let copyValue = JSON.parse(JSON.stringify(this.value))
      copyValue[index].isExpand = !item.isExpand
      this.$emit('change', copyValue)
      this.selectNodeChange([...this.treeIndex, index], item)
    },
    addExpand () {
      if ([...this.treeIndex].length === 0) {
        let copyValue = JSON.parse(JSON.stringify(this.value))
        copyValue.forEach(item => {
          item.isExpand = true
        });
        this.$emit('change', copyValue)
      }

    },
  }
}
</script>

<style lang="scss" scoped>
.qtTreeFrame {
  .qtTreeFrameItem {
    .qtTreeFrameItemContainer {
      display: flex;
      align-items: center;
      padding-left: 4px;
      .qtTreeFrameItemText {
        font-size: 15px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        cursor: pointer;
        user-select: none;
      }
      .tsbhTreeItemAllow {
        cursor: pointer;
        user-select: none;
        width: 10px;
        height: 10px;
        min-width: 10px;
        min-height: 10px;
        margin-right: 4px;
      }
      .tsbhTreeItemCheckbox {
        margin-right: 4px;
      }
      .treeItemHandleList {
        display: flex;
        .treeItemHandleItem {
          width: 18px;
          height: 18px;
          margin-right: 4px;
          cursor: pointer;
          user-select: none;
        }
      }
    }
    .tsbhTreeChildNode {
      margin-left: 20px;
    }
  }
}
</style>