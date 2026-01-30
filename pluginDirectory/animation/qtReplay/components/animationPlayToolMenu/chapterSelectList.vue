<template>
   <div class="chapterSelectListWrapper">
        <div class="chapterSelectListItem" v-for="(item,index) in chapterList" :key="index" :title="item.type===4?'章节'+(index+1)+': '+item.name:item.name" @click="chapterSelect(item)">
            {{item.type===4?'章节'+(index+1)+': '+item.name:item.name}}
        </div>

   </div>
</template>

<script>
export default {
    props:['chapterList','A'],
   
    data(){
        return{
           
        }
    },
    methods:{
        chapterSelect(item){
            let startTime = item.startTime
            this.A.setTimePlay(startTime)
        }
    }
}
</script>

<style lang='scss' scoped>
    .chapterSelectListWrapper{
        width: 140px;
        border: 1px solid #7f7f7f;
        background: #fff;
        padding: 10px 0;
        box-sizing: border-box;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        .chapterSelectListItem{
            cursor: pointer;
            width: 100%;
            padding: 5px;
            height: 30px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            &:hover{
                background:#ffe699 ;
            }
        }

    }

</style>
