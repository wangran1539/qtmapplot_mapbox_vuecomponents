<template>
    <qtDialogWrapper class="qtPlotAnimationEditPlayAudioSetWrapper" dialogTitle="新建声音" v-if="audioItem&&audioItem.type==='audio'">
        <div class="qtPlotAnimationEditPlayAudioSetContainer">
            <div class="qtPlotAnimationEditPlayAudioSetUploadFileContainer">
                <label class="qtPlotAnimationEditPlayAudioSetUploadFilesLabel" for="qtPlotAnimationEditPlayAudioSetUploadFiles" >打开文件1</label>
                <input type="file" id="qtPlotAnimationEditPlayAudioSetUploadFiles" accept="audio/*" multiple @change="uploadAudioFiles1" style="display:none">
            </div>
            <div class="qtPlotAnimationEditPlayAudioSetFileListContainer">
                <div class="qtPlotAnimationEditPlayAudioSetFileItem" v-for="(item,index) in fileList" :key="index"  @contextmenu.prevent="itemContextmenu($event,item,index)">
                    <span>{{item.name}}</span>
                </div> 
                <qtContextMenu
                    :contextMenuList="contextMenuList"
                    ref="qtContextMenu"
                    @contextMenuItemClick="contextMenuItemClick"/>

            </div>
            <div class="qtPlotAnimationEditPlayAudioSetPathContainer">
                <label class="qtPlotAnimationEditPlayAudioSetPathLabel">声音轨道</label> 
                <div class="qtPlotAnimationEditPlayAudioSetPathContent">
                    <qtSelect v-model="audioPath" class="qtPlotAnimationEditPlayAudioSetPathSelect" :selectList="audioPathList"/>
                </div>
            </div>
            <div class="qtPlotAnimationEditPlayAudioSetBtnContainer">
                <div class="qtPlotAnimationEditPlayAudioSetBtn" @click="save">确定</div>
                <div class="qtPlotAnimationEditPlayAudioSetBtn" @click="close">取消</div> 
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>
export default {
    props:['audioItem', 'A', 'playTime'],
    watch:{
        audioItem(val){
            if(val&&val.type === 'audio'){
                this.initData()
            }
        }
    },
    data(){
        return{
            fileList:[],
            contextMenuList: [
                [ { name: "删除" } ]
            ],
            audioPath:0,
            audioPathList:[
                { label:"声音轨道1", value:0 },
                { label:"声音轨道2", value:1 },
            ]
        }
    },
    methods:{
        initData(){
            this.fileList = [];
            this.audioPath = 0;
        },
        uploadAudioFiles1(e){
            if(!e.target.files || !e.target.files.length) return
            this.fileList=[]
            for(let i=0;i<e.target.files.length;i++){
                this.fileList.push(e.target.files[i])
            }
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
        save(){
            let chapterId = this.A.chapterId
            if(!chapterId || !this.fileList.length) return
            let formData=new FormData()
            formData.append("chapterId",chapterId);
            formData.append("track",this.audioPath);
            formData.append("startTime",parseInt(this.playTime));
            this.fileList.forEach(ite=>{
                formData.append("multipartFiles",ite)
            })
            this.A.H.addOrUpdateAudio(formData).then(res=>{
                if(res.data.code===200){
                    this.close()
                    this.A.refreshChapter()
                }
            })
        },
        close(){
            this.$emit("close")
        }
    }
   
}
</script>

<style lang='scss' scoped>
    .qtPlotAnimationEditPlayAudioSetWrapper{
        width: 320px;
        .qtPlotAnimationEditPlayAudioSetContainer{
            padding: 30px;
            background: #f3f3f3;
            display: flex;
            flex-direction: column;
            grid-gap: 14px;
            .qtPlotAnimationEditPlayAudioSetUploadFileContainer{
                .qtPlotAnimationEditPlayAudioSetUploadFilesLabel{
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
            .qtPlotAnimationEditPlayAudioSetFileListContainer{
                height: 300px;
                background: #fff;
                border: 1px solid #767171;
                display: flex;
                flex-direction: column;
                overflow-y: auto;
                padding: 14px 4px;
                .qtPlotAnimationEditPlayAudioSetFileItem{
                    height: 30px;
                    line-height: 30px;
                    padding-left: 14px;
                    cursor: pointer;
                    &:hover{
                        background: #ffe699;
                    }
      } 
            }
            .qtPlotAnimationEditPlayAudioSetPathContainer{
                display: flex;
                grid-gap: 10px;
                .qtPlotAnimationEditPlayAudioSetPathLabel{
                    line-height: 30px;
                }
                .qtPlotAnimationEditPlayAudioSetPathContent{
                    flex: 1;
                    height: 30px;
                    .qtPlotAnimationEditPlayAudioSetPathSelect{
                        height: 100%;
                    }
                }
            }
            .qtPlotAnimationEditPlayAudioSetBtnContainer {
                display: flex;
                justify-content: center;
                grid-gap: 30px;
                .qtPlotAnimationEditPlayAudioSetBtn {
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
    }

</style>
