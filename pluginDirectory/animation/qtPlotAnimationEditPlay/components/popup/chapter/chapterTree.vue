<template>
  <div class="chapterTree">
    <div class="chapterTreeItem"
         v-for="(item,index) in value"
         :key="index"
         :title="item.name">
      <!-- 树节点容器 -->
      <div class="chapterTreeItemContainer">
        <!-- 树节点复选框 -->
        <tsbhCheckbox class="chapterTreeItemCheckbox"
                      v-model="item.select"
                      @change="itemSelectChange($event,item,index)"/>
        <!-- 树节点文字 -->
        <span class="chapterTreeItemText">{{ item.name }}</span>
      </div>
      <!-- 如果有子节点则调用组件本身形成递归 -->
      <chapterTree class="chapterTreeChildNode"
                @childSelectChange="childSelectChange"
                :treeIndex="[...treeIndex,index]"
                v-if="item.children && item.children.length > 0 && [...treeIndex,index].length === 1"
                v-model="item.children" />
    </div>
  </div>
</template>

<script>
export default {
  name:"chapterTree",
  props: {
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
      allSelectedNodes:[],
    }
  },
  methods: {
    childSelectChange (index, flag) {//子节点选中状态改变
      let copyValue = JSON.parse(JSON.stringify(this.value))
      if (flag) {
        if (copyValue[index[index.length - 1]].children.filter(v => !v.select).length === 0) {
          copyValue[index[index.length - 1]].select = true
        }
      } else {
        copyValue[index[index.length - 1]].select = false
      }
      this.$emit('change', copyValue)
      this.$emit('childSelectChange', this.treeIndex, flag)
    },
    itemSelectChange (flag, item, index) {//复选框状态改变事件
      let copyValue = JSON.parse(JSON.stringify(this.value))
      if (copyValue[index].children && copyValue[index].children.length > 0) {
        copyValue[index].children = this.childNodeAllSelect(copyValue[index].children, flag)
      }
      this.$emit('change', copyValue)
      this.$emit('childSelectChange', this.treeIndex, flag)
    },
    childNodeAllSelect (list, flag) {//子节点全部选中
      return list.map(item => {
        item.select = flag
        if (item.children && item.children.length > 0) {
          item.children = this.childNodeAllSelect(item.children, flag)
        }
        return item
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.chapterTree {
    .chapterTreeItem {
        .chapterTreeItemContainer {
            display: flex;
            align-items: center;
            padding-left: 4px;
            margin-bottom: 8px;
            .chapterTreeItemText {
                font-size: 15px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                cursor: pointer;
                user-select: none;
            }
            .chapterTreeItemCheckbox {
                margin-right: 4px;
            }
        }
            .chapterTreeChildNode {
                margin-left: 20px;
            }
    }
}
</style>