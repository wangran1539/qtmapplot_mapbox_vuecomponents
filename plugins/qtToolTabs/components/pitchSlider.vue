<template>
  <div class="pitchSliderWrapper">
       <span>0°</span>
       <tsbhSlider
                class="pitchSlider"
                direction="vertical"
                :maxNum='45'
                :minNum='0'
                v-model="pitch"
                @change="changePitch"
              />
        <span>45°</span>
  </div>
</template>

<script>
import { sdkLoaded } from "../../utils";

export default {
  data() {
    return {
      pitch:0,
    };
  },
  props: [],
  mounted() {
    sdkLoaded(()=>{
      this.pitch=window.mapSDK._coreMap._mapboxMap.getPitch()
    })
  },
  methods: {
    changePitch(e){
      if(mapSDK&&mapSDK._coreMap&&mapSDK._coreMap._mapboxMap)
        mapSDK._coreMap._mapboxMap.setPitch(e)
      }
  },
};
</script>

<style lang="scss" scoped>
.pitchSliderWrapper {
    width: 40px;
    border: 1px solid #000;
    background: #e5e6ea;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 8px 0;
    span{
        margin-bottom: 2px;
        margin-left: 8px;
    }
   .pitchSlider{
        height: 150px; 
   }
}
</style>