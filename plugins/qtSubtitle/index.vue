<template>
<div class="qtSubtitleContainer">
  <div class="qtSubtitle" :style="getStyle()" >
      <span>{{textItem&&textItem.content}}</span>
      <div class="qtSubtitleStrock" :style="getStrockStyle()">
        <span>{{textItem&&textItem.content}}</span>
      </div>
  </div>
</div>
  
</template>

<script>
export default {
  name: 'qtSubtitle',
  props: ['textList','time'],
  mounted(){
    document.body.appendChild(this.$el)
  },
  data(){
    return{
        textItem:null
    }
  },
  methods:{
    getStyle(){
      if(this.textItem && this.textItem.subtitleConfig){
        let style=JSON.parse(this.textItem.subtitleConfig);
        if(style['font-size']) style['font-size']=style['font-size']+'px'
        if(style['-webkit-text-stroke-width']) style['-webkit-text-stroke-width']=style['-webkit-text-stroke-width']+'px'
        if(style['letter-spacing']) style['letter-spacing']=style['letter-spacing']+'px'
        if(style['bottom']) style['bottom']=style['bottom']+'px'
        if(!style['isShowBackground']) style['backgroundColor']="unset"
        if(style['left']==='center'){
          style.left="50%",
          style["text-align"]="center"
        }else if(style['left']==='left'){
          style.left=0
          style.transform="unset"
          style["text-align"]="left"
        }else if(style['left']==='right'){
          style.left="unset"
          style.transform="unset"
          style.right=0
          style["text-align"]="right"
        }
        return style
      }
      return null
    },
    getStrockStyle(){
      if(this.textItem && this.textItem.subtitleConfig){
        let style=JSON.parse(this.textItem.subtitleConfig);
        let style1={}
        if(style['left']==='center'){
          style1.left="50%",
          style1["text-align"]="center"
        }else if(style['left']==='left'){
          style1.left=8+'px'
          style1.transform="unset"
          style1["text-align"]="left"
        }else if(style['left']==='right'){
          style1.left="unset"
          style1.transform="unset"
          style1.right=8+'px'
          style1["text-align"]="right"
        }
        return style1
      }
      return null
    },
  },
  watch:{
    time(){
        if(this.textList&&this.textList.length){ 
            let textItem= this.textList.find(item=>{
                if(item.startTime<=this.time&&this.time<=item.endTime){
                    return true
                }
            })
            this.textItem=textItem
        }
    }
  }
}
</script>

<style lang="scss" scoped>
  .qtSubtitleContainer{
    user-select: none;
    pointer-events: none;
  }
 .qtSubtitle{
    position: fixed;
    z-index: 1501;
    transform: translate(-50%, 0);
    padding: 4px 8px;
    left: 50%;
    bottom: 30px;
    white-space: pre-wrap;
    width: 100%;

  }
  .qtSubtitleStrock{
    position: absolute;
    top: 4px;
    -webkit-text-stroke: 0;
    width: 100%;
    transform: translate(-50%, 0);
  }
</style>