<template>
     <qtDialogWrapper class="qtReplayBQDataPanel" dialogTitle="兵棋数据面板" v-if="treeData">
        <div class="qtPlotAnimationEditPlayChapterSetContent">
            <qtFlexScrollContainer>
                <el-tree ref="bqTree" :data="treeData" show-checkbox node-key="id" :props="defaultProps" default-expand-all :default-checked-keys="checkedIds"/>
            </qtFlexScrollContainer>
        </div>
        <div class="qtPlotAnimationEditPlayChapterSetFooter">
            <!-- <div class="qtPlotAnimationEditPlayChapterSetBtn" @click='showBQData'>显示</div> -->
            <div class="qtPlotAnimationEditPlayChapterSetBtn" @click='bqDataVisible'>确定</div>
            <div class="qtPlotAnimationEditPlayChapterSetBtn" @click="close">取消</div>
        </div>
     </qtDialogWrapper>
</template>
<script>

export default {
    props:["sectionData", "A", "E", "objId"],
    data(){
        return{
            treeData: null,
            playTime: 0,
            defaultProps:{
                children: 'children',
                label: 'label'
            },
            features: null,
            mapData: null,
            checkedIds: ["replayBQPanel"],
            currentShowIds: []
        }
    },
    watch:{
        sectionData(newV, oldV){
            if(!newV) return;
            this.initTreeData(newV);
        }
    },
    methods:{
        initTreeData(data){
            let objId = data.id;
            let mapData = this.A.getSectionData(objId);
            let showIds = [];
            if(mapData){
                 let overlays = [...mapData.values()] ;
                let features = [];
                overlays.forEach(feature => {
                    features.push({id:feature.attributes.id, label: feature.attributes.name});
                    if(this.currentShowIds.includes(feature.attributes.id)){
                        showIds.push(feature.attributes.id);
                    }
                    // if(feature.attributes.visible){
                    //     showIds.push(feature.attributes.id);
                    // }
                })
                this.treeData = [{
                    id: 'replayBQPanel',
                    label: '兵棋数据',
                    children: features
                }]
                if(showIds.length === overlays.length){
                    this.checkedIds = ["replayBQPanel"]
                }else{
                    this.checkedIds = showIds;
                }
            }
           
        },
        hideBQData(){
            let ids = this.$refs.bqTree.getCheckedKeys();
            // ids.forEach(id=> this.$refs.bqTree.setChecked(id, false, false));
            this.A.setBQDataHide(ids,this.sectionData.id);
        },
        bqDataVisible(){
            let ids = this.$refs.bqTree.getCheckedKeys();
            this.A.setBQDataVisible(ids, this.sectionData.id)
            this.A.createBQAction(this.sectionData, ids, this.playTime);
            this.close();
        },
        close(){
            this.treeData = null;
            this.$emit('close')
        }
    },
    mounted(){
        this.A.on('timeChange', time => {
            this.playTime = time
        })
        this.A.on('timeLineShowIds', ids =>{
           this.currentShowIds = ids;
           if(this.treeData && this.sectionData){
            this.initTreeData(this.sectionData)
           }
        })
    },
    destroyed(){
        this.treeData = null;
    }
}
</script>
<style lang="scss" scoped>
    .qtReplayBQDataPanel{
        width: 360px;
        .qtPlotAnimationEditPlayChapterSetContent{
            padding: 20px 20px 0 20px;
            background: #f3f3f3;
            display: flex;
            flex-direction: column;
            grid-gap: 10px;
            height: 600px;
        }
        .qtPlotAnimationEditPlayChapterSetFooter{
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin:  10px;
            .qtPlotAnimationEditPlayChapterSetBtn{
                text-align: center;
                padding: 6px 36px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }
    }
</style>
