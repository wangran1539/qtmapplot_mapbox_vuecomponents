<template>
  <div class="qtAbilityTree">
    <div class="qtAbilityTreeItem"
         v-for="(item,index) in value"
         :key="index"
         :title="item.name">
      <!-- 树节点容器 -->
      <div class="qtAbilityTreeItemContainer"
           :style="getQtTreeItemStyle(item,index)">
        <!-- 树节点箭头 -->
        <div class="qtAbilityTreeItemAllow"
             v-if="item[childKey] && item[childKey].length > 0"
             @click="item[childKey] && item[childKey].length > 0 ? expandItem(item,index) : null ">
          <tsbhButtonAllow :rotateDeg="item.isExpand ? 0 : -90" />
        </div>
        <!-- 树节点复选框 -->
        <qtCheckBox class="qtAbilityTreeItemCheckbox"
                    v-model="item.select"
                    @change="itemSelectChange($event,item,index)"
                    v-if="treeConfig[treeIndex.length] && treeConfig[treeIndex.length].checkbox" />

        <!-- 树节点文字 -->
        <span class="qtAbilityTreeItemText"
              @click="expandItem(item,index)">
          {{ item.name }}
        </span>

        <!-- 操作按钮容器 -->
        <div class="treeItemHandleList"
             v-if="treeConfig[treeIndex.length] && treeConfig[treeIndex.length].input">
          <qtNumberInput class="treeItemHandleItem"
                         ref="treeItemHandleItem"
                         v-model="item.value"
                         :btnVisible="false"
                         @inputChange="inputChange($event,item,index)"
                         @change="inputBlurChange($event,item,index)"
                         unit="km"
                         :step="1" />
          <span class="unit"
                v-if="item.unit">{{item.unit}}</span>
        </div>
      </div>
      <!-- 如果有子节点则调用组件本身形成递归 -->
      <qtAbilityTree class="qtAbilityTreeChildNode"
                     @childSelectChange="childSelectChange"
                     @selectNodeChange="selectNodeChange"
                     @inputChange="inputChange"
                     @inputBlurChange="inputBlurChange"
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
  name: 'qtAbilityTree',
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
    this.inputGetFocus()
  },
  methods: {
    inputGetFocus () {//map 上input 点击获取焦点
      var _this = this
      this.$nextTick(() => {
        if (_this.$refs.treeItemHandleItem) {
          if (Array.isArray(_this.$refs.treeItemHandleItem)) {
            _this.$refs.treeItemHandleItem.forEach(item => {
              item.$refs.nmberInputIndex.onclick = function (e) {
                item.$refs.nmberInputIndex.focus()
                e.preventDefault();
                e.stopPropagation()
              }
            });
          } else {
            _this.$refs.treeItemHandleItem.$refs.nmberInputIndex.onclick = function (e) {
              _this.$refs.treeItemHandleItem.$refs.nmberInputIndex.focus()
              e.preventDefault();
              e.stopPropagation()
            }
          }

        }
      })
    },
    getQtTreeItemStyle (item, index) {//设置选中的树节点样式
      let styleCode = ''
      if ([...this.treeIndex, index].join(',') === this.selectNodeIndex.join(',')) {
        styleCode += 'background-color:#ffe699;'
      }
      return styleCode
    },
    inputChange (val, item, index) {
      item.value = val;
      // let copyValue = JSON.parse(JSON.stringify(this.value))
      // copyValue[index].value=val;
      // this.$emit('change', copyValue)
      // this.$emit("inputChange", val, item, index)
    },
    inputBlurChange (val, item, index) {
      this.$emit("inputBlurChange", val, item, index)
    },
    selectNodeChange (val, item) {//树结构中选中节点改变了
      this.$emit('selectNodeChange', val, item)
    },
    childSelectChange (index, item, flag) {//子节点选中状态改变
      let copyValue = JSON.parse(JSON.stringify(this.value))
      if (flag) {
        if (copyValue[index[index.length - 1]][this.childKey].filter(v => !v.select).length === 0) {
          copyValue[index[index.length - 1]].select = true
        }
      } else {
        copyValue[index[index.length - 1]].select = false
      }
      this.$emit('change', copyValue)
      this.$emit('childSelectChange', this.treeIndex, item, flag)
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
      this.$emit('childSelectChange', this.treeIndex, item, flag)
    },
    childNodeAllSelect (list, flag) {//子节点全部选中
      return list.map(item => {
        item.select = flag
        if (item[this.childKey] && item[this.childKey].length > 0) {
          item[this.childKey] = this.childNodeAllSelect(item[this.childKey], flag)
        }
        return item
      })
    },

  }
}
</script>

<style lang="scss" scoped>
.qtAbilityTree {
  .qtAbilityTreeItem {
    .qtAbilityTreeItemContainer {
      display: flex;
      align-items: center;
      padding-left: 4px;
      margin-top: 4px;
      &:hover {
        background: #ffe699;
      }
      .qtAbilityTreeItemText {
        font-size: 15px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        cursor: pointer;
        user-select: none;
      }
      .qtAbilityTreeItemAllow {
        cursor: pointer;
        user-select: none;
        width: 10px;
        height: 10px;
        min-width: 10px;
        min-height: 10px;
        margin-right: 4px;
      }
      .qtAbilityTreeItemCheckbox {
        margin-right: 4px;
      }
      .treeItemHandleList {
        display: flex;
        width: 70px;
        margin-left: 10px;
        .treeItemHandleItem {
        }
        .unit {
          margin-left: 4px;
        }
      }
    }
    .qtAbilityTreeChildNode {
      margin-left: 16px;
    }
  }
}
</style>