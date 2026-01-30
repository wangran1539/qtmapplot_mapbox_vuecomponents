<template>
    <div class="qtWrapper">
        <tsbhCheckbox v-model="testValue" @change="tt" :range="qwe" :reverse="true" />
    </div>
</template>

<script>

export default{
    data(){
        return{
            testValue:'a',
            qwe:[
            ]
        }
    },
    methods:{
        tt(){
            console.log(this.testValue)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtWrapper{
    width:100%;
    height: 100%;
    display: flex;
    overflow: hidden;
    .qwe{
        height: 30px;
    }
}
</style>