<template>
    <div class="plotInfoControlPointsTreeNode" v-if="isCP()">
        <!-- Array.isArray(asd[0]) -->
        <div class="plotInfoControlPointsTreeNodeName">
            点{{ indexs.join('-') }}
        </div>
        <qtTextInput class="plotInfoControlPointsTreeNodeContent" v-model="copyCP" @keydownEnter="saveControlPoints"/>
    </div>
    <div v-else>
        <plotInfoControlPoints v-for="(item,index) in controlPoints" :key="index" :controlPoints="item" @save="save" :indexs="[...indexs,index]" :PA="PA" :type="type" />
    </div>
</template>

<script>
export default {
    name:'plotInfoControlPoints',
    props:['controlPoints', 'indexs', 'PA', 'type'],
    data(){
        return{
            copyCP:[]
        }
    },
    watch:{
        controlPoints(){
            this.refreshCP()
        },
        type(){
            this.refreshCP()
        }
    },
    created(){
        this.refreshCP()
    },
    methods:{
        refreshCP(){
            // 转换显示形式
            let copyCP = JSON.parse(JSON.stringify(this.controlPoints))
            if(this.type === 'dms'){
                if(this.isCP())copyCP = copyCP.map(v=>this.PA.U.dToDms(v))
            }
            this.copyCP = copyCP
        },
        isCP(){
            return !Array.isArray(this.controlPoints[0])
        },
        saveControlPoints(){
            let returnValue = this.copyCP.split(',')
            if(this.type === 'dms'){
                returnValue = returnValue.map(v=>this.PA.U.dmsToD(v))
            }
            this.save({ value:returnValue.map(v=>+v), indexs:this.indexs })
        },
        save(param){
            this.$emit('save',param)
        }
    }
}
</script>

<style lang="scss" scoped>
.plotInfoControlPointsTreeNode{
    display: flex;
    width: 100%;
    height: 30px;
    margin-top: 10px;
    .plotInfoControlPointsTreeNodeName{
        width: 14%;
        display: flex;
        align-items: center;
    }
    .plotInfoControlPointsTreeNodeContent{
        flex: 1;
    }
}
</style>