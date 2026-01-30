import { uiBase } from '@p/js/class/ui/ui.js'
class audioPlayManager extends uiBase {

    constructor({ QP, parent }) {
        super({ QP })
        this.rtti = 'audioPlayManager'
        this.P = parent
        this.audioList = {}
        this.audioDataList = {}
        this.playAudioId = ""
        this.playStatus=false
        this.playTime = 0
        this.pauseTime = 0
    }

    init(list) {
        this.removeAll()
        list.forEach(item => {
            this.add(item)
        })
    }

    add(item) {
        this.audioDataList[item.id]=item
        let audio = new Audio(configUrl.audioUrl + item.url)
        this.audioList[item.id] = audio
    }

    remove(id) {
        if (this.audioDataList.id) this.audioDataList.id = null
        if(this.audioList.id) this.audioList.id = null
    }
    
    removeAll() {
        this.playStatus = false
        this.playAudioId=""
        this.audioDataList = {}
        this.playTime = 0
        this.pauseTime = 0
        for (let key in this.audioList) {
            this.audioList[key].pause()
        }
        this.audioList={}
    }

    setTime(e, speed) {
        this.playTime = e
        this.play(e,speed)
    }

    // 增加倍速功能，要求能设置是否对声音控制倍速，如果声音不倍速而其他倍速，会导致声音时间与播放时间对应不上

    // 已解决问题1：指针在滑块中间暂停再继续无法播放
    // 已解决问题2：指针在滑块中间开始播放时，声音从头开始
    // 已解决问题3：若指针在滑块后，且声音还没放完，暂停无法再继续播放
    play(e, speed) {
        if (!this.playStatus && this.pauseTime && this.playTime === this.pauseTime && this.audioList[this.playAudioId] && !this.audioList[this.playAudioId].ended) {
            this.audioList[this.playAudioId].play()
            this.playStatus = true
            this.audioList[this.playAudioId].playbackRate = Number(speed)
            return
        }
        // let flag = false;
        for (let key in this.audioDataList) {
            if (this.audioDataList[key].startTime < e && e < this.audioDataList[key].startTime + this.audioDataList[key].duration) {
                // flag = true
                if (this.playAudioId != this.audioDataList[key].id || !this.playStatus) {
                    this.pause(true)
                    this.playAudioId = key
                    this.audioList[key].play()
                    this.playStatus = true

                    if (Math.abs(Number(e - this.audioDataList[key].startTime) / 1000 - Number(this.audioList[key].currentTime)) > 1) {
                        this.audioList[key].currentTime=Number(e-this.audioDataList[key].startTime)/1000
                    }  
                }
                // else {
                //     if (Math.abs(Number(e - this.audioDataList[key].startTime) / 1000 - Number(this.audioList[key].currentTime)) > 1) {
                //         this.audioList[key].currentTime=Number(e-this.audioDataList[key].startTime)/1000
                //     }    
                // }
                break
            }
        }
        // if (!flag && this.playStatus) {
        //     this.pause()
        // }
        if (this.playStatus) {
            this.audioList[this.playAudioId].playbackRate = Number(speed)
        }
    }

    pause(changeStatus) {
        this.pauseTime = this.playTime
        if (this.audioList[this.playAudioId]) this.audioList[this.playAudioId].pause()
        if (!changeStatus) {
            this.playStatus=false
        }
        
    }
}

export {
    audioPlayManager
}