<template>
  <div class="qtGradientColorWrapper" >
    <div class="qtGradientColorSwitchList" v-show="switchShow">
        <div class="qtGradientColorSwitchItem" v-for="(item,index) in switchList" :key="index">
            <div>{{item.name}}</div>
            <qtSwitch  height="15" v-model="item.value" @change="changeAnimations($event,item)" />
        </div>
    </div>
    <div class="qtGradientColorContainer">
        <div class="qtGradientColorUnit">单位:{{styleData.unit}}</div>
        <div class="qtGradientColorList"></div>
        <div class="qtGradientColorNumber"  >
            <div class="qtGradientColorNumberItem" v-for="(ietm,index) in styleData.scale" :key="index">
                {{ietm}}
            </div>
        </div>
        <div class="qtGradientColorIcon" v-html="svgConfig.editor" @click="diaChange"></div>
    </div>
</div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
    props: {
        colors: {
            type: Array,
            required: true,
            validator: value => value.length > 0
        },
        colorShowItem:{
            type:Object,
            default: {},
        },
        CD:{
            type:Object,
            default: {},
        }
    },
    data(){
        return{
            switchList:[
                 {
                    name:"粒子动画",
                    value:true,
                }
            ],
            svgConfig,
            styleData:{},
            switchShow:null,
        }
    },
    computed: {
        colorWidth() {
            return  `linear-gradient(to right ,  ${this.colors.join(', ')})`
        }
    },
    created(){
        this.styleData = this.colorShowItem.style[0]["$options"]
        this.CD.on('switchStatuChange',e =>{
            this.switchList[0].value = e
        })
        if(this.colorShowItem["style"][0]["$vars"]["particle-visibility"]){
            this.switchShow = true
        }else{
            this.switchShow = false
        }      
    },
    methods:{
        diaChange(){
            this.$emit("diaStatuChange")
        },
        changeAnimations(e,item){
            item.value = e
            if(item.name === "粒子动画"){
                this.CD.MHStyleChange(item)
            }
        }
    }
};
</script>

<style lang="scss" scoped>
.qtGradientColorWrapper {
    .qtGradientColorSwitchList{
        display: flex;
        align-items: center;
        justify-content: end;
        text-align: right;
        margin-bottom: 10px;
        .qtGradientColorSwitchItem{
            display: flex;
            align-items: center;
            justify-content: space-around;
            div{
                margin-right: 5px;
                color: #333;
                font-size: 16px;
                font-weight: 600;
            }
        }
    }
   
    .qtGradientColorContainer{
        height: 26px; 
        width: 480px; 
        border-radius: 20px;
        overflow: hidden;
        display: flex;
        align-items: center;
        position: relative;
        background: #ffffff;
        .qtGradientColorList {
            position: absolute;
            height: 90%;
            width: 75%;
            border-radius: 18px;
            background-image:v-bind(colorWidth);
            left:85px;
        }
        .qtGradientColorUnit{
            font-size: 12px;
            margin-left:15px;
        }
        .qtGradientColorNumber{
            position: absolute;
            left:85px;
            width: 75%;
            height: 90%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 10px;
            .qtGradientColorNumberItem{
                width: 10%;
                height: 100%;
                text-align: center;
                color: #ffffff;
                line-height:calc(26px * 0.9);
            }
        }
        .qtGradientColorIcon{
            position: absolute;
            right: 10px;
        }

    }
 
}
</style>
