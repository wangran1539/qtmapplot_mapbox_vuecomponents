<template>
  <div class="actionSelect">
    <div
        class="actionSelectContainer"
        @mouseleave="actionSelectLeave"
    >
      <div class="commonActionSelectList">
        <div
            class="actionSelectItem"
            v-for="(item, index) in commonActionList"
            :key="index"
            @click="checkCommonAction(item)"
        >
          <span v-html="svgConfig[actionIconConfig[item]]" class="actionSelectItemIcon" />
          <div
            class="actionSelectItemName"
            :class="{ actionSelectItemNameDisable: isActionSelectItemNameDisable(item) }"
          >
            {{ actionShortName[item] }}
          </div>
        </div>
      </div>
      <div class="actionSelectOpen" @mouseenter="actionSelectEnter"></div>
      <div class="actionSelectList" :class="{actionSelectListForm:form === 'qtBarWrapper'}" v-show="actionListVisible">
        <div
            class="actionGroupContainer"
            v-for="(group, index) in actionListGroupConfig"
            :key="index"
        >
          <span class="actionGroupName">{{ index }}</span>
          <div
            class="actionSelectItem"
            v-for="(act, ind) in group"
            @click="checkAction(act)"
            :key="ind"
          >
            <span v-html="svgConfig[actionIconConfig[act]]" class="actionSelectItemIcon" />
            <div
              class="actionSelectItemName"
              :class="{ actionSelectItemNameDisable: isActionSelectItemNameDisable(act) }"
            >
              {{ actionShortName[act] }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import { actionIconConfig, actionShortName, actionListGroupConfig } from '../js/config/enum'

export default {
    props: ['A','E','form'],
    data() {
        return {
            svgConfig,
            actionIconConfig,
            animateAllow:[],
            actionShortName,
            actionListGroupConfig,
            actionListVisible: false,
            hoverTimeOut: null,
            hoverTime: 1000,
            commonActionList:[],
            selectReplayNode:null
        };
    },
    mounted() {
        this.getCommonActionList();
        this.A.MU.selectAddHandle((...param)=>{
            const nowSelectPlot = param[1].objectArray[0]
            this.animateAllow = this.A.getAnimationAllow(nowSelectPlot)
        })
        this.A.on('commonActionListChange', (commonActionList) => {
            this.commonActionList = commonActionList
        })
        this.A.on('selectReplayNodeChange',e=>{
            this.selectReplayNode = e
        })
    },
  methods: {
    //获取常用动画列表
    getCommonActionList() {
        this.A.getCommonActionList()
    },
    checkCommonAction(item) {
        this.actionSelectHandle(item)
    },
    checkAction(item) {
        this.actionSelectHandle(item)
    },
    actionSelectHandle(item){
        if(!this.A.getScenesId()){
            this.$message.warning("请打开场景!")
            return
        }
        if(!this.A.chapterId){
            this.$message.warning("请选择章节!")
            return
        }
        const selectPlot = this.A.MU.getSelectPlot()
        if (selectPlot) {
            if(!this.animateAllow.includes(item)){
                this.$message.warning("该动画暂不支持此标号!");
                return;
            }
        }else if(this.selectReplayNode){
            if(!this.replayValid(item)){
                this.$message.warning("数据专题不支持此动画!");
                return;
            }
        }else {
            this.$message.warning("请选择标号!");
            return;
        }
        this.E.emit('showPopup',{ item, type:'action' })
    },
    replayValid(item){
        return ["show","hide"].includes(item)
    },
    isActionSelectItemNameDisable(item){
        if(this.selectReplayNode){
            return !this.replayValid(item)
        } else{
            return !this.animateAllow.includes(item)
        }
    },
    actionSelectEnter() {
        clearTimeout(this.hoverTimeOut);
        this.actionListVisible = true;
    },
    actionSelectLeave() {
        clearTimeout(this.hoverTimeOut);
        this.hoverTimeOut = setTimeout(() => {
            this.actionListVisible = false;
        }, this.hoverTime);
    },
  },
};
</script>

<style lang="scss" scoped>
.actionSelect {
    border: 1px solid #909090;
    .actionSelectContainer {
        height: 70px;
        display: flex;
        background: #fff;
        position: relative;
        .actionSelectItem {
        width: 30px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        justify-self: center;
        cursor: pointer;
        user-select: none;
        .actionSelectItemIcon {
            width: 30px;
            height: 30px;
        }
        .actionSelectItemName {
            font-size: 12px;
        }
        .actionSelectItemNameDisable {
            color: #ccc;
        }
        }
        .commonActionSelectList {
            flex: 1;
            display: grid;
            grid-gap: 10px;
            grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
            padding: 0 10px;
        }
        .actionSelectList {
            position: absolute;
            left: 100%;
            border: 1px solid #909090;
            padding: 10px;
            background: #fff;
            top: -1px;
            z-index: 20;
            .actionGroupContainer {
                display: flex;
                grid-gap: 10px;
                align-items: center;
                border-bottom: 1px solid #ccc;
                padding: 4px 0;
                .actionGroupName {
                width: 32px;
                align-self: flex-start;
                }
            }
            .actionGroupContainer:last-child {
                border-bottom: none;
                padding-bottom: 0px;
            }
        }
        .actionSelectListForm{
            left:15%;
            top: 80px;
        }

        .actionSelectOpen {
            width: 15px;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            background: #ececec;
            cursor: pointer;
            user-select: none;
            &::after {
                content: "";
                width: 7px;
                height: 7px;
                border-top: 1px solid #0b0b0b;
                border-right: 1px solid #0b0b0b;
                transform: rotate(45deg);
                margin-left: -4px;
                cursor: pointer;
                user-select: none;
            }
        }
    }
}
</style>