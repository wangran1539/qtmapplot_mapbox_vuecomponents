<template>
    <div class="qtMonitorWarnWrapper">
        <waringInfo :http="http" :baseUrl="baseUrl" :MW='MW'  :RM='RM' :CC="CC"/>
        <warningRules :http="http" :baseUrl="baseUrl"  :MW='MW' :RM='RM' :CC="CC"/>
    </div>
</template>

<script>
import pluginsManager from "@p/js/manager";
import waringInfo from "./components/warningInfo.vue";
import warningRules from "./components/warningRules.vue";

export default {
    name: "qtMonitorWarn",
    props: ["http", "baseUrl"],
    components: {
        waringInfo,
        warningRules,
    },
    created(){
        this.MW = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "monitorWarning",
        });
        this.RM=pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "regionManage",
        });
        this.CC = pluginsManager.addClass({
            REQUEST:this.http, 
            URLCONFIG:this.baseUrl,
            CLASS:'countryColorAdmin'
        })
    },
};
</script>

<style lang='scss' scoped>
.qtMonitorWarnWrapper {
    width: 100%;
    height: 100%;
}
</style>