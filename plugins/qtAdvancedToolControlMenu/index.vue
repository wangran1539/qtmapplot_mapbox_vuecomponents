<template>
  <div class="qtAdvancedToolControlMenu">
    <div class="qtAdvancedToolControlItem"
         v-for="(item,index) in _qtAdvancedToolControlList"
         :key="index"
         @click="qtPlotControlItemClick(item)">
      <div class="qtAdvancedToolControlItemName">
        {{item.name}}
      </div>
      <div class="qtAdvancedToolControlItemChildList"
           v-if="item.childList && item.childList.length">
        <div class="qtAdvancedToolControlChildListItem"
             v-for="(childItem,childIndex) in item.childList"
             :key="childIndex"
             @click.stop="qtPlotControlChildItemClick(item,childItem)">
          <div class="qtAdvancedToolControlChildListItemIcon"
               v-html="childItem.icon"></div>
          <div class="qtAdvancedToolControlChildListItemName">
            <span :title="childItem.name">{{ childItem.name}}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
  name: 'qtAdvancedToolControlMenu',
  props: ['qtAdvancedToolControlList'],
  data () {
    return {
      advancedToolControlMenuConfig: {
        "定位批量标绘": {
          name: '定位批量标绘', childList: [
            { icon: svgConfig.tsbhPosition, name: '定位' },
            { icon: svgConfig.tsbhBatch, name: '批量' },
          ]
        },
        "复杂区域绘制": {
          name: '复杂区域绘制', childList: [
            { icon: svgConfig.combine, name: '结合' },
            { icon: svgConfig.group, name: '组合' },
            { icon: svgConfig.split, name: '拆分' },
            { icon: svgConfig.intersect, name: '相交' },
            { icon: svgConfig.cutoff, name: '剪除' },
            { icon: svgConfig.butterZone, name: '缓冲区' },
            { icon: svgConfig.tsbhDistance, name: '能力范围' },
            { icon: svgConfig.tsbhMerge, name: '包络' },
            { icon: svgConfig.envelopeLine, name: '包络线' },
          ]
        },
        "行动节点标绘": {
          name: '行动节点标绘', childList: [
            { icon: svgConfig.actionPath, name: '行动路径' },
          ]
        },
      },
      _qtAdvancedToolControlList: [],
    }
  },
  created () {
    this._qtAdvancedToolControlList = this.qtAdvancedToolControlList.map((item) => {
      if (typeof (item) === "string") {
        if (this.advancedToolControlMenuConfig[item]) {
          return this.advancedToolControlMenuConfig[item]
        }
      } else if (item instanceof Array && item.length > 0) {
        let control = item.shift();
        if (this.advancedToolControlMenuConfig[control]) {
          if (item[0] instanceof Array) this.advancedToolControlMenuConfig[control].childList = this.advancedToolControlMenuConfig[control].childList.filter(i => item[0].includes(i.name));
          return this.advancedToolControlMenuConfig[control]
        }
      } else if (item instanceof Object) {
        let obj = {
          name: item.name || "无"
        }
        if (item.childList && item.childList.length > 0) {
          obj.childList = item.childList.map(child => {
            return { icon: child.icon || "", name: child.name || "" }
          });
        }
        return obj
      }
    })
  },
  methods: {
    qtPlotControlItemClick (val) {
      console.log('controlBtn_' + val.name, val);
      this.$emit('plotCommonEventListener', {
        type: 'controlBtn_' + val.name,
        val: val
      })
      switch (val.name) {
      }
    },
    qtPlotControlChildItemClick (item, child) {
      console.log(`controlBtn_${item.name}_${child.name}`, child),
        this.$emit('plotCommonEventListener', {
          type: `controlBtn_${item.name}_${child.name}`,
          val: child
        })
      switch (child.name) {
      }
    },
  },
}
</script>

<style lang="scss" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.qtAdvancedToolControlMenu {
  // border-bottom: 3px solid #ccc;
  padding: 0 8px;
  display: flex;
  flex-direction: column;

  .qtAdvancedToolControlItem {
    width: 100%;
    height: auto;
    display: flex;
    border-bottom: 1px dashed #ccc;
    padding: 8px 0;
    .qtAdvancedToolControlItemName {
      width: 140px;
      font-size: 15px;
      line-height: 46px;
    }
    .qtAdvancedToolControlItemChildList {
      display: flex;
      flex-wrap: wrap;
      flex: 1;
      .qtAdvancedToolControlChildListItem {
        cursor: pointer;
        user-select: none;
        margin-right: 10px;
        .qtAdvancedToolControlChildListItemIcon {
          width: 30px;
          height: 30px;
        }
        .qtAdvancedToolControlChildListItemName {
          width: 100%;
          text-align: center;
          font-size: 12px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          text-align: center;
        }
      }
    }

    .qtPlotControlChildList {
      width: 160px;
      left: -1px;
      position: absolute;
      background: #fff;
      z-index: 6;
      border: 1px solid #0d5da4;
      display: none;
      .qtPlotControlChildListItem {
        padding: 4px 0;
        .qtPlotControlChildListItemLine {
          border-bottom: 1px solid #ccc;
          margin-left: 4px;
          margin-right: 4px;
        }
        .qtPlotControlChildListItemName {
          display: flex;
          .qtPlotControlChildListItemIcon {
            width: 22px;
          }
          span {
            flex: 1;
            font-size: 10px;
            margin-top: 4px;
          }
        }
        .qtPlotControlChildListItemName:hover {
          background: #d9d9d9;
        }
      }
    }
  }
  .qtAdvancedToolControlItem:first-child {
    border-top: 1px dashed #ccc;
  }
}
</style>