<template>
<div class="gradientColorDialogWrapper">
    <!-- <div class="gradientColorDialogTitle">
        <div>样式模板</div>
        <qtSelect class="gradientColorDialogSelect"  :selectList="checkStyleColorItem.selectList"  />
    </div>
    <div class="gradientColorDialogBtn">另存为</div> -->
    <!-- <div class="gradientColorDialogLine"></div> -->
    <div class="gradientColorDialogSetBox">
        <div class="gradientColorDialogSetTitle">
            <div class="gradientColorDialogSetTitleText">颜色设置</div>
        </div>
        <div class="gradientColorDialogSetList">
            <div class="gradientColorDialogSetItem" v-for="(item,index) in colorData.scale" :key= index>
                <div class="gradientColorDialogSetItemLeft">
                    <div class="gradientColorDialogSetItemScale">{{item}} </div>
                    <div class="gradientColorDialogSetItemUnit">{{colorData.unit}}</div>
                </div>
                <qtColorEdit
                    class="gradientColorDialogSetItemColor"
                    ref="qtColorEdit"
                    v-model="colorList[index]"
                    :http="http"
                    :baseUrl="baseUrl"
                    :gradientColor="false"
                    :colorPicker="true"
                    :originalColor='colorList[index]'
                    tabsSelect="customSolidColor"
                    @change="colorChange(checkStyleColorItem)"
                    @colorPreview="colorPreview($event,checkStyleColorItem,index)"
                >
                </qtColorEdit>
            </div>
        </div>
    </div>
    <div class="gradientColorDialogOpacity">
        <div class="gradientColorDialogOpacityText">透明度</div>
        <qtNumberInput  
            class="gradientColorDialogOpacityNumInput"
            :maxNum="1"
            :minNum="0"
            :step=".1"
            v-model="opacity"
            @change="opacityChange"
        />
    </div>
    <div class="gradientColorDialogLine"></div>
    <div class="gradientColorDialogBtm">
        <div class="gradientColorDialogBtmBtn" @click="closeDia">确定</div>
        <div class="gradientColorDialogBtmBtn" @click="closeDia">取消</div>
    </div>
</div>
</template>
<script>
export default {
    props:["checkStyleColorItem","http", "baseUrl","CD"],
    data(){
        return{
            opacity:1 ,// 透明度
            colorData:null,
            colorList:null,
        }
    },
    created(){
        this.colorData = this.checkStyleColorItem.style[0]["$options"]
        this.colorList = this.CD.getItemColor(this.checkStyleColorItem.style[0])
    },
    methods:{
        getBackground(index){
            return `background:${this.checkStyleColorItem.color[index]}` 
        },
        colorPreview(e,item,index){
            this.CD.gradientColorChange(item,index,e)
        },
        colorChange(item){
            this.CD.gradientColorChange(item)
        },
        opacityChange(){
            this.CD.gradientColorChange(this.checkStyleColorItem,null,null,this.opacity)
        },
        closeDia(){
            this.$emit("closeDia")
        },
      
    }
};
</script>

<style lang="scss" scoped>
.gradientColorDialogWrapper {
    width: 180px;
    padding: 20px;
    .gradientColorDialogTitle{
        display: flex;
        height: 30px;
        align-items: center;
        font-size: 16px;
        font-weight: 600;
        .gradientColorDialogSelect{
            flex: 1;
            margin-left: 20px;
            height: 30px;
        }
    }
    .gradientColorDialogBtn{
        border: 1px solid #333;    
        border-radius: 5px;
        width: 165px;
        height: 28px;
        text-align: center;
        line-height: 28px;
        margin-top: 20px;
        margin-left: 85px;
    }
    .gradientColorDialogLine{
        margin: 10px 0;
        border-top: 1px solid #333;
    }
    .gradientColorDialogSetBox{
        .gradientColorDialogSetTitle{
            display: flex;
            justify-content: space-between;
            font-size: 16px;
            font-weight: 600;
        }
        .gradientColorDialogSetList{
            .gradientColorDialogSetItem{
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-top: 10px;
                .gradientColorDialogSetItemLeft{
                
                    display: flex;
                    align-items: center;
                }
                .gradientColorDialogSetItemColor{
                    width: 20px;
                    height: 20px;
                }
            }
        }
    }
    .gradientColorDialogOpacity{
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 16px;
        font-weight: 600;
        height: 30px;
        margin-top: 20px;
        .gradientColorDialogOpacityNumInput{
            width: 50%;
            height: 30px;
        }
    }
    .gradientColorDialogBtm{
        display: flex;
        width: 100%;
        align-items: center;
        justify-content: space-around;
        .gradientColorDialogBtmBtn{
            border: 1px solid #333;    
            border-radius: 5px;
            width: 45%;
            height: 28px;
            text-align: center;
            line-height: 28px;
            cursor: pointer;
        }
    }
 
}
</style>
