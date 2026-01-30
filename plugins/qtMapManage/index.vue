<template>
    <div class="qtMapManageWrapper">
        <qtMapManageMapView :http="http" :baseUrl="baseUrl" />
    </div>
</template>

<script>
import qtMapManageMapView from './mapView.vue'

export default {
    name:'qtMapManage',
    props:['http','baseUrl'],
    components:{ qtMapManageMapView }
}
</script>

<style lang="scss" scoped>
.qtMapManageWrapper{
    width: 100%;
    height: 100%;
    background: #f3f3f3;
}
</style>