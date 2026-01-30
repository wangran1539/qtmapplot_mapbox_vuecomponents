import { uiBase } from '@p/js/class/ui/ui.js'
class animationTimeManager extends uiBase{
    constructor({ QP,parent }){
        super({ QP})
        this.P = parent
        this.rtti = 'animationTimeManager'
        this.speed = 1
        this.startTime = 0
        this.endTime = 0
        this.nowRAFTime = 0
        this.beginTime = 0
        this.nowTime = 0
        this.backTime = 0
        this.playStatus = 'stop' //stop pause play break
        this.handleStartTimePoints = []//手动开始时间节点
        this.time = 0
    }
    
    //初始化并播放
    initAndBeginRAF(playTime) {
        this.initTimeStatus(playTime);
        requestAnimationFrame(() => {
            this.changePlayStatus('play')
            this.beginRAF() 
        });
       
    }

    setHandleStartTimePoints(handleStartTimePoints) {
        this.handleStartTimePoints = handleStartTimePoints
    }

    // 开始播放
    beginRAF() {
        let timeDV;//时间差
        let timeDF;//时间间隔
        let lastSpeed = this.speed
        const that = this
        function rAFItem(itemTime) {
            if (that.speed !== lastSpeed) {
                timeDV = undefined
                timeDF = undefined
                lastSpeed = that.speed
            }
            itemTime = itemTime * that.speed
            if(timeDV && !timeDF){
                timeDF=itemTime-that.nowRAFTime-timeDV
            }
            if (!timeDV) {
                timeDV = (itemTime - that.nowRAFTime)
            }
            if (that.playStatus==='play' && that.nowRAFTime < that.backTime) {
                that.nowRAFTime = itemTime - timeDV
                if (that.nowRAFTime >= that.backTime){
                    that.nowRAFTime = that.backTime
                    window.cancelAnimationFrame(requestId)
                } 
                that.nowTime = that.nowRAFTime + that.startTime
                that.nowTimeEmit(that.nowTime)
                if (timeDF && that.handleStartTimePoints.length) {
                    for(let i in that.handleStartTimePoints){
                        if (that.handleStartTimePoints[i] - timeDF <= that.nowTime && that.nowTime <= that.handleStartTimePoints[i] + timeDF && that.nowTime > that.beginTime + timeDF) {
                            that.nowRAFTime =  that.nowRAFTime + timeDF
                            that.break()
                            break
                        }
                    }
                }
                if(that.nowRAFTime < that.backTime && that.playStatus ==='play') requestAnimationFrame(rAFItem)
            }
            if (that.nowRAFTime >= that.backTime) {
                that.changePlayStatus('stop')
                window.cancelAnimationFrame(requestId)
                if (that.P.AP.isLoop) {
                    that.P.AP.playFromBeginning()
                }
            }
        }
        let requestId = requestAnimationFrame(rAFItem)
    }

    initTime(startTime,endTime) {
        if(startTime) this.startTime = startTime;
        if (endTime) this.endTime = endTime;
        const backTime = this.endTime - this.startTime
        // 播放时长最低1秒
        this.backTime = backTime?backTime:1000
    }
    // 初始化状态
    initTimeStatus(playTime) {
        this.changePlayStatus('stop')
        // this.backTime = this.endTime - this.startTime
        if (playTime) {
            this.nowTime = playTime
            this.nowRAFTime = this.nowTime - this.startTime
        } else {
            this.nowRAFTime = 0
            this.nowTime = this.startTime
        }
        this.beginTime = this.nowRAFTime
        this.nowTimeEmit(this.nowTime)
    }

    //播放
    play() {
        this.changePlayStatus('play')
        if (this.nowRAFTime >= this.backTime) {
            this.initTimeStatus()
        }
        this.beginRAF(); 
    }


    //暂停
    pause() {
        if (this.playStatus === 'play') {
            this.changePlayStatus('pause')
        }
    }

    //打断
    break() {
        if (this.playStatus === 'play') {
            this.changePlayStatus('break')
        }
    }

    //停止
    stop() {
        this.initTimeStatus()
    }

    // 切换倍速
    changeSpeed (num) {
        this.speed = num
    }

    //指定播放时间 
    setTimePlay (time) {
        if (this.playStatus === 'play') {
            this.changePlayStatus('pause')
            this.nowTime = time
            this.nowRAFTime = this.nowTime - this.startTime
            requestAnimationFrame(() => {
                this.changePlayStatus('play')
                this.beginRAF()
            })
        } else {
            this.nowTime = time
            this.nowRAFTime = this.nowTime - this.startTime
        }
        this.beginTime = this.nowRAFTime
        this.nowTimeEmit(this.nowTime)
    }

    nowTimeEmit(time) {
        this.time = time
        this.P.emit('timeChange')
    }

    changePlayStatus(status) {
        this.playStatus = status;
        this.P.emit('changeTimePlayStatus')
    }
}

export {
    animationTimeManager
}