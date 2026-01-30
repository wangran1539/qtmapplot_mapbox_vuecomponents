<template>
  <qtDialogWrapper class="sectionSet" dialogTitle="章节设置">
    <div class="sectionContainer">
       <div class="formItem">
        <label class="formItemLabel">切换控制</label>
        <qtSelect
          class="formItemInput"
          v-model="sectionData.switchControl"
          :selectList="switchControlList"
        />
      </div>
      <div class="formItem">
        <label class="formItemLabel">切换模式</label>
        <qtSelect
          class="formItemInput"
          v-model="sectionData.switchMode"
          :selectList="Enum.switchMoldeList"
        />
      </div>
      <div class="formItem">
        <label class="formItemLabel">切换时长</label>
        <tsbhTimeInput class="formItemInput" v-model="sectionData.switchTime" :pattern="`{h}:{i}:{s}`" />
      </div>
       <div class="formItem">
        <label class="formItemLabel">天文时间</label>
        <qtCheckBox 
                v-model="sectionData.isAstronomy"
                @change="isAstronomyChange">
        </qtCheckBox>
      </div>
      <div class="formItem">
        <label class="formItemLabel">起始时间</label>
        <tsbhTimeInput class="formItemInput" v-model="sectionData.astronomyStartTime" :pattern="`{y}-{m}-{d} {h}:{i}`" pickerType="dateTimePicker" :disabled="!sectionData.isAstronomy"/>
      </div>
      <div class="formItem">
        <label class="formItemLabel">结束时间</label>
        <tsbhTimeInput class="formItemInput" v-model="sectionData.astronomyEndTime" :pattern="`{y}-{m}-{d} {h}:{i}`" pickerType="dateTimePicker" :disabled="!sectionData.isAstronomy"/>
      </div>
      <div class="formItem">
        <label class="formItemLabel">时间控制</label>
        <qtSelect
          class="formItemInput"
          v-model="sectionData.timeControl"
          :selectList="timeControlList"
          :disabled="!sectionData.isAstronomy"
        />
      </div>
      <div class="formItem">
        <label class="formItemLabel">倍数控制</label>
        <qtNumberInput class="formItemInput"
                            :disabled="!sectionData.isAstronomy"
                            :step="1"
                            :maxNum='Infinity'
                            :minNum='0'
                            v-model="sectionData.speed" />
      </div>
     
      <div class="formItem">
        <label class="formItemLabel">演播时长</label>
        <tsbhTimeInput class="formItemInput" v-model="sectionData.astronomyLapsedTime" :pattern="`{h}:{i}:{s}`" :disabled="!sectionData.isAstronomy"/>
      </div>
    </div>
      <div class="sectionFooter">
        <div class="sectionBtn" @click="submit">确定</div>
        <div class="sectionBtn" @click="close()">取消</div>
      </div>
  </qtDialogWrapper>
</template>
<script>
import svgConfig from "@p/svgConfig";
import { getViewList,addEditSection} from "@p/js/qtSituationBroadcast";
import Enum from "@p/js/qtSimuationBroadcastEnum";
export default {
  props: ["chooseScenarioId", "http", "baseUrl"],
  data() {
    return {
      Enum,
      svgConfig,
      switchControlList:[
        {
          label: "手动开始",
          value: 0,
        },
        {
          label: "上一项结束后开始",
          value: 2,
        },
      ],
      timeControlList:[
        {
          label: "倍数控制",
          value: 0,
        },
        {
          label: "演播时长控制",
          value: 1,
        },
      ],
      sectionTypeList:[
        {
          label:"沿用上一视图",
          value:"沿用上一视图"
        },
        {
          label:"从当前视图创建场景视图",
          value:"从当前视图创建场景视图"
        },
        {
          label:"从当前场景视图中选择",
          value:"从当前场景视图中选择"
        },
         {
          label:"从系统视图中选择",
          value:"从系统视图中选择"
        }
      ],
      sectionType:"从系统视图中选择",
      sectionData: {
        // switchControl:2,
        // switchMode: 0,
        // switchTime: new Date(57600000),
        // isAstronomy:false,
        // astronomyStartTime:new Date(new Date(new Date().setDate(new Date().getDate()-1)).setHours(0,0,0)),
        // astronomyEndTime:new Date(new Date().setHours(24,0,0)),
        // timeControl:0,//0倍数控制 1时长控制
        // speed:1,
        // astronomyLapsedTime:new Date(57600000),
        // infoId: this.chooseScenarioId,
      },
      // viewList: [],
    };
  },
  created() {
  },
  methods: {
    //天文时间
    isAstronomyChange(){

    },
    showAddSection(){
      //  this.getViewList();
       this.sectionData={
        infoId: this.chooseScenarioId,
        scenarioId:this.chooseScenarioId,
        switchControl:2,//切换控制
        switchMode: 0,//切换模式
        switchTime: new Date(57600000),//切换时长
        isAstronomy:false,//是否天文
        astronomyStartTime:new Date(new Date(new Date().setDate(new Date().getDate()-1)).setHours(0,0,0)),//起始时间
        astronomyEndTime:new Date(new Date().setHours(24,0,0)),//结束时间
        timeControl:0,//时间控制0倍数控制 1时长控制
        speed:1,//倍数步长
        astronomyLapsedTime:new Date(57600000),//演播时长
      }
    },
    showEditSection(sectionData){
      //  this.getViewList();
       let item=sectionData.props;
       item.switchTime=new Date(57600000 + Number(item.switchTime))
       item.astronomyLapsedTime=new Date((57600000 + Number(item.astronomyLapsedTime))/60)
       this.sectionData=item;
    },
    //获取视图列表
    // getViewList() {
    //   this.viewList = [];
    //   getViewList(this.http, this.baseUrl)
    //     .then((res) => {
    //       if (res.data && res.data.code===200 && res.data.result) {
    //         let result = res.data.result;
    //         result.forEach(item => {
    //           item.label = item.name;
    //           item.value = item.id;
    //           this.viewList.push(item);
    //         });
    //       }
    //     })
    //     .catch((res) => {
    //       console.error("获取视图列表失败");
    //     });
    // },
    submit() {
      let copySection = JSON.parse(JSON.stringify(this.sectionData));
      if (this.sectionData.switchTime)
        copySection.switchTime = this.sectionData.switchTime.getTime() - 57600000;
        copySection.astronomyLapsedTime = this.sectionData.astronomyLapsedTime.getTime()*60 - 57600000;
        addEditSection(this.http, this.baseUrl, copySection).then(res => {
        if (res.data.success) {
          this.$message.success("添加或修改章节成功!")
          this.$parent.dialogVisible = 'none';
          this.$parent.refreshSectionList();
        } else {
          console.error(res)
        }
        }).catch(res => {
        console.error(res)
        })
    },
    close() {
       this.$parent.dialogVisible = 'none';
    },
  },
};
</script>

<style lang="scss" scoped>
.sectionSet {
  width: 360px;
  .sectionContainer {
    padding: 20px 20px 0 20px;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    ::v-deep .formItem {
      display: grid;
      grid-template-columns: auto 1fr;
      grid-gap: 10px;
      height: 30px;
      align-items: center;
      label {
        width: 66px;
      }
      .formItemInput{
        height: 100%;
      }
      .timeContent {
        border-radius: 6px;
      }
    }
  }
  .sectionFooter {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    margin: 20px 0;
    .sectionBtn {
      text-align: center;
      padding: 6px 36px;
      cursor: pointer;
      background: #e6e6e6;
      user-select: none;
      border: 1px solid grey;
      border-radius: 8px;
    }
  }
}
</style>