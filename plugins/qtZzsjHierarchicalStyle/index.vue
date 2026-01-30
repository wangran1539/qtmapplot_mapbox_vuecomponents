<template>
  <div class="qtZzsjHierarchicalStyle">
    <div class="head" v-if="!headShow">
      <label>层级分类</label>
      <qtSelect
        v-model="defaultZoom"
        :selectList="options"
        @change="selectChange"
        class="qtSelect"
      >
      </qtSelect>
    </div>
    <div class="tsbhMatchingLabelEditPopupDirection" v-if="!xsszShow">
      <span class="tsbhMatchingLabelEditPopupDirectionTitle"> 显示设置： </span>
      <tsbhRadio
        label="一级"
        v-model="defaultLevel"
        :radioKey="'1'"
        class="tsbhMatchingLabelEditPopupDirectionRadio"
      />
      <tsbhRadio
        label="二级"
        v-model="defaultLevel"
        :radioKey="'2'"
        class="tsbhMatchingLabelEditPopupDirectionRadio"
      />
      <tsbhRadio
        label="三级"
        v-model="defaultLevel"
        :radioKey="'3'"
        class="tsbhMatchingLabelEditPopupDirectionRadio"
      />
      <tsbhRadio
        label="四级"
        v-model="defaultLevel"
        :radioKey="'4'"
        class="tsbhMatchingLabelEditPopupDirectionRadio"
      />
    </div>
    <div class="tsbhGradientEditSliderRow">
      <div
        class="changeNum_box"
        v-for="(item, index) in styleDataOpt[defaultLevel]"
        :key="index"
      >
        <tsbhCheckbox
          v-if="item.check"
          v-model="item.checkVal"
          @change="changePlotStyle(item.code, item.checkVal)"
          class="checkItem"
        />
        {{ item.label }}
        <qtNumberInput
          v-if="item.type === 'numberInput'"
          class="transparentItemSliderPosition"
          :disabled="
            styleData[0].label === '图标' && item.label !== '图标'
              ? !styleData[0].checkVal
              : false
          "
          v-model="item.valueNum"
          @change="changePlotStyle(item.code1, item.valueNum)"
        />
        <qtSelect
          v-if="item.type === 'select'"
          v-model="item.valueNum"
          :selectList="item.data"
          :disabled="
            styleData[0].label === '图标' ? !styleData[0].check : false
          "
          @change="selectChange"
          class="transparentItemSliderPosition"
        >
        </qtSelect>
      </div>
    </div>
  </div>
</template>

<script>
import { getLevelList } from "../http/qtMapLevelManage";
export default {
  name: "qtZzsjHierarchicalStyle",
  props: ["http", "baseUrl","styleData",'xsszShow','headShow',"oldStyleDataObj","changeDefaultZoom","changeDefaultLevel"],
  data() {
    return {
      defaultZoom: "5705b1eff238e79707b8e340301b363d",
      defaultLevel: "1",
      isZoom: 1,
      valueNum: 1,
      options: [],
      styleDataOpt: {},
      copyPlotData: {},
      styleDataObj: {},
    };
  },
  created() {
    this.getLevelList()
  },
  watch:{
    changeDefaultZoom(val){
      this.defaultZoom = val
      // this.styleDataOpt = {
      //   '1': this.styleDataObj[val]["1"],
      //   '2': this.styleDataObj[val]["2"],
      //   '3': this.styleDataObj[val]["3"],
      //   '4': this.styleDataObj[val]["4"],
      // }
      // this.defaultZoom = val
    },
    changeDefaultLevel(val){
      this.defaultLevel = val
    },
    defaultZoom(val){
      this.styleDataOpt = {
        '1': this.styleDataObj[val]["1"],
        '2': this.styleDataObj[val]["2"],
        '3': this.styleDataObj[val]["3"],
        '4': this.styleDataObj[val]["4"],
      }
    },
    oldStyleDataObj(val){
      if(Object.keys(val).length > 0 && val[this.defaultZoom] ){
        this.styleDataObj = val,
        this.styleDataOpt = {
          '1': this.styleDataObj[this.defaultZoom]["1"],
          '2': this.styleDataObj[this.defaultZoom]["2"],
          '3': this.styleDataObj[this.defaultZoom]["3"],
          '4': this.styleDataObj[this.defaultZoom]["4"],
        }
      }else{
        this.styleDataOpt = {
          '1': JSON.parse(JSON.stringify(this.styleData)),
          '2': JSON.parse(JSON.stringify(this.styleData)),
          '3': JSON.parse(JSON.stringify(this.styleData)),
          '4': JSON.parse(JSON.stringify(this.styleData)),
        }
      } 
    }
  },
  methods: {
    getLevelList() {
      getLevelList(this.http, this.baseUrl).then((res) => {
        if (res.data && res.data.code == "200" && res.data.result) {
          res.data.result.forEach((item,index) => {
            if(index === 0){
              this.defaultZoom = item.id
            }
            this.options.push({
              value: item.id,
              label: item.name,
              startValue: item.startValue,
              endValue: item.endValue
            })
            if (this.styleData) {
              this.styleDataObj[item.id] = {
                id: item.id,
                name: item.name,
                startValue: item.startValue,
                endValue: item.endValue,
                "1": JSON.parse(JSON.stringify(this.styleData)),
                "2": JSON.parse(JSON.stringify(this.styleData)),
                "3": JSON.parse(JSON.stringify(this.styleData)),
                "4": JSON.parse(JSON.stringify(this.styleData)),
              };
            }
          })
          if(Object.keys(this.oldStyleDataObj).length > 0){
            this.styleDataObj = {...this.oldStyleDataObj}
            // this.styleDataObj = JSON.parse(JSON.stringify(this.oldStyleDataObj))
            this.styleDataOpt = {
              '1': this.styleDataObj[this.defaultZoom]["1"],
              '2': this.styleDataObj[this.defaultZoom]["2"],
              '3': this.styleDataObj[this.defaultZoom]["3"],
              '4': this.styleDataObj[this.defaultZoom]["4"],
            }
          }else{
            this.styleDataOpt = {
              '1': JSON.parse(JSON.stringify(this.styleData)),
              '2': JSON.parse(JSON.stringify(this.styleData)),
              '3': JSON.parse(JSON.stringify(this.styleData)),
              '4': JSON.parse(JSON.stringify(this.styleData)),
            }
          }
        }
      });
    },
    selectChange(val) {
    },
    isZoomChangeEvent() {},
    positionChange() {},
    changePlotStyle(code, val) {
      if (code === "line-opacity") {
        val = val ? 1 : 0;
      }
      if(this.styleDataObj[this.defaultZoom][this.defaultLevel].length > 0){
        this.styleDataObj[this.defaultZoom][this.defaultLevel].forEach(item => {
          if(item.code1 === code){
            item.valueNum = val
          }
          if(item.checkVal === false){
            item.valueNum = 0
          }
        })
      }
      this.$emit('styleDataObj',this.styleDataObj)
      // for (const key in mapSDK._objectMap) {
      //   // if(this.copyPlotData[key]?.attributes?.index === defaultLevel){
      //   let options = mapSDK._objectMap[key]._options.styles;
      //   options.forEach((item) => {
      //     if (item.options[code] || item.options[code] !== undefined) {
      //       item.options[code] = val;
      //     }
      //   });
      //   mapSDK._objectMap[key].update(
      //     mapSDK._objectMap[key]._options
      //   );
      //   // }
      // }
    },
  },
};
</script>

<style lang="scss" scoped>
.qtZzsjHierarchicalStyle {
  width: 100%;
  .head {
    margin: 10px 0;
    width: 100%;
    display: flex;
    flex-direction: row;
    label {
      display: flex;
      align-items: center;
      margin-right: 15px;
    }
  }
  .qtSelect {
    height: 30px;
    flex: 1;
  }
  .tsbhMatchingLabelEditPopupDirection {
    width: 100%;
    display: flex;
    margin-bottom: 16px;
    .tsbhMatchingLabelEditPopupDirectionTitle {
      font-size: 18px;
    }
    .tsbhMatchingLabelEditPopupDirectionRadio {
      margin-left: 8px;
    }
  }
  .tsbhGradientEditSliderRow {
    margin-bottom: 12px;
    display: flex;
    width: 100%;
    flex-wrap: wrap;
    .changeNum_box {
      display: flex;
      flex-direction: row;
      width: 50%;
      align-items: center;
      margin-bottom: 10px;
      .checkItem {
        margin-right: 5px;
      }
    }
    &:last-child {
      margin-bottom: 0;
    }
    .transparentItemSliderPosition {
      width: 84px;
      height: 30px;
      // margin-right: 20px;
      margin-left: 5px;
    }
  }
}
</style>