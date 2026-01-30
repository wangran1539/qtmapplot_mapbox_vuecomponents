<template>
  <div class="qtImageAndVideoPrintWrapper">
    <qtTabs v-model="checkedName" :tabsList="tabsList" @change="changeIndex"/>
    <qtImagePrint v-show="checkedName=='Image'" :http='http' :baseUrl='baseUrl' :IV='IV'/>
    <qtFullScreenPrint v-show="checkedName==='fullScreen'"  :http='http' :baseUrl='baseUrl' :IV='IV'/>
    <qtVideoPrint v-show="checkedName=='video'" :http='http' :baseUrl='baseUrl' :IV='IV' :AE='AE'/>
  </div>
</template>

<script>
import qtImagePrint from './qtImagePrint.vue'
import qtVideoPrint from './qtVideoPrint.vue'
import qtFullScreenPrint from "./qtFullScreenPrint.vue";
import pluginsManager from "@p/js/manager";

export default {
    name:"qtPrint",
    components:{ qtImagePrint ,qtVideoPrint, qtFullScreenPrint},
    props:['http','baseUrl'],
    data(){
        return {
            checkedName:"Image",
            tabsList:[
                {label:"态势图像输出",name:"Image"},
                // {label:"全屏输出", name:"fullScreen"},
                {label:"态势视频输出",name:"video"}
            ]
        }
    },
    created(){
        this.IV = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "imageAndVideoPrint",
        });
        this.AE = pluginsManager.addClass({ 
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS:'animationEditPlay'
        })
    },
    methods:{
        changeIndex(name){
            this.checkedName = name
        }
    }
}
</script>

<style lang='scss' scpoed>
.qtImageAndVideoPrintWrapper{
    width: 100%;
    .qtTabs{
        font-size: 14px;
        .qtTabsContainer{
            width: 70%;
            margin: 0 auto;
            font-size: 16px;
            .qtTabsItem{
                width: fit-content;
            }
        }
    }
}
</style>