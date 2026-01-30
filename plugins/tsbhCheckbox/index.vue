<template>
    <div class="tsbhCheckbox" @click="checkChange">
        <div :class="`tsbhCheckboxInput checkBoxSize${size}`">
            <div class="tsbhCheckboxInputSelect">
                <span v-html="svgConfig.checkTrue" v-show="getCheckStatus()"></span>
                <span class='customCheckbox' v-show='isIndeterminate'></span>
            </div>
        </div>
        <div class="tsbhCheckboxLabel" v-if="label">
            {{ label }}
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {//复选框1
    name: 'tsbhCheckbox',
    props: ['label', 'value', 'size' ,'node', 'range', 'isIndeterminate'],
    // size:mini
    model: {
        prop: "value",
        event: "change",
    },
    data () {
        return {
            svgConfig,
            isCheck: true,
            valueCheckValueDict:{ 'true':true, 'false':false },
            checkValueValueDict:{ 'true':true, 'false':false },
        }
    },
    created(){
        if(this.range && this.range.length && this.range[0].hasOwnProperty('checkValue')){
            this.range.forEach(item=>{
                if([true,false].includes(item.value)){
                    this.valueCheckValueDict[''+item.value] = item.checkValue
                    this.checkValueValueDict[item.checkValue] = item.value
                }
            })
        }
    },
    methods: {
        getCheckStatus(){
            let returnValue = this.value
            if(this.valueCheckValueDict && this.checkValueValueDict){
                returnValue = this.checkValueValueDict[this.value]
            }
            return returnValue
        },
        checkChange () {
            let returnValue = !this.value
            if(this.valueCheckValueDict && this.checkValueValueDict){
                returnValue = !this.getCheckStatus()
                returnValue = this.valueCheckValueDict[''+returnValue]
            }
            this.$emit('change', returnValue)
            if(this.node){
                this.$emit('nodeCheckObj', this.node, returnValue)
            }
        }
    }

}
</script>

<style lang="scss" scoped>
.customCheckbox{
    position: relative;
    width: 12px;
    height: 2px;
    background-color: #000;
    display: inline-block;
    vertical-align: super;

}
.tsbhCheckbox {
  display: flex;
  height: 16px;
  align-items: center;
  cursor: pointer;
  user-select: none;
  .tsbhCheckboxInput {
    width: 14px;
    height: 14px;
    border: solid 1px #8e8e8e;
    box-sizing: border-box;
    position: relative;
    .tsbhCheckboxInputSelect {
      position: absolute;
      top: -3px;
      left: 0;
      font-size: 15px;
      font-weight: bold;
      width: 16px;
      height: 16px;
    }
  }
  .checkBoxSizemini {
    border-width: 1px;
    .tsbhCheckboxInputSelect {
      top: -3px;
    }
  }
  .tsbhCheckboxLabel {
    font-size: 15px;
    margin-left: 6px;
  }
}
</style>