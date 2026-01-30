<template>
   <qtDialogWrapper class="timeLineAllAnimationMovementWrapper" dialogTitle="整体移动" v-if="timeLineItem&&timeLineItem.type==='allMove'">
        <div class="timeLineAllAnimationMovementContainer">
            <div class="timeLineAllAnimationMovementItem">
                <label class="timeLineAllAnimationMovementItemLabel">移动方向</label> 
                <div class="timeLineAllAnimationMovementItemInputContainer">
                    <qtSelect v-model="moveDirection" class="timeLineAllAnimationMovementItemInput" :selectList="derectionList"/>
                </div>
            </div>
            <div class="timeLineAllAnimationMovementItem">
                <label class="timeLineAllAnimationMovementItemLabel">移动方向</label> 
                <div class="timeLineAllAnimationMovementItemInputContainer">
                    <qtTimeInput class="timeLineAllAnimationMovementItemInput" v-model="movelapsedTime" :pattern="`{h}:{i}:{s}`" />
                </div>
            </div>
            <div class="timeLineAllAnimationMovementBtnContainer">
                <div class="timeLineAllAnimationMovementBtn" @click="save">确定</div>
                <div class="timeLineAllAnimationMovementBtn" @click="close">取消</div> 
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>
export default {
    props:['timeLineItem','A','playTime'],
    data(){
        return{
            moveDirection:1,
            movelapsedTime:0,
            derectionList:[
                { label:"向前", value:0 },
                { label:"向后", value:1 },
            ]
        }
    },
    methods:{
        save(){
            let data = {
                chapterId:this.A.chapterId,
                currentTime:this.playTime,
                direction:this.moveDirection,
                intervalTime:this.movelapsedTime
            }
            this.A.H.timeLineAllMoveAfterAnimation(data).then(res=>{
                if(res.data.code===200){
                    this.A.refreshChapter()
                }
            })
        },
        close(){
            this.$emit("close")
        }
    }

}
</script>

<style lang='scss' scoped>
.timeLineAllAnimationMovementWrapper{
    width: 320px;
    .timeLineAllAnimationMovementContainer{
        padding: 30px;
        background: #f3f3f3;
        display: flex;
        flex-direction: column;
        grid-gap: 14px;
        .timeLineAllAnimationMovementItem{
            display: flex;
            grid-gap: 10px;
            .timeLineAllAnimationMovementItemLabel{
                line-height: 30px;
            }
            .timeLineAllAnimationMovementItemInputContainer{
                flex: 1;
                height: 30px;
                .timeLineAllAnimationMovementItemInput{
                    height: 100%;
                }
            }
        }
        .timeLineAllAnimationMovementBtnContainer {
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            .timeLineAllAnimationMovementBtn {
                text-align: center;
                padding: 6px 36px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }
    }
}


</style>
