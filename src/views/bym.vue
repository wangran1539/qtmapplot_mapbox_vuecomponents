<template>
<div class="bymWrapper">
    <!-- <qtMonitoringTable>
    </qtMonitoringTable>
    <div>
    </div>
    <qtTxcjSystemsManagement>
    </qtTxcjSystemsManagement> -->
    <qtAI/>
</div>

</template>

<script>
// import  qtMonitoringTable  from "../../plugins/qtMonitoringTable";
// import qtTxcjSystemsManagement  from "../../plugins/qtTxcjSystemsManagement";
import qtAI from "../../plugins/qtToolTabs/components/aiChat.vue";
export default {
    components:{
        // qtMonitoringTable,
        // qtTxcjSystemsManagement
        qtAI
    }

}
</script>

<style lang="scss" scoped>
.bymWrapper{
    width: 100%;
    height: 100%;
}
</style>