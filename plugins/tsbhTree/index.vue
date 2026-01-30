<template>
  <div class="tsbhTree">
    <div class="tsbhTreeItem"
         v-for="(item,index) in value"
         :key="index"
         :title="item.name">
      <!-- 树节点容器 -->
      <div class="tsbhTreeItemContainer"
           @contextmenu.prevent="itemContextmenu($event,item,[...treeIndex,index])"
           :style="getTsbhTreeItemStyle(item,index)">
        <!-- 树节点箭头 -->
        <div class="tsbhTreeItemAllow"
             @click="item[childKey] && item[childKey].length > 0 ? expandItem(item,index) : null ">
          <tsbhButtonAllow :rotateDeg="item.isExpand ? 0 : -90"
                           v-if="item[childKey] && item[childKey].length > 0" />
        </div>
        <!-- 树节点复选框 -->
        <tsbhCheckbox class="tsbhTreeItemCheckbox"
                      v-model="item.select"
                      @change="itemSelectChange($event,item,index)"
                      v-if="treeConfig[treeIndex.length] && treeConfig[treeIndex.length].checkbox" />
        <!-- 国旗容器 -->
        <div v-html="item.NationalFlag"
             v-if="treeConfig[treeIndex.length] && treeConfig[treeIndex.length].NationalFlag"
             class="treeItemNationalFlag"></div>
        <!-- 操作按钮容器 -->
        <div class="treeItemHandleList"
             v-if="item.handleList && item.handleList.length>0">
          <!-- 操作按钮item -->
          <div v-for="(handleItem,handleIndex) in item.handleList"
               :key="handleIndex"
               class="treeItemHandleItem"
               @click="treeItemHandleItemClick(handleItem,index,item)"
               v-html="handleItem.svg">
          </div>
        </div>
        <!-- 树节点文字 -->
        <span class="tsbhTreeItemText"
              :style="getItemStyle(item.stateList)"
              @click="expandItem(item,index)">
          <!-- {{ [...treeIndex,index] }} -->
          {{ item.name }}
        </span>
      </div>
      <!-- 如果有子节点则调用组件本身形成递归 -->
      <tsbhTree class="tsbhTreeChildNode"
                @childSelectChange="childSelectChange"
                @selectNodeChange="selectNodeChange"
                @handleItemClick="handleItemClick"
                @itemContextmenu="itemContextmenu"
                :disabledColor="disabledColor"
                :treeIndex="[...treeIndex,index]"
                :treeConfig="treeConfig"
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
  name: 'tsbhTree',
  props: {
    baseLayerStyle: {
      type: String,
      default: (() => {
        return ''
      })
    },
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
    treeConfig: {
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
  methods: {
    itemContextmenu (e, item, index) {//树节点右键事件
      this.$emit('itemContextmenu', e, item, index)
    },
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
    treeItemHandleItemClick (item, index, treeItem) {//树节点操作按钮item点击事件
      if (item.key) {//有值进入点击事件，无值展开此节点
        this.handleItemClick([...this.treeIndex, index], item.key, treeItem)
      } else {
        this.expandItem(item, index)
      }
    },
    getTsbhTreeItemStyle (item, index) {//设置选中的树节点样式
      let styleCode = ''
      if ([...this.treeIndex, index].join(',') === this.selectNodeIndex.join(',')) {
        styleCode += 'background-color:#ffe699;'
      }
      if (this.baseLayerStyle === 'topDashLine' && index !== 0) {
        /**
         * 35%设置虚线点x轴上的长度
         * top配置上边框位置的虚线
         * 第一个参数设置虚线点的间距；第二个参数设置虚线点y轴上的长度
         */
        styleCode += `
          background-image: linear-gradient(to left, #0d5da4 70%, rgba(255,255,255,0) 0%);
          background-position: top;
          background-size: 10px 1px;
          background-repeat: repeat-x;
        `
      }
      return styleCode
    },
    handleItemClick (index, val, treeItem) {
      this.$emit('handleItemClick', index, val, treeItem)
    },
    selectNodeChange (val, item) {//树结构中选中节点改变了
      this.$emit('selectNodeChange', val, item)
    },
    childSelectChange (index, flag) {//子节点选中状态改变
      let copyValue = JSON.parse(JSON.stringify(this.value))
      if (flag) {
        if (copyValue[index[index.length - 1]][this.childKey].filter(v => !v.select).length === 0) {
          copyValue[index[index.length - 1]].select = true
        }
      } else {
        copyValue[index[index.length - 1]].select = false
      }
      this.$emit('change', copyValue)
      this.$emit('childSelectChange', this.treeIndex, flag)
    },
    expandItem (item, index) {//展开并选中节点
      let copyValue = JSON.parse(JSON.stringify(this.value))
      copyValue[index].isExpand = !item.isExpand
      this.$emit('change', copyValue)
      this.selectNodeChange([...this.treeIndex, index], item)
    },
    itemSelectChange (flag, item, index) {//复选框状态改变事件
      let copyValue = JSON.parse(JSON.stringify(this.value))
      if (copyValue[index][this.childKey] && copyValue[index][this.childKey].length > 0) {
        copyValue[index][this.childKey] = this.childNodeAllSelect(copyValue[index][this.childKey], flag)
      }
      this.$emit('change', copyValue)
      this.$emit('childSelectChange', this.treeIndex, flag)
    },
    childNodeAllSelect (list, flag) {//子节点全部选中
      return list.map(item => {
        item.select = flag
        if (item[this.childKey] && item[this.childKey].length > 0) {
          item[this.childKey] = this.childNodeAllSelect(item[this.childKey], flag)
        }
        return item
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhTree {
  .tsbhTreeItem {
    .tsbhTreeItemContainer {
      display: flex;
      align-items: center;
      padding-left: 4px;
      .treeItemNationalFlag {
        width: 24px;
        height: 16px;
        min-width: 24px;
        min-height: 16px;
        margin-right: 4px;
      }
      .tsbhTreeItemText {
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