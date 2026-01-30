<template>
    <div class="qtEventTopicPanelsWrapper">
        <!-- 外面的div目的是防止panel===null时qtEventTopicPanel组件占用内存 -->
        <div v-for="(panel,index) in panelList" :key="index">
            <qtEventTopicPanel v-show="panelShow" v-if="panel!==null" :ET="ET" :sort="index" :showPanel="panel">
                <template v-slot:btn-slot="slotProps">
                    <slot name="btn-slot" v-bind="slotProps"></slot>
                </template>
            </qtEventTopicPanel>
        </div>

       <qtEventTopicDialog :ET="ET" />
       <qtEventEditDialog :ET="ET" />
    </div>
</template>

<script>
import pluginsManager from '@p/js/manager'
import qtEventTopicPanel from "./qtEventTopicPanel.vue"
import qtEventEditDialog from '../qtEventTopic/qtEventEditDialog.vue'
import qtEventTopicDialog from '../qtEventTopic/qtEventTopicDialog.vue'

export default {
    name:'qtEventTopicPanels',
    props:["http","baseUrl","historyRequest","processId"],
    components:{ qtEventTopicDialog,qtEventTopicPanel,qtEventEditDialog },
    data(){
        return{
            panelShow:false,
            panelList:[true],
            // panelFoldShow:false,
        }
    },
    created(){
        this.ET = pluginsManager.addClass({ CLASS:'eventTopic', URLCONFIG: this.baseUrl,  REQUEST: this.http, })
        // this.TB = pluginsManager.addClass({  REQUEST:this.http,  URLCONFIG:this.baseUrl, CLASS:'toolbar' })
        this.ET.on('eventTopicPanelShowChange',e=>{  this.panelShow = e })
        this.ET.on('eventTopicPanelListChange',e=>{  this.panelList = e;  this.$forceUpdate() })
        // this.TB.on('panelVisibleChange',e=>{ this.panelFoldShow = !e })
        this.historyRequest && this.ET.setHistoryRequest(this.historyRequest)
        this.processId && this.ET.setProcessId(this.processId)
    },
    watch:{
        historyRequest(val){
            val && this.ET.setHistoryRequest(val)
        },
        processId(val){
            val && this.ET.setProcessId(val)
        }
    },
    mounted(){
        document.body.appendChild(this.$el)
    },
    methods:{
    }
}
</script>

<style lang="scss" scoped>
.qtEventTopicPanelsWrapper{
    position: absolute;
    top: 0;
    z-index: 1501;
}
</style>
