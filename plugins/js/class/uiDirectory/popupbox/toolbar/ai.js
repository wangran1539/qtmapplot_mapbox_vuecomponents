import { uiBase } from '../../../ui/ui'
import { getClassifyScenarioTree } from '@p/http/qtPlotManage.js'

class ai extends uiBase{
    constructor({ QP, parent }){
        super({ QP })
        this.P = parent
        this.rtti = 'ai'
        this.emitConfig={
            messageListChange:'messageList',
            isRecordingChange:'isRecording'
        }

        this.messageList = []

        // 是否正在录音
        this.isRecording = false

        
        // 语音使用变量
        this.mediaRecorder = null
        this.audioChunks = []
        this.stopTimeOut = null
        // 语音使用变量

        this.initKeyboardEvent()


    }

    initKeyboardEvent(){
        document.addEventListener('keydown',e=>{
            if(e.altKey && e.code === 'KeyO'){
                if(!this.isRecording){
                    this.startRecording()
                }
            }
        })

        document.addEventListener('keyup',e=>{
            if(e.altKey && e.code === 'KeyO'){
                if(this.isRecording){
                    this.stopRecording()
                }
            }
        })
    }

    voiceBtnClick(){
        if(this.isRecording){
            // 停止录音
            this.stopRecording()
        }else{
            // 开始录音
            this.startRecording()
        }
    }

    async startRecording() {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        this.mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });

        this.mediaRecorder.ondataavailable = (event) => {
            this.audioChunks.push(event.data);
        };

        this.mediaRecorder.onstop = (()=>{
            this.processAudioAndSend()
        });

        this.mediaRecorder.start();
        this.stopTimeOut = setTimeout(()=>{
            this.stopRecording()
        },16 * 1000)
        this.isRecording = true
        this.emit('isRecordingChange')
        // startRecordingButton.disabled = true;
        // stopRecordingButton.disabled = false;
        // statusDiv.textContent = '录音中...';
    }

    stopRecording() {
        clearTimeout(this.stopTimeOut)
        this.mediaRecorder.stop();
        this.isRecording = false
        this.emit('isRecordingChange')
        // startRecordingButton.disabled = false;
        // stopRecordingButton.disabled = true;
        // statusDiv.textContent = '录音已停止，正在处理...';
    }

    async processAudioAndSend() {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
        const arrayBuffer = await audioBlob.arrayBuffer();
        const wavBlob = await this.convertToWav(arrayBuffer);
        this.sendAudioToWhisper(wavBlob);
    }

    async convertToWav(arrayBuffer) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

        const numberOfChannels = audioBuffer.numberOfChannels;
        const length = audioBuffer.length * numberOfChannels;
        const sampleRate = audioBuffer.sampleRate;
        const wavBuffer = new ArrayBuffer(44 + length * 2);
        const view = new DataView(wavBuffer);

        // WAV 文件头
        this.writeString(view, 0, 'RIFF');
        view.setUint32(4, 36 + length * 2, true);
        this.writeString(view, 8, 'WAVE');
        this.writeString(view, 12, 'fmt ');
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true);
        view.setUint16(22, numberOfChannels, true);
        view.setUint32(24, sampleRate, true);
        view.setUint32(28, sampleRate * numberOfChannels * 2, true);
        view.setUint16(32, numberOfChannels * 2, true);
        view.setUint16(34, 16, true);
        this.writeString(view, 36, 'data');
        view.setUint32(40, length * 2, true);

        const offset = 44;
        for (let i = 0; i < audioBuffer.numberOfChannels; i++) {
            const channel = audioBuffer.getChannelData(i);
            for (let j = 0; j < channel.length; j++) {
                const index = offset + (j * numberOfChannels + i) * 2;
                const sample = Math.max(-1, Math.min(1, channel[j]));
                view.setInt16(index, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
            }
        }

        return new Blob([wavBuffer], { type: 'audio/wav' });
    }

    writeString(view, offset, string) {
        for (let i = 0; i < string.length; i++) {
            view.setUint8(offset + i, string.charCodeAt(i));
        }
    }

    async sendAudioToWhisper(wavBlob) {
        const that = this
        const formData = new FormData();
        formData.append('audio_file', wavBlob, 'recording.wav');

        try {
            const response = await fetch(this.UC.aiVoiceUrl, {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error('语音识别请求失败');
            }

            // 获取文件名
            const contentDisposition = response.headers.get('content-disposition');
            const filename = contentDisposition
                ? contentDisposition.split('filename=')[1].replace(/"/g, '')
                : 'result.txt';

            // 获取响应的Blob
            const blob = await response.blob();

            // 使用FileReader读取Blob内容
            const reader = new FileReader();
            reader.onload = function(e) {
                const text = e.target.result;
                that.sendMsg(text)
                // resultDiv.textContent = '识别结果: ' + text;

                // 创建下载链接
                //const downloadUrl = URL.createObjectURL(blob);
                //const downloadLink = document.createElement('a');
                //downloadLink.href = downloadUrl;
                //downloadLink.download = filename;
                //downloadLink.textContent = '下载识别结果';
                //resultDiv.appendChild(document.createElement('br'));
                //resultDiv.appendChild(downloadLink);
            };
            reader.readAsText(blob);

        } catch (error) {
            console.error('Error:', error);
            // resultDiv.textContent = '发生错误: ' + error.message;
        }

        // statusDiv.textContent = '处理完成';
        this.audioChunks = [];
    }

    sendMsg(sendMessage){
        const itemId = this.U.uuid()
        this.messageList.push({ type:'user', text:sendMessage })
        this.messageList.push({ type:'system', text:'收到，正在处理...', itemId })
        this.emit('messageListChange')
        this.JU.toolbar.aiUrl(sendMessage).then(res=>{
            const msgIndex = this.messageList.findIndex(v=> v.itemId === itemId)
            this.messageList[msgIndex].text = res.chatReply
            this.aiCallbackFunction(res.returnMapActionList)
            this.emit('messageListChange')
        }).catch(e=>{
            const msgIndex = this.messageList.findIndex(v=> v.itemId === itemId)
            this.messageList[msgIndex].text = '执行失败'
            this.emit('messageListChange')
        })
    }

    aiCallbackFunction(list){
        list.forEach(item=>{
            // console.log(item)
            if(this[item.functionName]){
                this[item.functionName](item)
            }else{
                console.warn(`${item.functionName}类型未配置plugins/js/class/uiDirectory/popupbox/toolbar/ai.js`)
            }
        })
    }

    // 打开场景并演播
    openSceneAndPlayTheAnimation(param){
        this.openSceneByName(param)
        // 调用播放
        this.METHODPASSAGE('animationEditPlay','pausePlay')
        // 因为调用播放没有在场景打开之后所以此功能未完成
        // 两种解决方案
        // 1、打开场景变成promise函数或同步函数
        // 2、动画类使用initComplete机制判断是否加载完成
    }
    // {
    //     "scene_name": "四渡赤水",
    //     "type": "打开场景并演播",
    //     "functionName": "openSceneAndPlayTheAnimation"
    // }

    // 地图定位
    locateMapView(param){
        let allPoints = []
        this.U.eachControlPoints(param.bounds.coordinates,v=>{
            allPoints.push(v)
        })
        this.M.fitBounds(turf.bbox(turf.lineString(allPoints)))
    }

    // 切换地图样式
    switchMapStyle(param){
        const allMapStyleList = this.DATAPASSAGE('mapAdmin','allMapStyleList')
        const findMapStyle = allMapStyleList.find(v=>v.name.includes(param.map_style))
        if(findMapStyle){
            this.METHODPASSAGE('mapAdmin','changeMapStyleClick',findMapStyle)
        }else{
            // 未找到响应样式
        }
    }

    // 缩放地图级别
    setMapZoomLevel(param){
        this.M.zoomTo(param.zoom_level)
    }

    // 放大地图级别
    addMapZoomLevel(param){
        this.setMapZoomLevel({zoom_level:this.M.getZoom() + param.zoom_level_add})
    }

    // 切换标号二三维
    switchPlot23d(param){
        const plotViewDict = {
            2:'平面',
            '二':'平面',
            3:'立体',
            '三':'立体',
        }
        const plotView = plotViewDict[param.plot_view]
        this.METHODPASSAGE('mapAdmin','changeDimSwitch',plotView)
        this.METHODPASSAGE('mapAdmin','changeGetUserStyleData',{dimSwitch:plotView})
    }

    // 切换地图投影
    switchMapProjection(param){
        const mapProjectionDict = {
            '经纬度':'经纬度',
            '墨卡托':'墨卡托',
            '球体':'三维地球'
        }
        const mapProjection = mapProjectionDict[param.map_projection]
        this.METHODPASSAGE('mapAdmin','changeMapModel',mapProjection)
        this.METHODPASSAGE('mapAdmin','changeGetUserStyleData',{dimSwitch:mapProjection})
    }
    // 地图倾斜
    tiltTheMapByAngle(param){
        this.M.flyTo({ pitch:param.map_angle })
    }

    // 打开场景
    openSceneByName(param){
        getClassifyScenarioTree(this.R,this.UC).then(res=>{
            let firstScene, secondScene;
            const sceneList = res.data.result || []
            sceneList.forEach(item=>{
                item.children.forEach(cItem=>{
                    if(cItem.name === param.scene_name)firstScene = cItem
                    if(cItem.name.includes(param.scene_name))secondScene = cItem
                })
            })
            if(firstScene || secondScene){
                this.METHODPASSAGE('plotManage','changeScenes',firstScene || secondScene);
            }else{
                console.warn('场景不存在')
            }
        })
    }

    // 创建标绘图并编辑
    createNewSceneAndActivate(param){
        let plotMapList =  this.DATAPASSAGE('plotManage:PMT','treeDataMap')['biaohuiid'].children
        let lastOrder = plotMapList && plotMapList.length ? Number(plotMapList[plotMapList.length -1].order) + 1 : 0
        this.METHODPASSAGE('plotManage:H', 'nodeUpsert', { name: param.scene_name, sourceUser: "admin" }).then(async res=>{
            await this.METHODPASSAGE('plotManage:H','tsRScenarioNodeSaveOrUpdate',{ id: res.data.result.id, order:lastOrder })
            await this.METHODPASSAGE('plotManage:PMT','tsRScenarioNodeSearch')
            this.METHODPASSAGE('plotManage','changeExpandIds', ['biaohuiid'])
            this.METHODPASSAGE('plotManage','changeTreeNodeShowIds', [res.data.result.id])
            this.METHODPASSAGE('plotManage','changeActivateThematicMapId', res.data.result.id)
        })
        
    }

}

export { ai }
