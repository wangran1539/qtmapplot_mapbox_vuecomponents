<template>
  <div class="tsbhPerformanceParameter">
    <!-- 列表操作区开始 -->
    <div class="tsbhControlContainer">
      <div class="tsbhControlButton"
           @click="getAttribute">
        <span class="tsbhButtonImg"
              v-html="svgConfig.getAttribute"></span>
        获取属性
      </div>
      <div class="tsbhControlButton tsbhControlButtonClose"
           @click="eliminate">
        <span class="tsbhButtonImg"
              v-html="svgConfig.eliminate"></span>
        清除
      </div>
    </div>
    <!-- 列表操作区结束 -->
    <!-- 属性列表开始 -->
    <div class="tsbhWeaponAttributeListBox">
      <div class="tsbhWeaponAttributeList">
        <div v-if="!defaultList">
          <div v-for="(item, index) in weaponPerformanceList"
               :key="index">
            <div v-for="(ite,ind) in item.attr"
                 class="tsbhWeaponAttributeASet"
                 :key="ind">
              <div v-for="(text,value) in ite"
                   class="tsbhWeaponAttributeARow"
                   :key="value">
                <div v-if="value == 0 &&  typeof(text) == 'string'"
                     class="tsbhWeaponAttributeListTitle">{{text}}</div>
                <div v-else
                     class="tsbhWeaponAttributeListRow">
                  <div v-for="(tex,val) in text"
                       class="tsbhWeaponAttributeListCol"
                       :class="{secendCol: val == 1  && text[2]}"
                       :key="val">{{tex}}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="defaultList">
          <div class="tsbhWeaponAttributeListRow"
               v-for="(item, index) in tableLength"
               :key="index">
            <div class="tsbhWeaponAttributeListCol">&nbsp;</div>
            <div class="tsbhWeaponAttributeListCol">&nbsp;</div>
            <div class="tsbhWeaponAttributeListCol">&nbsp;</div>
          </div>
        </div>

      </div>
    </div>
    <!-- 属性列表结束 -->
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
  name: 'tsbhPerformanceParameter',
  components: {
  },
  props: ['weaponPerformanceList'],
  data () {
    return {
      svgConfig,
      defaultList: false,
    }
  },
  watch: {
  },
  created () {
    this.eliminate()
  },
  methods: {
    // 清空列表
    eliminate () {
      this.$emit('eliminateAttribute');
      this.tableLength = []
      this.defaultList = true
      // 默认空展示列表
      for (var i = 0; i < 70; i++) {
        this.tableLength.push({})
      }
    },
    // 获取属性事件
    getAttribute () {
      this.$emit('performanceParameterEventListener', { type: "getAttribute" });
    }
  },
  watch: {
    // 监听属性列表返回值
    weaponPerformanceList (val) {
      this.defaultList = false
      this.weaponPerformanceList = val
    }
  }
}
</script>

<style lang="scss" scoped>
.tsbhPerformanceParameter {
  padding: 6px 10px 0 10px;
  display: flex;
  flex-direction: column;
  overflow-y: hidden;
  flex: 1;
  .tsbhControlContainer {
    display: flex;
    justify-content: space-between;
    .tsbhControlButton {
      width: 100px;
      height: 24px;
      border: 1px solid #607992;
      font-size: 15px;
      line-height: 24px;
      cursor: pointer;
      user-select: none;
      display: flex;
      justify-content: center;
      align-items: center;
      .tsbhButtonImg {
        width: 18px;
        height: 18px;
        margin-right: 6px;
      }
    }
    .tsbhControlButtonClose {
      width: 66px;
    }
  }
  .tsbhWeaponAttributeListBox {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    margin-top: 5px;
    border-top: 1px solid #a2a2a2;
    border-bottom: 1px solid #a2a2a2;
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
    .tsbhWeaponAttributeList {
      border-top: 1px solid #a2a2a2;
      font-size: 15px;
      .tsbhWeaponAttributeASet {
        .tsbhWeaponAttributeARow:last-child {
          .tsbhWeaponAttributeListRow:last-child {
            .tsbhWeaponAttributeListCol {
              border-bottom: none;
            }
          }
        }
      }
      .tsbhWeaponAttributeListTitle {
        background-color: #81a8c9;
        text-align: center;
        color: #fff;
        border: 1px solid #678199;
      }
      .tsbhWeaponAttributeListRow {
        display: flex;
        border-left: 1px solid #a2a2a2;

        .tsbhWeaponAttributeListCol:first-child {
          width: 175px;
          justify-content: center;
        }
        .tsbhWeaponAttributeListCol {
          border-right: 1px solid #a2a2a2;
          border-bottom: 1px solid #a2a2a2;
          line-height: 25px;
          padding: 0 1px;
          display: flex;
          align-items: center;
        }
        .secendCol {
          &:nth-child(2) {
            justify-content: right;
          }
        }
        .tsbhWeaponAttributeListCol:nth-child(n + 2) {
          flex: 1;
        }
      }
    }
  }
}
</style>