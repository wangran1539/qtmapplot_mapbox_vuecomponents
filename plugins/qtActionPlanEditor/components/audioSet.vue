<template>
  <div class="audioSet">
    <div class="audioHeader">声音设置
    </div>
    <div class="audioContainer">

      <div class="formItem">
        <label class="formItemLabel">声音文件</label>
        <select v-model="audio.file">
          <option v-for="(item,index) in fileList"
                  :value="item"
                  :key="index">{{item.name}}</option>
        </select>
        <label class="btn"
               for="audioFile"
               style="width:110px">
          <span class="btnImg"
                v-html="svgConfig.qtActionPlanEditorImportAudio"></span>导入声音文件
        </label>
        <input type="file"
               id="audioFile"
               accept="audio/*"
               @change="uploadAudio"
               class="audioFileInput"
               ref="audioFileInput">
      </div>
      <div class="formItem">
        <label class="formItemLabel">播放控制</label>
        <!-- <qtSelect v-model="audio.control"
                   class="audioSelect"
                   :selectList="Enum.playControlList" />
        <div style="width:140px"></div> -->
      </div>
      <!-- <audio ref="myAudio">
        <source src=""
                type="audio/*">
      </audio> -->
      <!-- <div class="audioControlContainer">
        <div class="btn"
             @click="audioPlay">播放</div>
        <div class="btn"
             @click="audioPause">暂停</div>
      </div> -->

      <!-- <input type="range"
             id="volumeSlider"
             ref="volumeSlider"
             min="0"
             max="1"
             step="0.1"> -->

      <div class="btnContainer">
        <div class="btn">确定</div>
        <div class="btn"
             @click="close()">取消</div>
      </div>

    </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import Enum from "@p/js/qtSimuationBroadcastEnum"
import { addAudio, getAudioList } from "@p/js/qtSituationBroadcast"
export default {
  props: ["http", "baseUrl"],
  data () {
    return {
      svgConfig,
      Enum,
      audio: {
        file: {},
        control: '手动开始',
      },
      fileList: [],
      close () {
        this.$emit('close')
      }

    }
  },
  mounted () {
    // this.$refs.audioFileInput.addEventListener('change', (e) => {
    //   if (e.target.files[0]) {
    //     this.audio.file = e.target.files[0];
    //     var url = URL.createObjectURL(this.audio.file)
    //     this.$refs.myAudio.src = url;
    //   }
    // })
    // this.$refs.myAudio.addEventListener('change', (e) => {
    //   this.$refs.myAudio.volume = e.target.value
    // })
  },
  methods: {
    audioPlay () {
      this.$refs.myAudio.play();
    },
    audioPause () {
      this.$refs.myAudio.pause();
    },
    uploadAudio (e) {
      if (e.target.files[0]) {
        addAudio(this.http, this.baseUrl, e.target.files[0]).then(res => {
          if (res.data.success) {
            this.getAudioList()
          } else {
            console.error("音频导入失败")
          }
        }).catch(res => {
          console.error("音频导入失败")
        })
        // this.audio.file = e.target.files[0];
        // var url = URL.createObjectURL(this.audio.file)
        // this.$refs.myAudio.src = url;
        // console.log(this.$refs.myAudio.src)
      }
    },
    getAudioList () {
      getAudioList(this.http, this.baseUrl).then(res => {
        if (res && res.data && res.data.code === 200 && res.data.result) {
          console.log(res)
          this.fileList = res.data.result
          // this.fileTableData = res.data.result.map(item => {
          //   return {
          //     duration: item.duration,
          //     id: item.id,
          //     name: item.name || '',
          //     url: item.url || '',
          //     time: parseTime(new Date(-28800000 + item.duration * 1000), "{h}:{i}:{s}")
          //   }
          // })
        }
      }).catch(() => {

      })
    }
  }
}
</script>

<style lang="scss" scoped>
.audioSet {
  .audioHeader {
    height: 34px;
    font-size: 14px;
    line-height: 34px;
    background: #284977;
    padding-left: 10px;
    color: #fff;
  }
  .audioContainer {
    padding: 16px;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    grid-gap: 14px;
    font-size: 14px;
    .formItem {
      display: grid;
      grid-template-columns: auto 1fr auto;
      grid-gap: 10px;
      label {
        width: 60px;
      }
      select {
        border: 1px solid #8e8e8e;
        border-radius: 6px;
        background: #fff;
        width: 230px;
      }
    }
    .audioFileInput {
      display: none;
    }
    .audioControlContainer {
      display: flex;
      grid-gap: 10px;
    }
    .btnContainer {
      display: flex;
      justify-content: center;
      grid-gap: 14px;
    }
  }

  .btn {
    height: 24px;
    border: 1px solid #a2a2a2;
    padding: 0 14px;
    border-radius: 6px;
    font-size: 12px;
    line-height: 24px;
    cursor: pointer;
    user-select: none;
    display: flex;
    justify-content: center;
    align-items: center;
    .btnImg {
      font-size: 15px;
      width: 18px;
      height: 18px;
      margin-right: 6px;
    }
  }
}
</style>