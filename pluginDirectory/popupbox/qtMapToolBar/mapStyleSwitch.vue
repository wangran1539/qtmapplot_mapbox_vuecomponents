<template>
  <div class="mapStyleSwitchWrapper">
    <lrLineTitle :baseUrl="baseUrl" class="mapStyleSwitchTitle"
      >地图样式</lrLineTitle
    >
    <div class="mapStyleSwitchMapStyleList">
      <div
        class="mapStyleSwitchMapStyleItem"
        :title="item.name"
        v-for="(item, index) in copyMapStyleOption"
        :key="index"
        @click="btnClick(item, index)"
      >
        <img
          class="mapStyleSwitchMapStyleItemIcon"
          :class="{
            mapStyleSwitchMapStyleItemIconActive:
              isActive === item.id ,
          }"
          :src="baseUrl.mapImgUrl + item.picPath"
        />
        <div class="mapStyleSwitchMapStyleItemTitle">
          {{ item.name }}
        </div>
      </div>
    </div>
    <div class="mapStyleSwitchTail" v-html="svgConfig.mapMeasureRight"></div>
    <lrLineTitle class="mapStyleSwitchTitle" :baseUrl="baseUrl">光照</lrLineTitle>
    <div  class="mapStyleSwitchMapStyleList">
        <div
            class="mapStyleSwitchMapStyleItem"
            :title="item.name"
            v-for="(item, index) in lightList"
            :key="index"
            @click="lightClick(item, index)"
        >
            <div class="mapStyleSwitchMapStyleItemIcons" :class="{ mapStyleSwitchMapStyleItemIconActive: isLightActive === item.id}">
                <div  v-html="item.icon"></div>
            </div>
            <div class="mapStyleSwitchMapStyleItemTitle">{{ item.name }}</div>
        </div>
    </div>
    <div class="timeProgress">
        <div class="timeProgressLeft">
            <tsbhSlider
                class="progress"
                :maxNum="24"
                :minNum="0"
                v-model="lightTime"
                @change="lightTimeChange"
                @sliderChange="sliderChange"
            />
            <div class="num">
                <div>0</div>
                <div style="margin-left:18px">6</div>
                <div style="margin-left:14px">12</div>
                <div style="margin-left:10px">18</div>
                <div>24</div>
            </div>
        </div>
        <div class="timeProgressRight" @click="getNowTime">
            当前
        </div>
    </div>
    <lrLineTitle class="mapStyleSwitchTitle" :baseUrl="baseUrl"
      >晨昏线</lrLineTitle
    >
    <div
      class="mapStyleSwitchMapStyleList"
      id="mapStyleSwitchMapStyleListCenter"
    >
      <div
        class="mapStyleSwitchMapStyleItem"
        @click="dayNightSwitch"
        title="晨昏线"
      >
        <div
          :class="{
            mapStyleSwitchMapStyleItemIcon: true,
            mapStyleSwitchMapStyleItemIconActive: isShowDNLine,
          }"
          v-html="svgConfig[isShowDNLine ? 'chx_open' : 'chx_close']"
        ></div>
      </div>
    </div>

  </div>
</template>

<script>
import lrLineTitle from "./lrLineTitle.vue";
import svgConfig from "@p/svgConfig";
import pluginsManager from "@p/js/manager";

export default {
    props: ["baseUrl", "http",],
    components: { lrLineTitle },
    data() {
        return {
            svgConfig,
            isShowDNLine: false,
            copyMapStyleOption: [],
            getUserStyleData: {},
            isActive:null,
            isLightActive:null,
            lightList:[
                { id:0,name:"日出",icon:svgConfig.day,value:6},
                { id:1,name:"白天",icon:svgConfig.sunrise,value:12},
                { id:2,name:"黄昏",icon:svgConfig.eveningGlow,value:18},
                { id:3,name:"夜晚",icon:svgConfig.night,value:24},
            ],
            lightTime:0,
        };
    },
    created () {
        this.MA = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: 'mapAdmin'
        })
        this.MA.on('isActiveChange',e=>{ this.isActive = e })
        this.MA.on('getAllMapStyleList', e => { this.copyMapStyleOption = e })
        this.MA.JU.initCompleted().then(() => { 
            this.isShowDNLineInit()
        })
    },
    mounted(){
        // this.MA.getMapStyleList()
    },
    methods: {
        dayNightSwitch() {
            this.isShowDNLine = !this.isShowDNLine;
            this.MA.MU.switchDayNightTerminatorLayer({ flag:this.isShowDNLine })
            this.MA.JU.system_user_info_Update({day_night_line_flag:this.isShowDNLine ? 1 : 0})
        },
        btnClick(data, index) {
            this.MA.changeMapStyleClick(data,index)
            this.$emit("initMiniMap")
        },
        isShowDNLineInit(){
            this.MA.JU.systemUserInfo.day_night_line_flag  ?  this.isShowDNLine = true : this.isShowDNLine = false
            this.MA.MU.switchDayNightTerminatorLayer({ flag:this.isShowDNLine })
        },
        lightClick(item){
            this.isLightActive = item.id
            this.lightTime = item.value
        },
        lightTimeChange(){
            this.MA.MU.setLight(this.lightTime)
        },
        getNowTime(){
            const currentHour = new Date().getHours();
            this.lightTime = currentHour
            this.isLightActive = null
        },
        //时间轴滑块滑动或点击
        sliderChange(){
            this.isLightActive = null
        }
    },
};
</script>

<style lang="scss" scoped>
.mapStyleSwitchWrapper {
  padding: 20px 10px 16px 10px;
  box-shadow: 0 2px 2px rgb(0 0 0 / 22%);
  background: #f0f3f5;
  border-radius: 4px;
  width: 260px;
  .mapStyleSwitchTitle {
    margin-bottom: 12px;
    font-size: 18px;
  }
  .mapStyleSwitchMapStyleList {
    width: 100%;
    display: flex;
    flex-wrap: wrap;

    .mapStyleSwitchMapStyleItem {
      width: calc(100% / 4);
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 20px;
      .mapStyleSwitchMapStyleItemIcon {
        width: 50px;
        height: 50px;
        box-sizing: border-box;
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        margin-bottom: 4px;
        border-radius: 10px;
        border: 1px solid #f0f3f5;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
        .mapStyleSwitchMapStyleItemIcons {
        width: 50px;
        height: 50px;
        padding: 7px;
        box-sizing: border-box;
        cursor: pointer;
        user-select: none;
        margin-bottom: 4px;
        border-radius: 10px;
        border: 1px solid #afabab;
        background: #e5e8ea;
        text-align: center;
        line-height: 50px;
            ::v-deep svg{
                width: 80%;
                height: 80%;
            }
      }
      .mapStyleSwitchMapStyleItemIconActive {
        border: 1px solid #0057f9;
        background: #c3e4f7;
      }
      .mapStyleSwitchMapStyleItemTitle {
        cursor: pointer;
        user-select: none;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 50px;
      }
    }
  }
  #mapStyleSwitchMapStyleListCenter {
    justify-content: center;
    .mapStyleSwitchMapStyleItem {
      margin-bottom: 0;
      padding: 6px;
    }
    .mapStyleSwitchMapStyleItemIcon {
      border: 1px solid #afabab;
      padding: 7px;
      background: #e5e8ea;
    }
    .mapStyleSwitchMapStyleItemIconActive {
        border: 1px solid #0057f9;
        background: #c3e4f7;
    }
  }
  .mapStyleSwitchControlContainer {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 42px;
    box-sizing: border-box;
    .mapStyleSwitchControl {
      display: flex;
      margin-bottom: 24px;
      width: 100%;
      justify-content: space-between;
      .mapStyleSwitchControlItem {
        display: flex;
        flex-direction: column;
        justify-content: center;
        // align-items: center;
        .mapStyleSwitchControlItemTitle {
          margin-bottom: 4px;
          color: #4b5c74;
        }
        .mapStyleSwitchControlItemSwitchContainer {
          display: flex;
          align-items: center;
          .mapStyleSwitchControlItemSwitch {
            margin-right: 4px;
          }
        }
      }
    }
    .mapStyleSwitchControlPitch {
      width: 100%;
      display: flex;
      position: relative;
      padding-bottom: 20px;
      padding-right: 20px;
      box-sizing: border-box;
      .mapStyleSwitchControlPitchSlider {
        flex: 1;
        margin-left: 16px;
        ::v-deep .tsbhSliderSlide {
          background: #ffe2a6;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          box-sizing: border-box;
          border: 1px solid #4c73aa;
        }
        ::v-deep .tsbhSliderLine {
          background: #4c73aa;
        }
      }
      .mapStyleSwitchControlPitchLabelLeft {
        position: absolute;
        top: 20px;
        left: 44px;
      }
      .mapStyleSwitchControlPitchLabelRight {
        position: absolute;
        top: 20px;
        right: 0;
      }
    }
  }
  .mapStyleSwitchTail {
    position: absolute;
    right: -25px;
    top: 0px
  }
    .timeProgress{
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
        .timeProgressLeft{
            flex: 1;
            margin: 10px 20px 0  10px;
            .progress {
                ::v-deep .tsbhSliderSlide {
                    background: #ffe2a6;
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    box-sizing: border-box;
                    border: 1px solid #4c73aa;
                }
                ::v-deep .tsbhSliderLine {
                    background: #4c73aa;
                }
            }
            .num{
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 14px;
                width: 105%;
            }
        }
        .timeProgressRight{
            width: 50px;
            height: 50px;
            box-sizing: border-box;
            cursor: pointer;
            user-select: none;
            overflow: hidden;
            margin-bottom: 4px;
            border-radius: 10px;
            border: 1px solid #afabab;
            background: #e5e8ea;
            text-align: center;
            line-height: 50px;
            margin-right: 10px;
        }
        
    }
}
</style>
