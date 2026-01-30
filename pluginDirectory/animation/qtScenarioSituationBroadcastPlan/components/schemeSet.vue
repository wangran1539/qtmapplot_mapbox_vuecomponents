<template>
<qtDialogWrapper class="schemeSet" dialogTitle="场景设置">
    <div class="schemeContainer">
      <div class="formItem">
        <label class="formItemLabel">方案名称</label>
         <qtSelect
          v-model="scheme.scenarioId"
          :selectList="schemeList"
          :disabled="schemeEnabled"
        />
      </div>
      <div class="formItem">
        <label class="formItemLabel">切换控制</label>
         <qtSelect
          v-model="scheme.switchControll"
          :selectList="switchControlList"
        />
      </div>

      <div class="formItem">
        <label class="formItemLabel">切换显隐</label>
        <qtSelect
          v-model="scheme.switchReveal"
          :selectList="switchRevealList"
        />
      </div>
      <div class="formItem">
        <label class="formItemLabel">切换模式</label>
         <qtSelect
          v-model="scheme.switchMode"
          :selectList="Enum.switchMoldeList"
        />
      </div>
      <div class="formItem">
        <label class="formItemLabel">切换时长</label>
        <tsbhTimeInput v-model="scheme.switchTime"
                       :pattern="`{h}:{i}:{s}`" />
      </div>
     
    </div>
     <div class="schemeSetFooter">
        <div class="schemeSetBtn"
             @click="addScheme">确定</div>
        <div class="schemeSetBtn"
             @click="close()">取消</div>
      </div>
 </qtDialogWrapper>
</template>

<script>
import svgConfig from '@p/svgConfig'
import { getSchemeList, addEditScenarioToPlan} from "@p/js/qtSituationBroadcast"
import Enum from "@p/js/qtSimuationBroadcastEnum"
export default {
  props: ['planId', 'http', 'baseUrl'],
  components: {
  },
  data () {
    return {
      Enum,
      svgConfig,
      scheme: {
        scenarioId: null,
        switchMode: 0,
        switchTime: new Date(57600000),
        switchControll: 2,
        switchReveal: 1,
        planId: this.planId
      },
      schemeList: [],
      switchRevealList: [
        {
          label: "显示上一态势图 ",
          value: 1
        },
        {
          label: "隐藏上一态势图",
          value: 0
        },
      ],
      switchControlList: [
        {
          label: "上一项结束后开始 ",
          value: 2
        },
        {
          label: "手动开始 ",
          value: 0
        }
      ],
      schemeEnabled:false
    }
  },
  mounted () {},
  methods: {
     showAddScheme(){
       this.getSchemeList();
       this.schemeEnabled=false
       this.scheme={
        scenarioId: null,
        switchMode: 0,
        switchTime: new Date(57600000),
        switchControll: 2,
        switchReveal: 1,
        planId: this.planId
      }
    },
    showEditScheme(scheme){
      this.schemeEnabled=true
      this.getSchemeList();
      this.initScheme(scheme);
    },
    close () {
      this.$parent.dialogVisible="none";
    },
    getSchemeList () {
      getSchemeList(this.http, this.baseUrl).then(res => {
        if (res.data.code === 200 && res.data.result) {
          this.schemeList = res.data.result.map(item=>{
            item.label=item.name;
            item.value=item.id;
            return item
          })
        }
      }).catch(res => {
        console.error(res)
      })
    },
    initScheme (val) {
      if (val  && val.id) {
        let sche = val
        this.scheme = {}
        this.scheme.id = sche.id;
        this.scheme.planId = sche.planId;
        this.scheme.scenarioId = sche.scenarioId;
        this.scheme.switchControll = sche.switchControll;
        this.scheme.switchReveal = sche.switchReveal;
        this.scheme.switchMode = sche.switchMode;
        this.scheme.switchTime = new Date(57600000 + sche.switchTime);
      }
    },
    addScheme () {
      if(!this.scheme.planId){
        this.$message.warning("请选择我的联播计划!")
        return
      }
      if(!this.scheme.scenarioId){
        this.$message.warning("请选择方案!")
        return
      }
      let copyScheme = JSON.parse(JSON.stringify(this.scheme))
      if (copyScheme.switchTime) copyScheme.switchTime = this.scheme.switchTime.getTime() - 57600000;
       addEditScenarioToPlan(this.http, this.baseUrl, copyScheme).then(res => {
        if (res.data.code === 200) {
          this.$message.success("添加态势行动方案成功！");
          this.$parent.dialogVisible = 'none';
          this.$parent.getPlanTreeList();
        } else {
          console.error(res)
        }
      }).catch(res => {
        console, error(res)
      })
    }
  },
  watch: {
    planId (val) {
      if (val) this.scheme.planId = val
    }
  }
}
</script>

<style lang="scss" scoped>
.schemeSet {
  width: 400px;
  .schemeContainer {
    padding: 20px 20px 0 20px;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    .formItem {
      display: grid;
      grid-template-columns: auto 1fr;
      grid-gap: 10px;
      height: 30px;
      label {
        width: 66px;
      }
    }
  } 
   .schemeSetFooter {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    margin: 20px 0;
    .schemeSetBtn {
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