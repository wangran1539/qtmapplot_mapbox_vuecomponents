<template>
    <div class="qtVideoPrintWrapper">
        <div class="qtVideoPrintContainer" v-for="item in configOptionList" :key="item.title">
            {{ item.title }}
            <div class="qtVideoPrintItem" v-for="initem in item.options" :key="initem.label">
                {{ initem.label }}
                <qtTextInput class="qtTextInput" disabled v-model="paramsConfig[item.type][initem.key]" v-if="initem.type === 'input'" />
                <qtSelect class="qtSelect" v-if="initem.type === 'select'" v-model="paramsConfig[item.type][initem.key]" :selectList="initem.selectList" />
                <template v-if="item.type === 'videoElements' && initem.type === 'input'">
                    <div class="qtVideoImgSet" @click="selectFile(item.type, initem.key)"  >...</div>
                    <div class="qtVideoImgSet" @click="deleteFile(initem.key)"  >✕</div>
                </template>
                
            </div>
        </div>
        <button class="qtVideoPrintBtn" @click="preView">输出演播视频</button>
        <qtVideoFontSet class="qtVideoFontSetDialog" v-if="isShowVideoFontSet" :position="position" :http="http" :baseUrl="baseUrl"/>
        <qtVideoLoading :visible="loading" :progress="progress" @close="loading = fasle"></qtVideoLoading>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig';
import pluginsManager from '@p/js/manager'
import qtVideoFontSet from './components/qtVideoFontSet.vue';
import qtVideoLoading from './components/qtVideoLoading.vue';

export default {
    name: "qtVideoPrint",
    components:{qtVideoFontSet,qtVideoLoading},
    props: ["http", "baseUrl","IV","AE"],
    data() {
        return {
            position:{top:0,left:0},
            isShowVideoFontSet:false,
            svgConfig,
            configOptionList: [
                {
                    title: "输出设置",
                    type: "outputSetting",
                    options: [
                        { label: "章节设置", type: 'select', key: 'chapterSetting', selectList: [] },
                        {
                            label: "视频质量",
                            type: 'select',
                            key: 'videoQuality',
                            selectList: [
                                {label: "超高清(4k)",value: "3840*2160",},
                                {label: "全高清(1080p)",value: "1920*1080",},
                                {label: "高清(720p)",value: "1280*720",},
                                {label: "标清(480p)",value: "640*480",}
                            ]
                        },
                        {
                            label: "声音合成",
                            type: 'select',
                            key: 'soundSynthesis',
                            selectList: [{label: "开启",value: true,},{label: "关闭",value: false,}]
                        },
                        {
                            label: "字幕合成",
                            type: 'select',
                            key: 'subtitleSynthesis',
                            selectList: [{label: "显示",value: true,},{label: "关闭",value: false}]
                        }
                    ]
                },
                {
                    title: '视频要素',
                    type: 'videoElements',
                    options: [
                        {label: "视频开头",type: 'input',key: 'videoStart'},
                        {label: "视频片尾",type: 'input',key: 'videoEnd'},
                        {label: "水印文字",type: 'input',key: 'watermark'},
                        {
                            label: "水印位置",
                            type: 'select',
                            key: 'watermarkPosition',
                            selectList: [
                                {label: "左上",value: 0},
                                {label: "左中",value: 1},
                                {label: "左下",value: 2},
                                {label: "上中",value: 3},
                                {label: "居中",value: 4},
                                {label: "下中",value: 5},
                                {label: "右上",value: 6},
                                {label: "右中",value: 7},
                                {label: "右下",value: 8},
                            ]
                        },
                    ]
                }
            ],
            paramsConfig: {
                outputSetting: {
                    chapterSetting: '全部章节',
                    videoQuality: '1920*1080',
                    soundSynthesis: true,
                    subtitleSynthesis: true
                },
                videoElements: {
                    videoStart: '',
                    videoEnd: '',
                    watermark: '',
                    videoStartFile: null,
                    videoEndFile: null,
                    watermarkFile: null,
                    watermarkPosition: null
                }
            },
            // 视频/图片开头时间
            preTimeInterval: 0, // ms
            loading: false,
            // 进度条进度
            progress: 0,
            progressInterval: 0,
        };
    },
    watch:{
        loading(val) {
            if(!val) {
                this.progress = 0
                this.progressInterval = 0
            }
        }
    },
    created() {
        this.PM = pluginsManager.addClass({ 
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'plotManage'
        })
    },
    mounted() {
        this.AE.refreshOutList()
        this.AE.on('refreshOutList',list=>{
            if(list.length > 0) {
                this.configOptionList[0].options[0].selectList = [
                    { label: '全部章节', value: '全部章节', data: {startTime: list[0].startTime, endTime: list[list.length - 1].endTime} },
                    ...list.map(data => ({
                        label: data.name,
                        value: data.id,
                        data
                    }))
                ]
            }
        })
    },
    methods:{
        selectFile(type, key){
            const _this = this
            var fileEle =document.createElement('input')
            fileEle.type='file'
            fileEle.accept = key === "watermark" ? '.jpg,.png' : '.jpg,.png,.mp4,.avi'
            fileEle.click()
            fileEle.addEventListener('change',async function() {
                const file = this.files[0]
                const { width, height, duration } = await _this.getFileResolution(file)
                _this.paramsConfig[type][key] = file.name
                _this.paramsConfig[type][`${key}File`] = file
                key === "videoStart" && (_this.preTimeInterval = duration)
            })
        },
        deleteFile(key) {
            this.paramsConfig.videoElements[`${key}`] = ''
            this.paramsConfig.videoElements[`${key}File`] = null
            key === "videoStart" && (this.preTimeInterval = 0)
            key === "watermark" && (this.paramsConfig.videoElements.watermarkPosition = null)
        },
        showImgSet(e){
            this.isShowVideoFontSet=true
            this.position.top=e.clientY
            this.position.left=e.clientX
            setTimeout(()=>{
                document.addEventListener('click',this.isClick)
            },0)
        },
        isClick(e){
            let isSelf = document.getElementsByClassName("qtVideoFontSetDialog")[0];
            if (isSelf) {
                if (isSelf.contains(e.target)) {
                    return
                }
            }
            this.isShowVideoFontSet = false,
            document.removeEventListener('click',this.isClick)
        },
        getSelectNode(list, id) {
            return this.IV.U.findObjectByProperty(list,"id",id);
        },
        preView() {
            const {outputSetting: {videoQuality, chapterSetting}, videoElements: {videoStartFile, watermarkFile, watermarkPosition}} = this.paramsConfig
            const [x, y] = videoQuality.split('*')
            const formData = new FormData()
            formData.append('x', x)
            formData.append('y', y)
            formData.append('fps', 30)
            videoStartFile && formData.append(videoStartFile.type.startsWith('image/') ? 'preImage' : 'preVideo', videoStartFile)
            if(watermarkFile) {
                formData.append('watermarkImage', watermarkFile)
                if(watermarkPosition === null) {
                    this.$message.error('请选择水印位置');
                    return
                }
                formData.append('markType', watermarkPosition)
            }
            this.loading = true
            this.videoPrintStart(formData, chapterSetting)
        },
        videoPrintStart(formData, id) {
            const {data: {startTime, endTime}} = this.configOptionList[0].options[0].selectList.filter(item => item.value === id)[0]
            const canvas = document.getElementsByClassName('mapboxgl-canvas')[0]
            const interval = 1000 / 30
            const totalFrames = Math.ceil((endTime - startTime) / interval)
            this.progressInterval = 100 / (totalFrames + 3)
            console.log('接口执行次数：',totalFrames, '间隔：', this.progressInterval);
            this.AE.H.videoStart(formData).then(res => {
                if(res.data.code === 200) {
                    const taskId = res.data.data.taskId
                    this.updateProgress()
                    this.captureAndUpload(canvas, startTime, interval, totalFrames, taskId)
                }
            }).catch(err => {
                this.loading = false
            })
        },
        async captureAndUpload(canvas, startTime, interval, totalFrames, taskId) {
            for(let i = 0; i < totalFrames; i++) {
                if(!this.loading) {
                    this.$message.success("已取消")
                    break
                }
                let timestamp = Math.ceil(startTime + i * interval)
                this.AE.setTimePlay(timestamp)
                timestamp = this.paramsConfig.outputSetting.chapterSetting === '全部章节' ? timestamp : timestamp - startTime
                const image = await this.captureFrame(canvas, timestamp)
                const formData = new FormData()
                formData.append('taskId', taskId)
                formData.append('frameTime', timestamp)
                formData.append('image', image)
                await this.AE.H.videoUpload(formData).then(res => {
                    if(res.data.code !== 200) {
                        this.loading = false
                    }
                })
                this.updateProgress()
            }
            this.videoPrintEnd(taskId)
        },
        captureFrame(canvas, timestamp) {
            return new Promise((resolve) => {
                const [x, y] = this.paramsConfig.outputSetting.videoQuality.split('*')
                const tempCanvas = document.createElement('canvas')
                tempCanvas.width = x
                tempCanvas.height = y
                const tempCtx = tempCanvas.getContext('2d')
                tempCtx.drawImage(canvas, 0, 0, canvas.width, canvas.height, 0, 0, x, y)
                tempCanvas.toBlob((blob) => {
                    const file = new File([blob], `frame-${timestamp}.jpg`, {type: "image/jpeg"})
                    resolve(file)
                }, "image/jpeg")
            })
        },
        videoPrintEnd(taskId) {
            if(!this.loading) return
            const {videoEndFile} = this.paramsConfig.videoElements
            const formData = new FormData()
            formData.append('taskId', taskId)
            videoEndFile && formData.append(videoEndFile.type.startsWith('image/') ? 'nextImage' : 'nextVideo', videoEndFile)
            this.AE.H.videoStop(formData).then(res => {
                if(res.data.code === 200) {
                    const {soundSynthesis, subtitleSynthesis} = this.paramsConfig.outputSetting
                    this.updateProgress()
                    if(soundSynthesis || subtitleSynthesis) {
                        this.uploadSubtitlesAndSound(this.IV.UC.modelImgUrl, res.data.data.url)
                    } else {
                        this.videoDownload(this.IV.UC.modelImgUrl + res.data.data.url)
                        this.loading = false
                    }
                }
            }).catch(err => {
                this.loading = false
            })
        },
        uploadSubtitlesAndSound(http, url) {
            const {chapterSetting, soundSynthesis, subtitleSynthesis} = this.paramsConfig.outputSetting
            const tempParams = {
                mp4File: `${http}${url}`,
            }
            subtitleSynthesis && (tempParams.subtitleList = this.processSubtitles(this.AE.outList, chapterSetting))
            soundSynthesis && (tempParams.audioList = this.processAudio(this.AE.outList, chapterSetting))
            if(tempParams.subtitleList.length === 0 && tempParams.audioList.length === 0) {
                this.videoDownload(tempParams.mp4File)
                this.loading = false
                return
            }
            const formData = new FormData()
            formData.append('mixParam', JSON.stringify(tempParams))
            this.AE.H.videoMix(formData).then(res => {
                this.loading = false
                if(res.data.code === 200) {
                    this.videoDownload(this.IV.UC.modelImgUrl + res.data.data.url)
                }
            }).catch(err => {
                this.loading = false
            })
        },
        processSubtitles(chapters, id) {
            if(id === "全部章节") {
                let totalDuration = 0
                let combinedSubtitles = []
                chapters.forEach((chapter, index) => {
                    const subtitles = chapter.studioSubtitles.map(sub => {
                        const subtitleConfig = JSON.parse(sub.subtitleConfig)
                        return {
                            text: sub.content,
                            startTime: sub.startTime + totalDuration + this.preTimeInterval,
                            endTime: sub.endTime + totalDuration + this.preTimeInterval,
                            fontSize: subtitleConfig['font-size'],
                            fontColor: subtitleConfig['color']
                        }
                    })
                    combinedSubtitles = combinedSubtitles.concat(subtitles)
                    totalDuration += chapter.endTime - chapter.startTime
                })
                return combinedSubtitles
            } else {
                return this.getSelectNode(this.AE.outList, id).studioSubtitles.map(sub => {
                    const subtitleConfig = JSON.parse(sub.subtitleConfig)
                    return {
                        text: sub.content,
                        startTime: sub.startTime + this.preTimeInterval,
                        endTime: sub.endTime + this.preTimeInterval,
                        fontSize: subtitleConfig['font-size'],
                        fontColor: subtitleConfig['color']
                    }
                })
            }
        },
        processAudio(chapters, id) {
            if(id === "全部章节") {
                let totalDuration = 1
                let combinedAudioLists = []
                chapters.forEach((chapter, index) => {
                    const adjustedAudioLists = chapter.audioLists.flat().map(audio => ({
                        startTime: audio.startTime + totalDuration + this.preTimeInterval,
                        audioFileURL: this.IV.UC.modelImgUrl + ':9990/situationsys/statics' + audio.url
                    }))
                    combinedAudioLists = combinedAudioLists.concat(adjustedAudioLists)
                    totalDuration += chapter.endTime - chapter.startTime
                })
                return combinedAudioLists
            } else {
                return this.getSelectNode(this.AE.outList, id).audioLists.flat().map(audio => ({
                    startTime: audio.startTime + 1 + this.preTimeInterval,
                    audioFileURL: this.IV.UC.modelImgUrl + ':9990/situationsys/statics' + audio.url
                }))
            }
        },
        // 获取文件尺寸
        getFileResolution(file) {
            return new Promise((resolve, reject) => {
                if(!file) {
                    return reject(new Error('文件不能为空'))
                }
                const fileType = file.type
                if(fileType.startsWith('image/')) {
                    const img = new Image()
                    img.onload = () => {
                        resolve({width: img.width, height: img.height, duration: 5000})
                    }
                    img.onerror = () => {
                        reject(new Error(`无法加载图片文件`))
                    }
                    img.src = URL.createObjectURL(file)
                } else if(fileType.startsWith('video/')) {
                    const video = document.createElement('video')
                    video.onloadedmetadata = () => {
                        resolve({width: video.videoWidth, height: video.videoHeight, duration: Math.floor(video.duration)})
                    }
                    video.onerror = () => {
                        reject(new Error(`无法加载视频文件`))
                    }
                    video.src = URL.createObjectURL(file)
                } else {
                    reject(new Error('不支持的文件类型'))
                }
            })
        },
        async videoDownload(url) {
            const tempStr = this.paramsConfig.outputSetting.chapterSetting
            let fileName = `${this.PM.scenesInfo.name}_${tempStr === '全部章节' ? '' : (this.getSelectNode(this.AE.outList, tempStr).name + '_')}${this.IV.U.parseTime(new Date()).replaceAll(/[\s:_-]/g, '')}.mp4`
            console.log(fileName);
            try {
                const a = document.createElement('a')
                a.href = url
                a.target = '_blank'
                a.download = fileName
                a.click()
            } catch (error) {
                console.error("下载出错:", error);
            }
        },
        updateProgress() {
            if(this.progress + this.progressInterval >= 100) {
                this.progress = 99.99
            }else {
                this.progress = this.progress + this.progressInterval
            }
        }
    }
};
</script>

<style lang='scss' scoped>
.qtVideoPrintWrapper {
    width: 100%;
    font-weight: bold;
    color: #0d5da4;
    display: flex;
    flex-direction: column;
    align-items: center;
    .qtVideoPrintContainer {
        width: 100%;
        margin-top: 30px;
        .qtVideoPrintItem {
            font-weight: normal;
            color: #000;
            display: flex;
            align-items: center;
            width: 90%;
            margin: 0 auto;
            margin-top: 20px;
            justify-content: space-between;
            .qtSelect {
                height: 30px;
                width: 250px;
            }
            .qtTextInput {
                height: 30px;
                width: 160px;
            }
            .qtVideoImgSet{
                width: 30px;
                height: 30px;
                border: #000 solid 2px;
                border-radius: 5px;
                display: flex;
                justify-content:center;
                &:hover{
                    cursor: pointer;
                }
                &:nth-child(3) {
                    align-items: center;
                }
            }
            .qtVideoFontSet{
                width: 30px;
                height: 30px;
                border: #000 solid 2px;
                border-radius: 5px;
                display: flex;
                justify-content:center;
                align-items: center;
                &:hover{
                    cursor: pointer;
                }
            }
        }
    }
    .qtVideoPrintBtn {
        width: 200px;
        height: 30px;
        border: #000000 solid 2px;
        border-radius: 5px;
        margin-top: 20px;
        transform: translate(7%,0);
    }
}
</style>