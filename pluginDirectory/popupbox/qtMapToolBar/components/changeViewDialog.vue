<template>
  <qtDialogWrapper  class="qtScenarioManageDialog"
                    dialogTitle="新建视图"
                    :isShowClose="true"
                    :isChangeView="isChangeView"
                    @close="closeScenarioManageDialog">
    <!-- 新建视图弹框 -->
    <div class="qtScenarioManageDialogContent">
      <div class="qtScenarioManageDialogItem">
        <label class="qtScenarioManageDialogItemlabel">名称</label>
        <qtTextInput class="qtScenarioManageDialogItemInput"
                     v-model="addScenarioData.name"
                     :placeholder="`请输入名称`" />
      </div>
      <div class="qtScenarioManageDialogItem">
        <label class="qtScenarioManageDialogItemlabel">分类</label>
        <qtSelectInput class="qtScenarioManageDialogItemInput"
                       v-model="addScenarioData.type"
                       :selectList="addScenarioClassifyList"
                       :placeholder="`请输入或选择分类`" />
      </div>
      <div class="qtScenarioManageDialogBtnContainer">
        <div class="qtScenarioManageDialogBtn"
             @click="addScenarioSave()">
          确定
        </div>
      </div>
    </div>
  </qtDialogWrapper>
</template>

<script>
export default {
  props: ["http", "baseUrl", 'TB','isChangeView','MV'],
  data () {
    return {
      dialogFlag: "none",
      // 新建视图所需数据
      addScenarioData: {
        name: '',
        type: '单屏视图',
        geoLocation: '',
      },
      addScenarioClassifyList: [],
    };
  },
  created () {
    this.getScenarioClassifyList()
  
  },
  methods: {
    // 新增场景-获取分类列表
    getScenarioClassifyList () {
      this.TB.H.viewGetViewTypes().then((res) => {
        // this.addScenarioClassifyList = res.data.result;
        if (res.data.code === 200) {
          let list = []
          for (let i in res.data.result) {
            list.push({
              label: res.data.result[i],
              value: i,
            });
          }
          this.addScenarioClassifyList = list.map((item) => {
            // (item.label = item.name), (item.value = item.id);
            (item.name = item.label), (item.id = item.value)
            return item;
          });
        }

      })
    },
    // 新增场景-保存
    addScenarioSave (item) {
      if(item){
        this.addScenarioData=item
      }
        let mapData = {};
        if (mapSDK._extension.solar && mapSDK._extension.solar.engine && mapSDK._extension.solar.engine._isEnterEarth === false) {
            // 宇宙视角
            mapData = mapSDK._extension.solar.engine.currentPosition;
            mapData["earth"] = false;
        } else {
            mapData = {
            center: [
                mapSDK._coreMap._mapboxMap.getCenter().lng,
                mapSDK._coreMap._mapboxMap.getCenter().lat,
            ],
            pitch: mapSDK._coreMap._mapboxMap.getPitch(),
            zoom: mapSDK._coreMap._mapboxMap.getZoom(),
            bearing: mapSDK._coreMap._mapboxMap.getBearing(),
            earth: true
            };
        }
        if(this.addScenarioData.type === '单屏视图'){
            this.addScenarioData.type = "0"
        }else{
            this.addScenarioData.type = this.addScenarioData.type.value
            if (this.addScenarioData.type !== '1' && this.addScenarioData.type !== '0') {
                this.addScenarioData.type = '2'
            }
        }
        this.addScenarioData.geoLocation = JSON.stringify(mapData)
        this.TB.H.viewSaveOrUpdate(this.addScenarioData).then((res) => {
            if (res.data.code === 200) {
                this.$message.success("创建成功");
                this.closeScenarioManageDialog();
                this.getViewData()
                this.MV.viewListForChild()
            }
        });
    },
    closeScenarioManageDialog () {
        this.$emit('closechangeViewDialog')
    },
    getViewData(){
        this.$emit('getViewData')
    }

  },
};
</script>

<style lang="scss" scoped>
.qtScenarioManageDialog {
  width: 320px;

  .qtScenarioManageDialogContent {
    padding: 20px;
    .qtScenarioManageDialogItem {
      display: flex;
      height: 30px;
      align-items: center;
      margin-bottom: 10px;
      .qtScenarioManageDialogItemlabel {
        width: 40px;
        text-align: right;
        padding-right: 10px;
      }
      .qtScenarioManageDialogItemInput {
        height: 100%;
        flex: 1;
      }
    }
    .qtScenarioManageDialogBtnContainer {
      display: flex;
      justify-content: center;
      grid-gap: 30px;
      margin-top: 14px;
      .qtScenarioManageDialogBtn {
        text-align: center;
        padding: 6px 70px;
        cursor: pointer;
        background: #e6e6e6;
        user-select: none;
        border: 1px solid grey;
        border-radius: 8px;
      }
    }
  }
}
</style>