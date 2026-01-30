<template>
    <div class="qtMapAdminMapProModeContainer">
        <div class="qtMapAdminMapProModeTitle">
            投影模式
        </div>
        <div class="qtMapAdminMapProModeList">
            <div class="qtMapAdminMapProModeItem" v-for="(item,index) in mapProModeOption" :key="index" @click="changeMapModel(item.label)">
                <div class="qtMapProModeItemSelectIcon" :class="{MapProModeItemSelectImgActive:isActive==item.label}"  v-html="svgConfig[item.url]"></div>
                <div class="qtMapProModeItemName">{{item.label}}</div>
            </div>
        </div>
    </div>
</template>
 
<script>
import svgConfig from "@p/svgConfig";

export default {
    props: ['MA'],
    data(){
        return{
            svgConfig,
            mapProModeOption:[],
            isActive:"墨卡托",
        }
    },
    created(){
        this.MA.on('proModeStyle',e=>{ this.isActive = e })
        this.MA.on('getMapProModeOptionList',e=>{ this.mapProModeOption = e })
    },
    mounted(){
        // this.MA.getLastMapInfo()
    },
    methods: {
        changeMapModel(data){
          // this.MA.changeMapModel(data)
          this.MA.changeMapModel(data)
          this.MA.changeGetUserStyleData({projectionMode:data})
        },
    },
};
</script>

<style lang="scss" scoped>
.qtMapAdminMapProModeContainer{
    width: 100%;
    display: flex;
    flex-direction: column;
    margin-top: 20px;
    .qtMapAdminMapProModeTitle {
        color: #3074b0;
        font-weight: bold;
    }
    .qtMapAdminMapProModeList{
        margin-top: 10px;
        display: grid;
        grid-gap: 10px;
        grid-template-columns: 1fr 1fr 1fr 1fr;
        padding: 0 20px;
        margin-left:20px;
        .qtMapAdminMapProModeItem{
            width: 60px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            user-select: none;
            .qtMapProModeItemSelectIcon {
                border: 2px solid #b3afaf;
                width: 50px;
                height: 50px;
                box-sizing: border-box;
                border-radius: 10px;
                // background: rgba(25, 103, 206, 0.589);
                display: flex;
                justify-content: center;
                align-items: center;
                ::v-deep svg{
                    width: 80%;
                    height: 80%;
                }
            }
            .MapProModeItemSelectImgActive {
                border: 2px solid #005aff;
            }
            .qtMapProModeItemName {
                width: 60px;
                font-size: 14px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                text-align: center;
            }
        }
    }
}
</style>
