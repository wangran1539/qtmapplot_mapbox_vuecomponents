<template>
  <div class="tsbhWeaponryListPopup">
    <div class="tsbhWeaponryListPopupTitle">主要武器装备列表</div>
    <div class="tsbhWeaponryListPopupContainer">
      <div class="tsbhSearchBox">
        <tsbhTextInput v-model="armsName"
                       class="tsbhSearchInput" />
        <div class="tsbhControlSearchButton"
             @click="searchArmsList()">
          <span class="tsbhButtonImg"
                v-html="svgConfig.getAttribute"></span>
          搜索
        </div>
      </div>
      <div class="tsbhArmsList">
        <div class='tsbhArmsListItem'
             v-for="(item,index) in treeData"
             :key="index">
          <div class="tsbhArmsListItemTitle"
               @click="checkItem(item)">
            {{item.name}}
          </div>
          <tsbhTree v-model="item[childKey]"
                    class="tsbhTree"
                    v-if="item.isExpand"
                    :childKey="childKey"
                    :treeConfig="treeConfig" />
        </div>
      </div>
      <div class="tsbhControlBox">
        <div class="tsbhControlSubmitButton"
             @click="submitArms">确定</div>
        <div class="tsbhControlSubmitButton"
             @click="closeArmsList">取消</div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'tsbhWeaponryListPopup',
  props: ["CountryTypeData", 'armsListData', "childKey", "treeConfig"],
  components: {
    svgConfig
  },
  data () {
    return {
      armsName: "",
      svgConfig,
      selectData: [],
      selectNodeIndex: [],
      treeIndex: [],
      treeData: this.armsListData
    }
  },
  created () {
    this.defaultSelect(this.treeData, 'country')
    this.defaultSelect(this.treeData, 'type')
  },
  methods: {
    // 默认展开国家或类型数据
    defaultSelect (data, type) {
      data.forEach(ele => {
        // 如果数据中存在传入国家或类型
        if (ele.name == this.CountryTypeData[type]) {
          // 展开节点
          ele.isExpand = true
          this.changeParentExpand(this.armsListData, ele)
        } else {
          if (ele[this.childKey] && ele[this.childKey].length > 0) {
            this.defaultSelect(ele[this.childKey], type)
          }
        }
      })
    },
    // 展开子级
    changeParentExpand (list, code) {
      for (const i in list) {
        if (list[i].id == code.id) {
          // 展开节点
          list[i].isExpand = true
          return [list[i].id]
        }
        // 存在子级，继续递归
        if (list[i][this.childKey]) {
          const node = this.changeParentExpand(list[i][this.childKey], code)
          if (node !== undefined) {
            list[i].isExpand = true
            return node.concat(list[i].id)
          }
        }
      }
    },
    // 一级目录分类点击事件
    checkItem (item) {
      item.isExpand = !item.isExpand
    },
    // 确认事件
    submitArms () {
      this.selectData = []
      this.getSelectItem(this.treeData)
      this.$emit('ArmsListEventListener', { type: "submitArms", val: this.selectData })
    },
    // 关闭事件
    closeArmsList () {
      this.$emit('ArmsListEventListener', { type: "closeArmsList" })
    },
    // 选中数据
    getSelectItem (treeData) {
      treeData.map(v => {
        if (v.select) {
          this.selectData.push(v)
        }
        // 存在子级，继续递归遍历
        if (v[this.childKey] && v[this.childKey].length > 0) {
          this.getSelectItem(v[this.childKey])
        }
      })
    },
    // 武器装备列表搜索事件
    searchArmsList () {
      this.$emit('searchList', this.armsName)
    }
  },
  watch: {
    // 树结构数据监听
    armsListData: {
      deep: true,
      handler (val) {
        this.treeData = val;
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhWeaponryListPopup {
  width: 266px;
  overflow: hidden;
  display: flex;
  height: 100%;
  flex-direction: column;
  background: #f3f3f3;
  border: solid 1px #0d5da4;
  .tsbhWeaponryListPopupTitle {
    height: 34px;
    background: #0d5da4;
    color: #fff;
    font-weight: bold;
    font-size: 20px;
    padding-left: 6px;
    display: flex;
    align-items: center;
  }
  .tsbhWeaponryListPopupContainer {
    padding: 0px 8px 0 3px;
    flex: 1;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    .tsbhSearchBox {
      display: flex;
      justify-content: space-between;
      margin: 10px 0;
      .tsbhSearchInput {
        flex: 1;
      }
      .tsbhControlSearchButton {
        width: 66px;
        height: 24px;
        border: 1px solid #607992;
        font-size: 15px;
        line-height: 24px;
        cursor: pointer;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-left: 4px;
        .tsbhButtonImg {
          font-size: 15px;
          width: 18px;
          height: 18px;
          margin-right: 6px;
        }
      }
    }
    .tsbhArmsList {
      flex: 1;
      overflow-y: auto;
      scrollbar-color: #c4c4c4 #dadada;
      scrollbar-width: thin;
      -ms-overflow-style: none;
      &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
      }
      &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
      }
      .tsbhArmsListItem {
        width: 100%;
        .tsbhArmsListItemTitle {
          margin-bottom: 1px;
          cursor: pointer;
          user-select: none;
          height: 26px;
          line-height: 26px;
          background: #81a7cb;
          color: #fff;
          padding-left: 8px;
          text-align: left;
        }
        .tsbhTree {
          padding-left: 5px;
        }
      }
    }
    .tsbhControlBox {
      margin: 9px 0;
      display: flex;
      justify-content: center;
      .tsbhControlSubmitButton {
        text-align: center;
        width: 90px;
        height: 22px;
        line-height: 22px;
        font-size: 15px;
        border: solid 1px #8f8f8f;
        background: #e6e6e6;
        border-radius: 4px;
        cursor: pointer;
        user-select: none;
        &:first-child {
          margin-right: 10px;
        }
      }
    }
  }
}
</style>