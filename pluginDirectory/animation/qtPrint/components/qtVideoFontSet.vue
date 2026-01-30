<template>
  <div class="qtVideoFontSetWrapper" :style="`top:${position.top}px;left:${position.left}px`">
        <div class="qtVideoFontSetItem" v-for="(item,index) in listData" :key="index">
            {{item.label}}
            <qtNumberInput v-if="item.type==='number'" class="qtNumberInput"/>
            <qtSelect v-if="item.type==='select'" class="qtSelect" :selectList='selectList'/>
            <qtColorEdit v-if="item.type === 'color'" :http="http" :baseUrl="baseUrl" class="qtPlotAnimationEditPlayActionPopupItemInput" v-model="color"  :colorPicker="true" />
        </div>
  </div>
</template>

<script>
export default {
    name:"qtVideoFontSet",
    props:['position','http','baseUrl'],
    data(){
        return{
            color:"red",
            selectList:[{label:'黑体',value:"黑体"},],
            listData:[{label:"字体",type:"select"},{label:"大小",type:"number"},{label:"颜色",type:"color"},{label:"透明",type:"number"},]
        }
    },
}
</script>

<style lang="scss" scoped>
.qtVideoFontSetWrapper{
    background-color: #f3f3f3;
    position: fixed;
    border: #000 solid 3px;
    padding: 10px;
    width: 150px;
    color: #000;
    font-weight: normal;
    .qtVideoFontSetItem{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    .qtNumberInput{
        width: 100px;
        height: 30px;
    }
    .qtSelect{
        width: 100px;
        height: 30px;
    }
    .qtPlotAnimationEditPlayActionPopupItemInput{
        width: 100px;
        height: 30px;
    }
}
}

</style>