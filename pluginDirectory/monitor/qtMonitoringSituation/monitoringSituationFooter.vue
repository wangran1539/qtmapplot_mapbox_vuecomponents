<template>
    <div class="monitoringSituationFooter">
        <div class="monitoringSituationFooterList">
            <div class="monitoringSituationFooterItem" v-for="(item,index) in buttonList" :key="index" v-show="item.id !=='1872659473672192002'" :class="{'active':item.check }" @click="changStatu(item)">
                <div class="monitoringSituationFooterItemIcon" v-html="svgConfig[item.icon]"></div>
                <div class="monitoringSituationFooterItemName">{{item.name}}</div>
            </div>
        </div>
    </div> 
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
    props: ["http", "baseUrl","MST"],
    data(){
        return{
            svgConfig,
            buttonList:[],
            treeBindList:null,
        }
    },
    created () {
        // 项目使用，需要直接显示出按钮
        if (this.MST.footerButtonList.length) {
            this.buttonList = JSON.parse(JSON.stringify(this.MST.footerButtonList));
        }
        
        this.MST.on("footerButtonListChange", (e) => {
            this.buttonList = e
        });
        this.MST.on("treeBindListChange", (e) => {
            this.treeBindList = e
            this.buttonList.forEach(button => {
                const matchedNode = this.treeBindList.find(node => node.bind_id == button.id);
                if (matchedNode) {
                    button.check = true;
                }
            });
        });
    },
    methods:{
        changStatu(item){
            let nodes = [{ bind_id: item.id}]
            if(!item.check){
                if( item.name === "卫星轨道" || item.name === "卫星波束"){
                    if (!this.MST.checkDataList.length) {
                        this.$message.warning("请先勾选要操作的卫星!")
                        return
                    }
                }
                this.MST.JU.scene.bindNodesToScene(nodes,'monitoringSituation')
            }else{
                this.MST.JU.scene.unBindNodesToScene(nodes,'monitoringSituation')
                this.MST.changStatu(item,false)
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.monitoringSituationFooter{
    width: 100%;
    .monitoringSituationFooterList{
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        .monitoringSituationFooterItem{
            background: #e6e6e6;
            border: 1px solid #737373;
            border-radius: 6px;
            display: flex;
            justify-content: space-evenly;
            align-items: center;
            cursor: pointer;
            user-select: none;
            width: 32%;
            margin-bottom: 10px;
            font-size: 14px;
            .monitoringSituationFooterItemIcon{
                margin-top: 3px;
            }
        }
        .active{
            background: #d0eefe;
        }
    }

}
</style>