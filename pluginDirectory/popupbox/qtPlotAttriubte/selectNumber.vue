<template>
    <div class="qtPlotAttriubteSelectNumberContainer">
        <qtSelect class="qtPlotAttriubteSelectNumberS" v-model="selectValue" :selectList="selectList" @selectChange="selectChange" />
        <qtNumberInput class="qtPlotAttriubteSelectNumberN" v-model="numberValue" @input="numberChange(true)" :step="step" ref="numberInput" @focus="inputFocus"/>
    </div>
</template>

<script>
export default {
    props:{
        step: { type: Number, default: () => { return 1 } },
        value: { type: Number, default: () => { return 0 } },
    },
    model: { prop: "value", event: "change" },
    data(){
        return{
            numberValue:0,
            selectValue:100,
            selectList:[
                { "label": "太空", "value": 18000 },
                { "label": "高空", "value": 11000 },
                { "label": "中空", "value": 6000 },
                { "label": "低空", "value": 2200 },
                { "label": "超低空", "value": 800 },
                { "label": "地海面", "value": 0 },
                { "label": "海下", "value": -100 }
            ],
            timer:'',
        }
    },
    watch:{
        value(){
            this.refreshValue()
        }
    },
    mounted(){
        this.refreshValue()
    },
    methods:{
        refreshValue(){
            this.numberValue = this.value
            this.numberChange()
        },
        selectChange(){
            this.numberValue = this.selectValue
            this.emitChange()
        },
        numberChange(){
            let returnSelectValue = this.selectList[this.selectList.length-1].value
            if(this.selectList[0].value > this.selectList[this.selectList.length-1].value){
                for(let i=0;i<this.selectList.length;i++){
                    if(this.numberValue >= this.selectList[i].value){
                        returnSelectValue = this.selectList[i].value
                        break
                    }
                }
            }else if(this.selectList[0].value < this.selectList[this.selectList.length-1].value){
                for(let i=this.selectList.length-1;i>=0;i--){
                    if(this.numberValue >= this.selectList[i].value){
                        returnSelectValue = this.selectList[i].value
                        break
                    }
                }
            }
            this.selectValue = returnSelectValue
            this.emitChange()
        },
        inputFocus(){
            this.$refs.numberInput.changeScoFn = (e)=>{
              clearTimeout(this.timer)
              if(e.wheelDelta > 0){
                this.$refs.numberInput.numberInputAddClick()
              }else{
                this.$refs.numberInput.numberInputReduceClick()
              }
              let that = this;
              this.timer = setTimeout(()=>{
                that.$parent.$refs.selectNumber.$refs.numberInput.$refs.nmberInputIndex.focus()
              },500)
            }
        },
        emitChange(){
            if(this.value !== this.numberValue)this.$emit('change', this.numberValue)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotAttriubteSelectNumberContainer{
    display: flex;
    .qtPlotAttriubteSelectNumberS{
        margin-right: 10px;
        flex: 1;
        height: 100%;
    }
    .qtPlotAttriubteSelectNumberN{
        flex: 1;
        height: 100%;
    }
}
</style>