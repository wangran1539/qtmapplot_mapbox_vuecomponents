<template>
    <div class="qtScenePropertyDialogWrapper">
        <!-- <qtPlotAttriubtePlotStyle/> -->
        <!-- UE显示卫星 -->
      <div id="ueContainer9" class="ue_container" v-if="isShowUE">
        <div id="ue_btngroup">
          <!-- 参数exeCode值为：1-启动展板，2-暂停展板，3-继续展板，4-喷火推进，5-停止推进-->
          <el-button @click="SendStartExpand">太阳帆板开启</el-button>
          <el-button @click="SendPauseExpand">太阳帆板暂停</el-button>
          <el-button @click="SendGoonExpand">太阳帆板继续</el-button>
          <el-button @click="SendStartFire">推进器火焰开启</el-button>
          <el-button @click="SendStopFire">推进器火焰停止</el-button>
        </div>
      </div>
    </div>
</template>
<script>

import qtPlotAttriubtePlotStyle from '@pd/popupbox/qtPlotAttriubte/plotStyle.vue'

export default {
    props:['baseUrl', 'http' ],
    components:{ qtPlotAttriubtePlotStyle },
    data(){
        return{
          isShowUE:true,
          isLoadUE:false,
          ueScene:undefined,
        }
    },
    mounted() {
      // this.ueScene.play()
      this.isShowUE = true
    },
    methods:{
      SendStartExpand() {
        if (!this.isLoadUE) {
          this.ueScene = new QTMap.QTUePixScene({pixUrl: "ws://192.168.3.102:8066", ueContainerId: "ueContainer9"});
          this.isLoadUE = true
          this.ueScene.play()
        }
        this.ueScene.sendMsg({'exeCode': 1});
      },
      SendPauseExpand() {
        if (!this.isLoadUE) {
          this.ueScene = new QTMap.QTUePixScene({pixUrl: "ws://192.168.3.102:8066", ueContainerId: "ueContainer9"});
          this.isLoadUE = true
          this.ueScene.play()
        }
        this.ueScene.sendMsg({'exeCode': 2});
      },
      SendGoonExpand() {
        if (!this.isLoadUE) {
          this.ueScene = new QTMap.QTUePixScene({pixUrl: "ws://192.168.3.102:8066", ueContainerId: "ueContainer9"});
          this.isLoadUE = true
          this.ueScene.play()
        }
        this.ueScene.sendMsg({'exeCode': 3});
      },
      SendStartFire() {
        if (!this.isLoadUE) {
          this.ueScene = new QTMap.QTUePixScene({pixUrl: "ws://192.168.3.102:8066", ueContainerId: "ueContainer9"});
          this.isLoadUE = true
          this.ueScene.play()
        }
        this.ueScene.sendMsg({'exeCode': 4});
      },
      SendStopFire() {
        if (!this.isLoadUE) {
          this.ueScene = new QTMap.QTUePixScene({pixUrl: "ws://192.168.3.102:8066", ueContainerId: "ueContainer9"});
          this.isLoadUE = true
          this.ueScene.play()
        }
        this.ueScene.sendMsg({'exeCode': 5});
      },
      closeUe() {
        // this.isShowUE = false
        if (this.isLoadUE) {
          this.ueScene.closeUe()
          this.isLoadUE = false
        }
      }
    }
}
</script>

<style lang="scss" scoped>
.qtScenePropertyDialogWrapper{
    width: 400px;
    .qtScenePropertyDialogContainer{
        width: 100%;
        box-sizing: border-box;
    }
}
.ue_container{
	width: 100%;
	height: 100%;
	background: #272e3b;
	position: absolute;
	top: 30px;
	left:0px;
	display:flex;
  z-index: 2501;
	flex-direction: column;
  #ue_wrapper  {
    #disconnectOverlay,#connectOverlay,#playOverlay,#infoOverlay,#errorOverlay,#afkOverlay{
      opacity: 0 !important;
    }
  }
	#ue_btngroup{
    top: 10%;
		display: flex;
    justify-content: center;
		align-items: center;
		height:50px;
		padding:0 20px;
	}
	#close{
		position: absolute;
		right: 10px;
		top: 10px;
		font-size: 20px;
		color:#fff;
		z-index: 10000;
		cursor: pointer;
	}
}

#play{
	position:absolute;
	top: 0;
	left :0;
	width: 100%;
	height: 100%;
	display: none;
	font-size: 14px;
	z-index: 999;
}

#play.visible{
	display: flex;
	align-items: center;
	justify-content: center;
	background: black;
	color: white;
	letter-spacing: 8px;
	cursor: pointer;
	font-size: 14px;
}

.loader{
	width: 48px;
	height: 78px;
	position: relative;
	box-sizing: border-box;
	border: 2px soldi #fff;
	margin: auto;
	border-radius: 50% 50% 50% 50% / 25% 25% 25% 25%; 
}

.loader::before{
	content:"";
	position: absolute;
	left: 50%;
	top: 20px;
	transform: translateX(-50%);
	width: 4px;
	height: 4px;
	background: #fff;
	border-radius: 10px;
	animation: scrollDown 1.5s linear infinite;
}

@keyframes scrollDown {
	0% {
		top: 15px;
		height: 4px;
		opacity: 1;
	}
	33% {
		top: 15px;
		height: 40px;
	}

	66%{
		top: 50px;
		height: 10px;
		opacity: 1;
	}
	100% {
		top: 56px;
		height: 4px;
		opacity: 0;
	}
}
</style>