<template>
<div class="animationSubtitleWrapper">
  <div class="animationSubtitle" :style="getStyle()" >
      <span>{{subtitleItem&&subtitleItem.content}}</span>
      <div class="animationSubtitleStrock" :style="getStrockStyle()">
        <span>{{subtitleItem&&subtitleItem.content}}</span>
      </div>
  </div>
</div>
  
</template>

<script>
export default {
  props: ['A','playTime','playOptionStatus'],
  mounted(){
    document.body.appendChild(this.$el)
    this.A.on('readyAnimationData', ({ subtitleData }) => {
      this.subtitleData = subtitleData
      this.getSubtitleItem()
    })

  },
  beforeDestroy(){
    if(this.$el)document.body.removeChild(this.$el)
  },
  data(){
    return{
      subtitleItem:null,
      subtitleData:[],
    }
  },
  methods:{
    getStyle(){
      if(this.subtitleItem && this.subtitleItem.subtitleConfig){
        let layoutStyle={
          'center':{ 'left':'50%', 'text-align':'center' },
          'left':{ 'left':0, 'transform':'unset', 'text-align':'left' },
          'right':{ 'left':'unset', 'transform':'unset', 'text-align':'right','right':0},
        }
        let style=JSON.parse(this.subtitleItem.subtitleConfig);
        let addPxDict=['font-size','-webkit-text-stroke-width','letter-spacing','bottom']
        for(let key of addPxDict){
          if(style[key]) style[key] = style[key] + 'px'
        }
        let bacgroundOpacity = style["bacgroundOpacity"]
        if(!style['isShowBackground'] || !this.subtitleItem.content)bacgroundOpacity = 0
        style['backgroundColor']= style['backgroundColor'] + ( Math.round(255 * bacgroundOpacity)).toString(16).padStart(2,'0')
        style=Object.assign(style,layoutStyle[style.left]) 
        return style
      }
      return null
    },
    getStrockStyle(){
      if(this.subtitleItem && this.subtitleItem.subtitleConfig){
        let layoutStyle={
          'center':{ 'left':'50%', 'text-align':'center' },
          'left':{ 'left':'8px', 'transform':'unset', 'text-align':'left' },
          'right':{ 'left':'unset', 'transform':'unset', 'text-align':'right','right':'8px'},
        }
        let style=JSON.parse(this.subtitleItem.subtitleConfig);
        let stockSrtle=layoutStyle[style.left]
        return stockSrtle
      }
      return null
    },
    getSubtitleItem(){
        if(!this.playOptionStatus.subtitlePlayStatus){
            this.subtitleItem=null
            return
        }
        if(this.subtitleData){ 
            let subtitleItem= this.subtitleData.find(item=>{
                if(item.startTime<=this.playTime&&this.playTime<=item.endTime){
                    return true
                }
            })
            this.subtitleItem=subtitleItem
        }
    }
  },
  watch:{
      playTime(){
          this.getSubtitleItem()
      },
      playOptionStatus(){
          this.getSubtitleItem()
      }
  }
}
</script>

<style lang="scss" scoped>
   .animationSubtitleWrapper{
      user-select: none;
      pointer-events: none;
   }
   .animationSubtitle{
      position: fixed;
      z-index: 1501;
      padding: 4px 8px;
      white-space: pre-wrap;
      width: 100%;

      left: 50%;
      transform: translate(-50%, 0);
      bottom: 30px;
   }
   .animationSubtitleStrock{
      position: absolute;
      top: 4px;
      -webkit-text-stroke: 0;
      width: 100%;

      transform: translate(-50%, 0);
   }
</style>