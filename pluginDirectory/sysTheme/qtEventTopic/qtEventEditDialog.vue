<template>
  <div class="qtEventEditDialogWrapper">
    <qtDialogWrapper
      class="qtEventEditDialogDefault"
      v-if="dialogKey === 'eventEdit'"
      dialogTitle="编辑事件"
      :isShowClose="true"
      @close="close"
    >
      <div class="qtEventEditDialogConfig">
        <div class="title">事件基本设置</div>

        <div class="qtEventEditDialogItem">
          <label class="qtEventEditDialogItemlabel">标题</label>
          <qtTextInput
            class="qtEventEditDialogItemInput"
            v-model="eventData.title"
            placeholder="请输入事件标题，最多12个字"
          />
        </div>

        <div class="qtEventEditDialogItem">
          <label class="qtEventEditDialogItemlabel">事件详情</label>
          <tsbhTextArea
            v-model="eventData.text"
            class="qtEventEditDialogItemTextarea"
          />
        </div>

        <div class="qtEventEditDialogItem">
          <label class="qtEventEditDialogItemlabel">经纬度</label>
          <div class="qtEventEditDialogItemDiv" :title="formatLocationList(locationList)">
            {{formatLocationList(locationList)}}
          </div>
          <div class="localBtn" @click="changePosition()">
            <div
              class="btnImg"
              v-html="svgConfig.addPosition"
            ></div>
          </div>
        </div>

        <div class="qtEventEditDialogRow">
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">国别</label>
            <qtSelect
              class="qtEventEditDialogItemSelect"
              :selectList="countryOptions"
              v-model="eventData.country"
              :disabled="eventData.pilot"
            />
          </div>
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">导调事件</label>
            <qtSelect
              class="qtEventEditDialogItemSelect"
              :selectList="guidingOptions"
              v-model="eventData.pilot"
            />
          </div>
        </div>

        <div class="qtEventEditDialogRow">
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">目标国别</label>
            <qtSelect
              class="qtEventEditDialogItemSelect"
              :selectList="countryOptions"
              v-model="eventData.target_country"
            />
          </div>
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">级别</label>
            <qtSelect
              class="qtEventEditDialogItemSelect"
              v-model="eventData.rank"
              :selectList="rankList"
              :defaultProps="{ label: 'name', value: 'id' }"
            />
          </div>
        </div>

        <div class="qtEventEditDialogRow">
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">类型</label>
            <qtSelect
              class="qtEventEditDialogItemSelect"
              v-model="eventData.class"
              :selectList="treeClass"
              :defaultProps="{ label: 'name', value: 'id' }"
              @change="getSubclass"
            />
          </div>
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">子类型</label>
            <qtSelect
              class="qtEventEditDialogItemSelect"
              v-model="eventData.subclass"
              :selectList="subClassList"
              :defaultProps="{ label: 'name', value: 'id' }"
            />
          </div>
        </div>

        <div class="qtEventEditDialogRow">
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">开始时间</label>
            <el-date-picker
              class="qtEventEditDialogItemInput"
              v-model="eventData.date"
              format="yyyy-MM-dd HH:mm:ss"
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetime"
              size="small"
            />
          </div>
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">结束时间</label>
            <el-date-picker
              class="qtEventEditDialogItemInput"
              v-model="eventData.date_end"
              format="yyyy-MM-dd HH:mm:ss"
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetime"
              size="small"
              prefix-icon=""
            />
          </div>
        </div>

        <div class="title">事件动画类型</div>

        <div class="qtEventEditDialogRow">
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">动画类型</label>
            <qtSelect
              class="qtEventEditDialogItemSelect"
              v-model="eventData.animation_type"
              :selectList="animationOptions"
            />
          </div>
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">持续时间</label>
            <qtTimeInput
              class="qtEventEditDialogItemInput"
              v-model="eventData.lapsed_time"
              :disabled="eventData.animation_type === 'null'"
            />
          </div>
        </div>

        <div class="qtEventEditDialogRow">
          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">动画颜色</label>
            <qtColorEdit
              class="qtEventEditDialogItemInput"
              v-model="eventData.animation_color"
              :colorPicker="true"
              :http="ET.R"
              :baseUrl="ET.UC"
              :disabled="eventData.animation_type === 'null'"
            />
          </div>

          <div class="qtEventEditDialogItem">
            <label class="qtEventEditDialogItemlabel">棋子标号</label>
            <qtPlotSelect
              class="qtEventEditDialogItemInput"
              type="plotType"
              v-model="eventData.animation_plot_id"
              :http="ET.R"
              :baseUrl="ET.UC"
              :disabled="eventData.animation_type === 'null'"
            />
          </div>
        </div>

        <div class="qtEventEditDialogItem">
          <label class="qtEventEditDialogItemlabel">动画定位点</label>
          <div class="qtEventEditDialogItemDiv" :title="formatLocationList(eventData.location_point_list)">
            {{formatLocationList(eventData.location_point_list)}}
          </div>
          <div
            class="localBtn"
            @click="pickAnimationPosition()"
            :style="
              eventData.animation_type === 'null' ? `cursor: not-allowed;` : ''
            "
          >
            <div
              class="btnImg"
              v-html="svgConfig.addPosition"
            ></div>
          </div>
        </div>

        <div class="qtEventEditDialogBtnContainer">
          <div class="qtEventEditDialogBtn" @click="addCustomEvent">确定</div>
          <div class="qtEventEditDialogBtn" @click="close">取消</div>
        </div>
      </div>
    </qtDialogWrapper>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import pluginsManager from "@p/js/manager";
export default {
  props: ["ET"],
  data() {
    return {
      svgConfig,
      dialogKey: "",
      eventData: {},
      locationList: [], 
      countryOptions: [],
      //分类管理
      treeClass: [],
      subClassList: [],
      guidingOptions: [
        { value: true, label: "是", key: 0 },
        { value: false, label: "否", key: 1 },
      ],
      rankList: [
        { name: "一级", id: "1" },
        { name: "二级", id: "2" },
        { name: "三级", id: "3" },
        { name: "四级", id: "4" },
        { name: "五级", id: "5" },
      ],
      animationOptions: [
        { value: "null", label: "无" },
        { value: "move", label: "机动" },
        { value: "attack", label: "打击" },
        { value: "grow", label: "经济支援" },
        { value: "action", label: "电子干扰" },
      ],
    };
  },
  created() {
    this.CM = pluginsManager.addClass({
      CLASS: "countryManagement",
    });
    this.initEventData();
    this.ET.on("dialogKeyChange", (e) => {
      this.dialogKey = e;
    });
    this.ET.on("eventTopicClassTreeDataChange", (e) => {
      this.treeClass = e;
      // this.getSubclass()
    });
    this.ET.on("eventItemChange",val=>{
      if (val) {
        //编辑
        this.showEditEvent(val);
      } else {
        // 新增
        this.initEventData();
      }
    })
    this.CM.on("userNationListChange", (e) => {
      //拿到常用的国家列表
      const oftenUseCountryList = JSON.parse(JSON.stringify(e[0].children));
      this.countryOptions = oftenUseCountryList.map((v) => {
        return { value: v.name, label: v.name, key: v.id };
      });
    });
    this.CM.getUserNationList();
  },
  methods: {
    close() {
      this.dialogKey = "";
    },
    initEventData() {
      this.eventData = {
        // id: null,
        date: null, //日期时间
        country: "中国", //国家名称（没有则不会显示国旗标志）
        target_country: "", //目标国家名称（没有则不会显示国旗标志）
        location_latitude: "", //纬度
        location_longitude: "", //经度
        title: "", //标题
        class: "", //事件分类
        subclass: "", //事件子分类
        rank: "", //事件等级
        text: "", //事件详情
        animation_type: "null", //null 无动画 move 机动 motion 打击 grow 经济支援 action 电子干扰
        lapsed_time: 4000, //动画持续时间 如果有动画则必须有
        location_point_list: [], //定位点 机动可有多个点 其余三个动画仅有一个终点即可 如果有动画则必须有
        animation_color: "", //动画颜色
        animation_plot_id: "", //棋子标号
        date_end: null, //结束时间
        is_end: 1, //动画结束 1|2
        pilot: false, //导调事件 true false
        custom: true
        // ext_info: {}, //扩展信息
      };
      this.locationList = [];
    },
    showEditEvent(item) {
      this.eventData = {
        ...this.eventData,
        ...item,
      };
      this.locationList=[
        {longitude:this.eventData.location_longitude,latitude:this.eventData.location_latitude}
      ]
      if(item.location_list && Array.isArray(item.location_list) && item.location_list.length > 0){
        this.locationList = item.location_list
      }
    },
    async addCustomEvent() {
      if (!this.eventData.title) return this.$message.error("请输入标题");
      if (!this.eventData.country) return this.$message.error("请选择国家");
      if (!this.eventData.text) return this.$message.error("请输入事件详情");
      if (!this.eventData.date) return this.$message.error("请输入开始时间");
      if (!this.eventData.class) return this.$message.error("请选择类型");

      if(this.locationList.length === 0) {
        return this.$message.error("请输入经纬度")
      }else if(this.locationList.length === 1){
        this.eventData.location_longitude = this.locationList[0].longitude
        this.eventData.location_latitude = this.locationList[0].latitude
      } else if(this.locationList.length > 1){
        this.eventData.location_list = this.locationList
      }

      // const data = this.ET.U.filterObjectNull(this.eventData)
      await this.ET.updateCustomEvent(this.eventData);
      this.$message.success("修改成功!");
      this.close();
    },
    getSubclass() {
      this.subclass=""
      if(!this.treeClass) return
      const class1 = this.treeClass?.find(
        (v) => v.name === this.eventData.class
      );
      this.subClassList = class1?.children ? class1?.children : [];
    },
    changePosition() {
      this.positionType = "event";
      this.locationList = []
      map.off("click", this.handleClick);
      map.on("click", this.handleClick);
      map.on("contextmenu",this.handleRightClick)
    },
    handleClick(e) {
      const marker = new mapboxgl.Marker().setLngLat(e.lngLat).addTo(map);
      const lng = Number(e.lngLat.lng.toFixed(6));
      const lat = Number(e.lngLat.lat.toFixed(6));
      if (this.positionType === "event") {
        // this.coor = [lng, lat].toString();
        // this.eventData.location_longitude = lng;
        // this.eventData.location_latitude = lat;
        this.locationList.push({
          longitude:lng,
          latitude:lat
        })
      } else if (this.positionType === "animation") {
        this.eventData.location_point_list = [
          { country: "", longitude: lng, latitude: lat },
        ];
        map.off("click", this.handleClick);
      }

      setTimeout(() => {
        marker.remove();
        map.off("click", this.handleClick);
      }, 5000);
    },
    handleRightClick(){
      map.off("click", this.handleClick);
    },
    pickAnimationPosition() {
      if (this.eventData.animation_type === "null") return;
      this.positionType = "animation";
      if (this.eventData.animation_type === "move") {
        // 画线
        this.ET.IU.drawLine().then((res) => {
          // this.A.drawModelLineAddToMap(res.geometry.coordinates)
          // this.A.IU.setDefaultInteraction(true)
          this.eventData.location_point_list = res.geometry.coordinates.map(
            (v) => {
              return {
                country: "",
                longitude: Number(v[0].toFixed(6)),
                latitude: Number(v[1].toFixed(6)),
              };
            }
          );
        });
        // window._PlotDraw.points.push(center)
      } else {
        // 画点
        map.off("click", this.handleClick);
        map.off("contextmenu",this.handleRightClick)
        map.on("click", this.handleClick);
      }
    },
    formatLocationList(list){
      const points = list.map((v) => [
        v.longitude,
        v.latitude,
      ]);
      return points.flat().toString();
    }
  },
};
</script>

<style lang="scss" scoped>
.qtEventEditDialogWrapper {
  .qtEventEditDialogDefault {
    position: absolute;
    left: 500px;
    top: 140px;

    .qtEventEditDialogConfig {
      width: 440px;
      padding: 20px;
      box-sizing: border-box;
      .title {
        font-weight: 700;
        margin: 10px 0;
      }

      .qtEventEditDialogItem {
        margin: 6px 0;
        display: flex;
        align-items: center;
        .qtEventEditDialogItemlabel {
          width: 80px;
          text-align: right;
          margin-right: 5px;
        }
        .qtEventEditDialogItemInput {
          height: 34px;
          flex: 1;
        }

        .qtEventEditDialogItemTextarea {
          height: 60px;
          flex: 1;
        }

        .qtEventEditDialogItemSelect {
          height: 30px;
          flex: 1;
        }

        .qtEventEditDialogItemDiv{
          height: 34px;
          line-height: 34px;
          flex: 1;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          border: 1px solid #8e8e8e;
          border-radius: 5px;
          background-color: #fff;
          cursor: not-allowed;
        }

        :deep(.el-input__inner){
          height: 100%;
          border: 0.0625rem solid #8e8e8e;
          border-radius: 0.375rem;
        }
      }

      .qtEventEditDialogRow {
        display: flex;
        > .qtEventEditDialogItem {
          width: 50%;
        }
      }

      .localBtn {
        padding: 0px 10px;
        box-sizing: border-box;
        cursor: pointer;
        -webkit-user-select: none;
        -moz-user-select: none;
        user-select: none;
        .btnImg {
          width: 20px;
          height: 20px;
        }
      }

      .qtEventEditDialogBtnContainer {
        margin-top: 5px;
        display: flex;
        justify-content: space-evenly;
        .qtEventEditDialogBtn {
          height: 30px;
          border: 1px solid #4d4d4d;
          background: #e6e6e6;
          border-radius: 6px;
          line-height: 24px;
          cursor: pointer;
          user-select: none;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 0 20px;
          width: 80px;
        }
      }
    }
  }
}
</style>