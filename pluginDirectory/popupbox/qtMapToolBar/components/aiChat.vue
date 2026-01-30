<template>
    <div class="aiChatWrapper">
        <qtFlexScrollContainer class="aiChatContainer" ref="aiChatContainerScroll">
            <div class="aiChatMsgListItem">
                <div class="aiChatMsgListSystemItem">
                    <div class="aiChatMsgListItemAvatar"></div>
                    <div class="aiChatMsgListItemText">
                        您好，作为你的智慧助手，我不仅能帮你快捷实现地图基础操作，如缩放、倾斜、二三维切换，也支持场景操作、基础标绘功能。
                        <br>
                        你可以试着问我:
                        <br>
                        <div class="aiChatMsgListItemTextSystem" v-for="(sysItem,sysIndex) in systemList" :key="sysIndex" @click="aiChatMsgListItemTextSystemClick(sysItem)">
                            {{ sysItem }}
                        </div>
                    </div>
                </div>
            </div>
            <div v-for="(item,index) in messageList" :key="index" class="aiChatMsgListItem">
                <div class="aiChatMsgListSystemItem" v-if="item.type === 'system'">
                    <div class="aiChatMsgListItemAvatar"></div>
                    <div class="aiChatMsgListItemText">
                        {{ item.text }}
                    </div>
                </div>
                <div class="aiChatMsgListUserItem" v-if="item.type === 'user'">
                    <div class="aiChatMsgListItemText">
                        {{ item.text }}
                    </div>
                    <div class="aiChatMsgListItemAvatar"></div>
                </div>
            </div>
        </qtFlexScrollContainer>
        <div class="aiChatFooter">
            <textarea class="aiChatFooterTextarea" v-model="userMessage" placeholder="在此输入您想了解的内容"></textarea>
            
            <div class="aiChatVoiceBtn" @click="voiceBtnClick">
                <qtSvgIcon class="aiChatVoiceBtnIcon" :iconName="isRecording ? `stopVoice` : `aiSpeech`"></qtSvgIcon>
                <div class="aiChartRecording" v-show="isRecording">
                    录音中...
                </div>
            </div>
            <div class="aiChatSendBtn" @click="sendMsg">
                发送
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props:['TB'],
    data(){
        return{
            isRecording:false,
            userMessage:'',
            systemList:[
                '地图样式切换为暖绿',
                '地图缩放到5级',
                '放大地图',
                '把标号切换到二维',
                '把地图投影切换为经纬度',
                '把地图倾斜35度',
                '打开四渡赤水场景',
                '创建标绘图三顾茅庐',
                '地图视野范围定位到昌平区',
                // '打开四渡赤水场景全屏演播',
            ],
            messageList:[]
        }
    },
    created(){
        this.TB.AI.on('messageListChange',e=>{
            this.messageList = e
            const scrollRef = this.$refs.aiChatContainerScroll.getRef()
            setTimeout(()=>{
                scrollRef.scrollTop = scrollRef.scrollHeight
            })
        })
        this.TB.AI.on('isRecordingChange',e=>{
            this.isRecording = e
        })
    },
    methods:{
        voiceBtnClick(){
            this.TB.AI.voiceBtnClick()
        },
        aiChatMsgListItemTextSystemClick(item){
            this.userMessage = item
            this.sendMsg()
        },
        sendMsg(){
            if(!this.userMessage)return
            const sendMessage = this.TB.U.jps(this.userMessage)
            this.userMessage = ''
            this.TB.AI.sendMsg(sendMessage)
        }
    }
}
</script>

<style lang="scss" scoped>
.aiChatWrapper{
    width: 400px;
    height: 800px;
    background-color: #ebf1f5;
    border-radius: 10px;
    float: right;
    padding: 32px 20px 20px 20px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    .aiChatContainer{
        flex: 1;
        .aiChatMsgListItem{
            display: flex;
            .aiChatMsgListUserItem,.aiChatMsgListSystemItem{
                flex: 1;
                display: flex;
                margin-bottom: 16px;
                .aiChatMsgListItemAvatar{
                    width: 30px;
                    height: 30px;
                    background-size: 100%;
                    border-radius: 50%;
                }
                .aiChatMsgListItemText{
                    border-radius: 6px;
                    padding: 6px 10px;
                    max-width: 256px;
                }
                .aiChatMsgListItemTextSystem{
                    cursor: pointer;
                    user-select: none;
                    color: #2f85bc;
                    &:hover{
                        text-decoration: underline;
                    }
                }
            }
            .aiChatMsgListUserItem{
                justify-content: flex-end;
                .aiChatMsgListItemAvatar{
                    margin-left: 10px;
                    background-image: url("../../../../public/imgs/user.png");
                }
                .aiChatMsgListItemText{
                    background: #c9def6;
                }
            }
            .aiChatMsgListSystemItem{
                justify-content: flex-start;
                .aiChatMsgListItemAvatar{
                    margin-right: 10px;
                    background-image: url("../../../../public/imgs/system.png");
                }
                .aiChatMsgListItemText{
                    background: #cae6eb;
                }
            }
        }
        
    }
    .aiChatFooter{
        height: 100px;
        background: #fff;
        display: flex;
        border-radius: 10px;
        position: relative;
        margin-top: 20px;
        .aiChatFooterTextarea{
            flex: 1;
            border: 0;
            outline: 0;
            padding: 12px;
            border-radius: 10px;
            font-size: 14px;
        }
        .aiChatVoiceBtn{
            position: absolute;
            right: 70px;
            width: 26px;
            height: 26px;
            bottom: 6px;
            cursor: pointer;
            user-select: none;
            .aiChatVoiceBtnIcon{
                width: 100%;
                height: 100%;
            }
            .aiChartRecording{
                position: absolute;
                top: -20px;
                left: -6px;
                font-size: 12px;
                width: 50px;
            }
        }
        .aiChatSendBtn{
            right: 10px;
            background: #2a6ee9;
            color: #fff;
            position: absolute;
            bottom: 6px;
            z-index: 1;
            padding: 4px 14px;
            border-radius: 6px;
            font-size: 14px;
            cursor: pointer;
            user-select: none;
        }
    }

}
</style>