<template>
  <div id="qtAI">
    <div class="message-container" ref="scrollMsg">
      <div class="messages" v-for="(item, index) in messages" :key="index">
        <div class="user" v-show="item.role === 'user'">
          <div class="textstyle1">{{ item.message }}</div>
          <div class="userImg"></div>
        </div>
        <div class="system" v-show="item.role === 'system'">
          <div class="systemImg"></div>
          <div class="textstyle2">
            <div>{{ item.message }}</div>
            <div class="textArr" v-show="item.textValue == true">
              <div style="font-size: 13px">你可以试着问我:</div>
              <div
                class="textClick"
                v-for="(item, index) in linkMsg"
                :key="index"
                @click="clickLink(item)"
              >
                {{ item }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <form class="input_need">
      <textarea
        style="
          position: relative;
          width: 100%;
          height: 100%;
          border: 0;
          border-radius: 10px;
          padding-left: 10px;
          padding-top: 10px;
          font-size: 15px;
          outline: none;
          z-index: 1;
          resize: none;
        "
        id="search-input"
        v-model.trim="value"
        type="text"
        placeholder="在此输入您想了解的内容"
        @keyup.enter="submitMsg"
      />
      <div class="voiceFun">
        <div class="vioceInput">
            <voiceManager  @voiceResult="getVoiceResult"/>
        </div>
        <button class="buttonSend" @click="submitMsg">发送</button>
      </div>
    </form>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import { postAI } from "../../http/qtAi";
import voiceManager from "./voiceManager.vue";
import { nodeUpsert } from "../../http/qtPlotManage";
import qtAi from './qtAi'

export default {
  props: ["http", "baseUrl"],
  components: {
    voiceManager,
  },
  data() {
    return {
      svgConfig,
      value: "",
      timer: null,
      isInputvoice: false,
      messages: [
        {
          role: "system",
          message: "您好，作为你的智慧助手，我不仅能帮你快捷实现地图基础操作，如缩放、倾斜、二三维切换，也支持场景操作、基础标绘功能。",
          textValue: true,
        },
      ],
      linkMsg: [
        "打开四渡赤水场景",
        "创建一个名叫四渡赤水的标绘图",
        "在台湾省标注敌军机场位置",
        "把岛链数据集添加到场景中来",
        "把地图倾斜30度",
        "切换成影像底图",
        "把地图缩放到6级",
      ],
    };
  },
  created(){
    this.qtAiObj = new qtAi({
      http:this.http,
      baseUrl:this.baseUrl,
      msg:this.$message
    })
  },
  methods: {
    switchFun() {
      this.isInputvoice = !this.isInputvoice;
      if (this.isInputvoice === false && this.timer == null) {
        startRecording();
        this.timer = setTimeout(() => {
          this.isInputvoice = false;
          clearTimeout(this.timer);
          this.timer = null;
        }, 6000);
      }
    },
    clickLink(val) {
      this.value = val;
      this.submitMsg();
    },
    handleScollBottom() {
      this.$nextTick(() => {
        let scrollElem = this.$refs.scrollMsg;
        scrollElem.scrollTo({
          top: scrollElem.scrollHeight,
          behavior: "smooth",
        });
      });
    },
    submitMsg() {
      if (this.value === "") {
        return;
      }
      this.messages.push({ role: "user", message: this.value });
      let parmas = { sentence: this.value };
      this.messages.push({ role: "system", message: "收到，正在办......" });
      postAI(this.http, this.baseUrl, parmas)
        .then((res) => {
          if (res.status == "200") {
            // 成功获取返回值
            console.log("成功！",res.data);
          } else {
            // 获取返回值不对
            console.log("失败！", res);
            this.messages.pop()
            this.messages.push({ role: "system", message: "哎呀，执行失败了呢~" });
            return;
          }
          let postArgument = res.data.arguments;
          // let labelDrawingName, treeNode, id, userName, deg, zoom, position;
          if(this.qtAiObj[res.data.event_type]){
            this.qtAiObj[res.data.event_type](postArgument)
          }else{
            switch (res.data.event_type) {
              // 把敌军机场移动到台湾省台北市
              case "mobileLabel":
                // 传位置，传id
                id = postArgument.id;
                position = postArgument.position;
                obj = QTMap.mapSDK.getObjFromMapById(id);
                // 移动到position
                QTMap.mapSDK._commandManager.do(
                  new QTCommandModifyProperties(qtmap.mapSDK)
                    .bindObject(obj)
                    .modifyProperties([{ name: "controlPoints", val: position }])
                );
                break;
              // 复制一个敌军机场到台湾省台南市
              case "copyLabel":
                // id,位置
                id = postArgument.id;
                position = postArgument.position;
                let obj = QTMap.mapSDK.getObjFromMapById(id);
                let plotJson = obj.toJson();
                // 更改json中的控制点
                let obj1 = obj.toJson();
                this.sarch(obj1.properties.styles);
                obj1.properties.controlPoints = controlPoints;
                // 实例化标号上图 用cmdadd
                var plot = new QTMap.QTMapObject(QTMap.mapSDK, obj.properties);
                QTMap.mapSDK._commandManager.do(
                  new QTCommandAdd(QTMap.mapSDK).bindObject(plot)
                );
                break;
              // 删除台南市的敌军机场
              case "deleteLabel":
                // 删除功能传入实例id
                id = postArgument.id;
                QTMap.mapSDK._commandManager.do(
                  new QTCommandRemove(QTMap.mapSDK).bindObject(
                    QTMap.mapSDK.getObjFromMapById(id)
                  )
                );
                break;
              // 撤销上一次操作
              case "revoke":
                QTMap.mapSDK._commandManager.undo();
                break;
              // 把敌军机场顺时针旋转90度
              case "rotationLabel":
                // id,度数
                id = postArgument.id;
                deg = postArgument.deg;
                obj = QTMap.mapSDK.getObjFromMapById(id);
                if (obj && obj._styleNodeManager) {
                  for (let i in obj._styleNodeManager.objectMap) {
                    if (
                      obj._styleNodeManager.objectMap[i].rotation !== undefined
                    ) {
                      let rotation =
                        (obj._styleNodeManager.objectMap[i].rotation + deg) % 360;
                      if (rotation < 0) {
                        rotation =
                          360 +
                          (obj._styleNodeManager.objectMap[i].rotation + deg);
                      }
                      const properties = [
                        {
                          name: "rotation",
                          val: rotation,
                        },
                      ];
                      console.log("旋转properties", properties);
                      mapSDK._commandManager.do(
                        new QTCommandModifyProperties(mapSDK)
                          .bindObjects(obj._styleNodeManager.objectMap[i])
                          .modifyProperties(properties)
                      );
                      console.log(
                        "旋转obj._styleNodeManager.objectMap[i]",
                        obj._styleNodeManager.objectMap[i]
                      );
                    }
                  }
                }
                break;
              default:
                break;
            }
          }
          
          this.value = "";
          this.messages.pop()
          this.messages.push({ role: "system", message: "领导，轻松搞定~" });
          this.handleScollBottom();

          return;
        })
        .catch((error) => {
          console.log(error);
          this.value = "";
          this.messages.pop()
          this.messages.push({ role: "system", message: "不好意思，执行失败了呢~" });
          this.handleScollBottom();
          return;
        });
      this.value = "";
      this.handleScollBottom();
    },
    getVoiceResult(val){
      this.value=val
      this.submitMsg()
    }
  },
};
</script>
<style lang="scss" scoped>
.svg_icon {
  width: 30px;
  height: 30px;
  display: block;
  user-select: none;
  cursor: pointer;
  font-size: 20px;
  padding: 5px;
  border-radius: 8px;
}
#search-input::-webkit-input-placeholder {
  padding-bottom: 70px;
}
.title {
  width: 30px;
  height: 30px;
  display: block;
  user-select: none;
  cursor: pointer;
  font-size: 20px;
  padding: 5px;
  border-radius: 8px;
}
.message-container {
  height: 82%;
  overflow: auto; //聊天内容过多时自动添加滚动条
  .svg_icon {
    width: 30px;
    height: 30px;
    display: block;
    user-select: none;
    cursor: pointer;
    font-size: 20px;
    padding: 5px;
    border-radius: 8px;
  }
  .textClick {
    color: #2f85bc;
    cursor: pointer;
  }
}
::v-deep .user {
  float: right;
  clear: both;
  display: flex;
  margin-top: 20px;
}
::v-deep .textstyle1 {
  padding: 10px;
  background-color: #c9def6;
  border-radius: 10px;
  max-width: 300px;
  word-wrap: break-word; //自动换行
  line-height: 24px;
}
::v-deep .textstyle2 {
  padding: 10px;
  border-radius: 10px;
  max-width: 300px;
  word-wrap: break-word; //自动换行
  line-height: 24px;
  background-color: #cae6eb;
}
::v-deep .system {
  float: left;
  clear: both;
  display: flex;
  margin-top: 20px;
}

.message-container {
  height: 80%;
  padding: 12px;
  .messages {
    width: 100%;
    height: 10%;
  }
}
.message {
  padding: 5px;
  margin-bottom: 5px;
}
.message-text {
  padding: 10px;
  border-radius: 5px;
}
.mine {
  background-color: lightblue;
}

#qtAI {
  width: 400px;
  height: 800px;
  background-color: #ebf1f5;
  border-radius: 10px;
  float: right;
}

body {
  background-color: skyblue;
}

.input_need {
  margin-top: 20px;
  width: 355px;
  height: 90px;
  border: 0;
  margin-left: 16px;
  border-radius: 10px;
}

img {
  width: 100%;
  height: 100%;
}

.buttonSwitch {
  position: relative;
  border: 0;
  width: 30px;
  height: 30px;
  background-color: white;
  z-index: 300;
  .svg_icon {
    width: 20px;
    height: 20px;
    display: block;
    user-select: none;
    cursor: pointer;
    font-size: 18px;
    padding: 5px;
    border-radius: 8px;
  }
}
.buttonSend {
  position: relative;
  background-color: #2a6ee9;
  color: white;
  border-radius: 10px;
  border: 0;
  width: 61px;
  height: 31px;
  outline: none;
  z-index: 300;
}
.voiceFun {
  display: flex;
  z-index: 300;
  margin-top: -40px;
  justify-content: flex-end;
  .vioceInput {
    display: flex;
    z-index: 300;
    align-items: center;
    p {
      width: 118px;
      font-size: 14px;
      color: #506b95;
    }
    .gif {
      width: 96px;
      height: 25px;
      background-image: url("../../../public/imgs/voiceInput.gif");
      background-size: 100%;
      background-position: center;
    }
    span {
      display: block;
      font-size: 32px;
      width: 30px;
      height: 30px;
      margin-left: 7px;
      margin-right: 7px;
    }
  }
}
.systemImg {
  width: 30px;
  height: 30px;
  margin-right: 10px;
  background-image: url("../../../public/imgs/system.png");
  background-size: 100%;
  border-radius: 50%;
}
.userImg {
  width: 30px;
  height: 30px;
  margin-left: 10px;
  background-image: url("../../../public/imgs/user.png");
  background-size: 100%;
  border-radius: 50%;
}
</style>