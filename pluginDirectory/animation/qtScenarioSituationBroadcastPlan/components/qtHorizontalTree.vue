<template>
  <div class="qtTree">
    <div class="qtTreeItem"
         v-for="(item,index) in value"
         :key="index"
         :title="item.name">
      <!-- 树节点容器 -->
      <div class="qtTreeItemContainer"
           @click="expandItem(item,index)"
           :style="getQtTreeItemStyle(item,index)">
        <!-- 树节点文字-->
        <span class="qtTreeItemText">
          {{ item.name }}
        </span>
        <!-- 树节点箭头 -->
        <div class="treeExpandBtnContainer">
          <div class="treeExpandBtn"
               v-if="item[childKey] && item[childKey].length > 0"
               :style="`transform: rotate(${item.isExpand?135:135}deg);`"></div>
        </div>
      </div>
      <!-- 如果有子节点则调用组件本身形成递归 -->
      <qtTree class="qtTreeChildNode"
              @selectNodeChange="selectNodeChange"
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
import Enum from "@p/js/qtSimuationBroadcastEnum"

export default {
  name: 'qtTree',
  props: {
    childKey: {
      type: String,
      default: (() => {
        return 'children'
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
      default: (() => {
        return []
      })
    },
  },
  model: {
    prop: "value",
    event: "change",
  },
  data () {
    return {
      svgConfig,
      Enum,
    }
  },
  mounted () {
  },
  methods: {
    getQtTreeItemStyle (item, index) {//设置选中的树节点样式
      let styleCode = ''
      if ([...this.treeIndex, index].join(',') === this.selectNodeIndex.join(',')) {
        styleCode += 'background-color:#ffe699;'
      }
      return styleCode
    },
    selectNodeChange (index, item) {//树结构中选中节点改变了
      this.$emit('selectNodeChange', index, item)
    },
    expandItem (item, index) {//展开并选中节点
      let copyValue = JSON.parse(JSON.stringify(this.value))
      copyValue.forEach(ite => {
        ite.isExpand=false;
      });
      copyValue[index].isExpand = !item.isExpand
      this.$emit('change', copyValue);
      this.selectNodeChange([...this.treeIndex, index], item)
    },
  },
}
</script>

<style lang="scss" scoped>
.qtTree {
  background: #fff;
  border: 1px solid #b5b5b5;
  .qtTreeItem {
    padding-bottom: 4px;
    position: relative;
    display: flex;
    .qtTreeItemContainer {
      display: grid;
      align-items: center;
      padding-left: 4px;
      grid-template-columns: auto 1fr auto;
      .treeExpandBtnContainer {
        width: 20px;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        user-select: none;
        .treeExpandBtn {
          width: 6px;
          height: 6px;
          border-left: 1px solid #303030;
          border-top: 1px solid #303030;
        }
      }
      .qtTreeItemText {
        font-size: 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        cursor: pointer;
        user-select: none;
        min-width: 100px;
      }
    }

    .qtTreeChildNode {
      // margin-left: 20px;
      position: absolute;
      left: 100%;
      bottom: 0;
    }
  }
}
</style>