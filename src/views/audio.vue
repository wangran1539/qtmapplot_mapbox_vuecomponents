<template>
  <div class="audioWrapper">
    <video ref="audioRef" controls="" autoplay="" name="media"><source src="http://192.168.3.11/mp3/test.mp3" type="audio/mpeg"></video>
  </div>
</template>

<script>
export default {
    mounted(){
        let audioCtx = new AudioContext()
        console.log(audioCtx,'audioCtx')
        let source = audioCtx.createMediaElementSource(this.$refs.audioRef)
        console.log(source,'source')
        let analyser = audioCtx.createAnalyser()
        console.log(analyser,'analyser')
        analyser.fftSize = 2048
        analyser.smoothingTimeConstant = 0.8
        source.connect(analyser)
        let dataArray = new Uint8Array(analyser.frequencyBinCount)
        console.log(dataArray,'dataArray')

        analyser.getByteFrequencyData(dataArray)
        let sum = 0
        for(let i=0;i<dataArray.length;i++){
            sum += dataArray[i]
        }
    }
}
</script>

<style lang="scss" scoped>
.audioWrapper{
    width: 100%;
    height: 100%;
}
</style>