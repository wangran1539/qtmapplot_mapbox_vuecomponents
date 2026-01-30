export default {
    methods: {
        timeToPx(time){
            return time / this.timeScale * this.secondPx
        },
        pxToTime(px){
            return px / this.secondPx * this.timeScale
        },
    }
}