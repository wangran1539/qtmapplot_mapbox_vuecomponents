export default class audioPlayManager {
    constructor() {
        this.audioList = {}
        this.audioDataList = {}
        this.playAudioId = ""
        this.playStatus=false
        
    }

    init(list) {
        this.removeAll()
        list.forEach(item => {
            this.add(item)
        })
    }

    add(item) {
        this.audioDataList[item.id]=item
        let audio = new Audio(configUrl.imgUrl + "statics" + item.url)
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
        for (let key in this.audioList) {
            this.audioList[key].pause()
        }
        this.audioList={}
    }

    setTime(e) {
        this.play(e)
    }

    play(e) {
        let flag = false;
        for (let key in this.audioDataList) {
            if (this.audioDataList[key].startTime < e && e < this.audioDataList[key].startTime + this.audioDataList[key].duration) {
                flag = true
                if (this.playAudioId != this.audioDataList[key].id || !this.playStatus) {
                    this.pause(true)
                    this.playAudioId = key
                    this.audioList[key].play()
                    this.playStatus = true
                }
                else {
                    if (Math.abs(Number(e - this.audioDataList[key].startTime) / 1000 - Number(this.audioList[key].currentTime)) > 1) {
                        this.audioList[key].currentTime=Number(e-this.audioDataList[key].startTime)/1000
                    }    
                }
                break
            }
        }
        if (!flag && this.playStatus) {
            this.pause()
        }
    }

    pause(changeStatus) {
        if (this.audioList[this.playAudioId]) this.audioList[this.playAudioId].pause()
        if (!changeStatus) {
            this.playStatus=false
        }
        
    }
}
