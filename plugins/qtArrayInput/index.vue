<template>
    <input class="qtTextInputContent" :value="JSON.stringify(value)" ref="qtTextInput" @blur="inputBlur" type="text" :placeholder="placeholder">
</template>

<script>
export default {
    name:'qtArrayInput',
    props: ['value','placeholder'],
    model: {
        prop: "value",
        event: "change",
    },
    methods:{
        inputBlur(){
            this.$emit('change',JSON.parse(this.$refs.qtTextInput.value))
        }
    }
}
</script>

<style lang="scss" scoped>
.qtTextInputContent{
    border: 1px solid #8e8e8e;
    border-radius: 6px;
    background: #fff;
    outline: none;
    padding-left: 8px;
}
</style>