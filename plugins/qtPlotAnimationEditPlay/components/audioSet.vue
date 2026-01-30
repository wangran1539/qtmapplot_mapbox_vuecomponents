<template>
  <qtDialogWrapper class="audioSet" dialogTitle="新建声音">
    <div class="audioSetContainer">
      <div class="uploadFileContainer">
        <label class="uploadAudioFilesLabel" for="uploadAudioFiles" >打开文件</label>
        <input type="file" id="uploadAudioFiles" accept="audio/*" multiple @change="uploadAudioFiles" style="display:none">
      </div>
      <div class="audioFileListContainer">
        <div class="audioFileItem" v-for="(item,index) in fileList" :key="index"  @contextmenu.prevent="itemContextmenu($event,item,index)">
          <span>{{item.name}}</span>
        </div>
        <qtContextMenu
          :contextMenuList="contextMenuList"
          ref="qtContextMenu"
          @contextMenuItemClick="contextMenuItemClick"/>

      </div>
      <div class="audioPathContainer">
        <label class="audioPathLabel">声音轨道</label>
        <div class="audioPathContent">
            <qtSelect v-model="audioPath" class="audioPathSelect" :selectList="audioPathList"/>
        </div>
      </div>
        <div class="audioSetBtnContainer">
          <div class="audioSetBtn" @click="save">确定</div>
          <div class="audioSetBtn" @click="close">取消</div>
        </div>
    </div>
  </qtDialogWrapper>
</template>
<script>
import { addOrUpdateAudio } from "@p/js/qtSituationBroadcast"
export default {
  props: ["http", "baseUrl","sectionId","playTime"],
  data () {
    return {
      fileList: [],
      contextMenuList: [
        [
          { name: "删除" },
        ],
      ],
      audioPath:0,
      audioPathList:[
        {
          label:"声音轨道1",
          value:0
        },
        {
          label:"声音轨道2",
          value:1
        },

      ]
    }
  },
  mounted () {},
  methods: {
    showAddAudio(){
      this.fileList=[]
    },
    itemContextmenu(e,item,index){
        this.$refs.qtContextMenu.itemContextmenu(e, item, index);
    },
    contextMenuItemClick(item,contextMenu){
      switch(item.name){
        case "删除":
          this.fileList.splice(contextMenu.index,1)
          break
      }
    },
    uploadAudioFiles(e){
      if(!e.target.files || !e.target.files.length) return
      this.fileList=[]
      for(let i=0;i<e.target.files.length;i++){
        this.fileList.push(e.target.files[i])
      }
    },
    close(){
      this.$parent.dialogVisible="none"
    },
    save(){
      if(!this.sectionId || !this.fileList.length) return
      let formData=new FormData()
      formData.append("chapterId",this.sectionId);
      formData.append("track",this.audioPath);
      formData.append("startTime",Number(this.playTime));
      this.fileList.forEach(ite=>{
        formData.append("multipartFiles",ite)
      })
      addOrUpdateAudio(this.http,this.baseUrl,formData).then(res=>{
        if(res.data.code===200){
          this.close()
          this.$parent.refreshActionList();
        }
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.audioSet {
  width: 360px;
  .audioSetContainer{
    padding: 30px;
    background: #f3f3f3;
    display: flex;
    flex-direction: column;
    grid-gap: 20px;
    .uploadFileContainer{
      .uploadAudioFilesLabel{
        text-align: center;
        padding: 6px 0px;
        cursor: pointer;
        background: #e6e6e6;
        user-select: none;
        border: 1px solid grey;
        border-radius: 8px;
        display: block;

      }

    }
    .audioSetBtnContainer {
      display: flex;
      justify-content: center;
      grid-gap: 30px;
      .audioSetBtn {
        text-align: center;
        padding: 6px 36px;
        cursor: pointer;
        background: #e6e6e6;
        user-select: none;
        border: 1px solid grey;
        border-radius: 8px;
      }
    }
    .audioPathContainer{
      display: flex;
      grid-gap: 10px;
      .audioPathLabel{
        line-height: 30px;
      }
      .audioPathContent{
        flex: 1;
        height: 30px;
        .audioPathSelect{
          height: 100%;
        }
      }
    }
    .audioFileListContainer{
      height: 300px;
      background: #fff;
      border: 1px solid #767171;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      padding: 14px 4px;
      .audioFileItem{
        height: 30px;
        line-height: 30px;
        padding-left: 14px;
        cursor: pointer;
        &:hover{
          background: #ffe699;
        }
      }
    }
  }
}
</style>