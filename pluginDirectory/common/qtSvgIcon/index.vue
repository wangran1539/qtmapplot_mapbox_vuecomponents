<template>
    <div class="qtSvgIcon" v-html="svgConfig[iconName]"></div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
    name:'qtSvgIcon',
    props:['iconName'],
    data(){
        return{
            svgConfig
        }
    }
}
</script>

<style lang="scss" scoped>
.qtSvgIcon{
    display: flex;
    align-items: center;
    justify-content: center;
    ::v-deep svg{
        width: 100%;
        height: 100%;
    }
}
</style>