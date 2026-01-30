<template>
    <div class="qpaepTimeEditRightScrollContainer">
        <div class="qpaepTimeEditRST">
            <div class="qpaepTimeEditRSTItem" v-if="chapterInfo.cameras && chapterInfo.cameras.length">

            </div>
            <div v-if="chapterInfo.audioLists && chapterInfo.audioLists.length">
                <div class="qpaepTimeEditRSTItem" v-for="(alv,ali) in chapterInfo.audioLists.filter(v=>v.length)" :key="`ali${ali}`">

                </div>
            </div>
            
            <div class="qpaepTimeEditRSTItem" v-if="chapterInfo.studioSubtitles && chapterInfo.studioSubtitles.length">

            </div>
            <div class="qpaepTimeEditRSTItem">

            </div>
        </div>
        <div class="qpaepTimeEditRSB" ref="qpaepTimeEditRSB" @scroll="scrollHandle">
            <div class="qpaepTimeEditRSBBranchItem" v-for="(bv,bi) in timeLineData" :key="bi">
                <div class="qpaepTimeEditRSBItem" v-for="(item,index) in bv.children" :key="index">

                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props:['timeLineData', 'A', 'chapterInfo', 'E'],
    mounted(){
        this.E.on('timeEditScrollChange',e=>{
            if(['main','left'].includes(e.type)){
                this.$refs.qpaepTimeEditRSB.scrollTop = e.top
            }
        })
    },
    methods:{
        scrollHandle(e){
            this.E.emit('timeEditScrollChange',{ type:'right', top:e.target.scrollTop })
        }
    }
}
</script>

<style lang="scss" scoped>
.qpaepTimeEditRightScrollContainer{
    position: absolute;
    width: 8px;
    height: 100%;
    top: 0;
    right: -8px;
    display: flex;
    flex-direction: column;
    .qpaepTimeEditRST{
        .qpaepTimeEditRSTItem{
            height: 30px;
        }
    }
    .qpaepTimeEditRSB{
        flex: 1;
        overflow-y: scroll;
        overflow-x: hidden;
        scrollbar-color: #c4c4c4 #dadada;
        scrollbar-width: thin;
        -ms-overflow-style: none;
        &::-webkit-scrollbar {
            background-color: #dadada;
            width: 8px;
        }
        &::-webkit-scrollbar-thumb {
            background: #c4c4c4;
        }
        .qpaepTimeEditRSBItem{
            height: 30px;
            width: 1px;
        }
    }
}
</style>