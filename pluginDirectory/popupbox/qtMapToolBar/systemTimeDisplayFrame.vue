<template>
    <div class="systemTimeDisplayFrame" ref="systemTimeDisplayFrame" @mousedown="headerMouseDown">
        <!-- <div class="systemTimeDisplayFrameHeader" @mousedown="headerMouseDown">
            <div class="point"></div>
            <div class="point"></div>
            <div class="point"></div>
            <div class="point"></div>
        </div>   -->
        <div class="systemTimeDisplayFrameContent" @click="popupControlFlag = !popupControlFlag">
            <!-- {{timeChange(time)}} -->
            <span v-html="timeChange(time)" class="timeText"></span>
            <!-- <div class="systemTimeDisplayFrameIcon" @click="isShowTimeFormat=!isShowTimeFormat" v-html="isShowTimeFormat?svgConfig.systemTimeConfigHighlight:svgConfig.systemTimeConfig"></div> -->
        </div>
        <div class="popupControl" v-show="popupControlFlag">
            <div v-html="svgConfig.qtNavTimeClose" class="iconItem" @click="close"></div>
            <div v-html="svgConfig.qtNavTimeOpen" class="iconItem" @click="openChange" style="margin-top:2px"></div>
        </div>
        <!-- <div class="systemTimeDisplayFormatList" v-show="isShowTimeFormat">
            <span>调整时间显示</span>
            <div v-for="(item,index) in systemTimeDisplayFormatList" :key="index">
                <qtRadio 
                :label="item.label"
                :radioKey="item.value" 
                v-model="systemTimeDisplayFormat"/>
            </div>
            <div class="systemTimeDisplayFormatListTail"></div>
        </div> -->
        <div class="systemTimeDisplayFormatListNew" v-show="popupControlFlag && isShowTimeFormat">
            <span>调整时间显示</span>
            <div class="systemTimeLiBox">
                <div class="systemTimeLi" v-for="(item,index) in systemDisplayFormatList" :key="index"
                    :style="item.disable ? `cursor: not-allowed;` : ''">
                    <qtCheckBox  v-model="item.check"
                                :style="item.disable ? `pointer-events: none;` : ''"
                                :label="item.label"
                                @change="checkChangeMethod($event,item,index)">
                    </qtCheckBox>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import svgConfig from '@p/svgConfig'

export default {
    name:'systemTimeDisplayFrame',
    props:['http','baseUrl',"time"],
    data(){
        return{
            disx:0,
            disy:0,
            svgConfig,
            isOver:false,
            isShowTimeFormat:false,
            systemTimeDisplayFormat:"[]",
            // systemTimeDisplayFormatList:[
            //     {
            //         label:`年/月/日 小时/分钟/秒`,
            //         value:"[]",
            //     },
            //     {
            //         label:`年/月/日 小时/分钟`,
            //         value:"[5]",
            //     },
            //     {
            //         label:`月/日 小时/分钟/秒`,
            //         value:"[0]",
            //     },
            //     {
            //         label:`月/日 小时/分钟`,
            //         value:"[0,5]",
            //     },
            //     {
            //         label:`小时/分钟/秒`,
            //         value:"[0,1,2]",
            //     },
            //     {
            //         label:`小时/分钟`,
            //         value:"[0,1,2,5]",
            //     },
            // ],
            systemDisplayFormatList:[
                {label:'年',check:true,disable:false},
                {label:'月',check:true,disable:false},
                {label:'日',check:true,disable:false},
                {label:'时',check:true,disable:false},
                {label:'分',check:true,disable:false},
                {label:'秒',check:true,disable:false}
            ],
            popupControlFlag:false
        }
    },
    methods:{
        openChange(){
            this.isShowTimeFormat = !this.isShowTimeFormat
        },
        close(){
            this.$emit('close')
        },
        checkChangeMethod(e,item,index){
            this.systemDisplayFormatList.forEach((ite,ind)=>{
                if((this.systemDisplayFormatList[ind -1] && this.systemDisplayFormatList[ind -1].check )||
                   (this.systemDisplayFormatList[ind +1] && this.systemDisplayFormatList[ind +1].check ) ||
                   index === ind
                ){
                    ite.disable = false
                }else{
                    ite.disable = true
                }
            })
            let getCheck = this.systemDisplayFormatList.filter(r=>r.check===true)
            if(getCheck.length >2){
                getCheck.forEach((ite,ind)=>{
                    if(ind === 0 || ind === getCheck.length-1){
                        ite.disable = false
                    }else{
                        ite.disable = true
                    }
                })
            } else if(getCheck.length === 0 ){
                this.systemDisplayFormatList.forEach(ite=>{
                    ite.disable = false
                })
            }
        },
        headerMouseDown(e){
            // this.disx = e.pageX - this.$refs.systemTimeDisplayFrame.offsetLeft;
            // this.disy = e.pageY - this.$refs.systemTimeDisplayFrame.offsetTop;
            this.disx = e.pageX - this.getElementLeft(this.$refs.systemTimeDisplayFrame)
            this.disy = e.pageY - this.getElementTop(this.$refs.systemTimeDisplayFrame)
            if (e.preventDefault) {
                e.preventDefault();
            } else {
                e.returnValue = false; // 解决快速频繁拖动滞后问题
            }
            document.addEventListener('mousemove',this.headerMouseMove)
            document.addEventListener('mouseup',this.headerMouseUp)
        },
        headerMouseMove(e){
            // 鼠标位置-鼠标相对元素位置=元素位置
            let left = e.clientX - this.disx;
            let top = e.clientY - this.disy;
            // 限制拖拽范围不超出可视区
            if (left <= 35) {
                left = 35; // 设置成5,离边缘不要太近
            } else if ( left > document.documentElement.clientWidth - this.$refs.systemTimeDisplayFrame.clientWidth ) {
                // document.documentElement.clientWidth屏幕可视区宽度
                left = document.documentElement.clientWidth - this.$refs.systemTimeDisplayFrame.clientWidth - 5;
            }
            if (top <= 0) {
                top = 5;
            } else if ( top > document.documentElement.clientHeight - this.$refs.systemTimeDisplayFrame.clientHeight ) {
                top = document.documentElement.clientHeight - this.$refs.systemTimeDisplayFrame.clientHeight - 5;
            }
            if(top > 955){
              this.isOver = true
            }else{
              this.isOver = false
            }
            this.$refs.systemTimeDisplayFrame.style.position = 'fixed'
            this.$refs.systemTimeDisplayFrame.style.left = `${left}px`
            this.$refs.systemTimeDisplayFrame.style.top = `${top}px`
            this.$refs.systemTimeDisplayFrame.style.right = `unset`
            this.$refs.systemTimeDisplayFrame.style.bottom = `unset`
        },
        headerMouseUp(){
            document.removeEventListener('mousemove',this.headerMouseMove)
            document.removeEventListener('mouseup',this.headerMouseUp)
        },
        getElementTop(elem){
            var elemTop=elem.offsetTop;
            elem=elem.offsetParent;
            while(elem!=null){
                elemTop+=elem.offsetTop
                elem=elem.offsetParent
            }
            return elemTop
        },
        getElementLeft(elem){
            var elemLeft=elem.offsetLeft;
            elem=elem.offsetParent;
            while(elem!=null){
                elemLeft+=elem.offsetLeft
                elem=elem.offsetParent
            }
            return elemLeft
        },
        timeChange(time){
            let timeSplitList= time.split(/\/|:| /)
            JSON.parse(this.systemTimeDisplayFormat).forEach(i => {
                timeSplitList.splice(i,1,"")
            });
            let timestr=""
            timeSplitList = timeSplitList.filter(r=>r)

            let nyrIndex,sfmIndex
            nyrIndex = [this.systemDisplayFormatList[0],this.systemDisplayFormatList[1],this.systemDisplayFormatList[2]].filter(r=>r.check).length
            sfmIndex = [this.systemDisplayFormatList[3],this.systemDisplayFormatList[4],this.systemDisplayFormatList[5]].filter(r=>r.check).length
            
            timeSplitList.forEach((t,i)=>{
                if(this.systemDisplayFormatList[i].check){
                    if(i===3){
                        timestr+=`&nbsp;&nbsp;`
                    }
                    if(t){
                        timestr+=t
                        if(i===0||i===1)timestr+="/"
                        if(i===4||i===3)timestr+=":"
                    }
                    if(i <3 && nyrIndex === 1){
                        timestr+= `<span style='font-size:14px'>${this.systemDisplayFormatList[i].label}</span>`
                    }else if(i >=3 && sfmIndex === 1){
                        timestr+= `<span style='font-size:14px'>${this.systemDisplayFormatList[i].label}</span>`
                    }
                }
            })
            if(timestr[0] === '/' || timestr[0] === ':'){
                timestr = timestr.slice(1)
            }else if(timestr[timestr.length-1] === '/' || timestr[timestr.length-1] === ':'){
                timestr = timestr.slice(0,timestr.length-1)
            }
            timestr = timestr.replace('/<span','<span')
            timestr = timestr.replace(':<span','<span')
            return timestr
        },
    }
}
</script>

<style lang="scss" scoped>
.systemTimeDisplayFrame{
    .treeRightMenuHideInput {
        position: fixed;
        width: 0px;
        height: 0px;
        overflow: hidden;
        max-width: 0px;
        max-height: 0px;
        border: 0;
        left: -100%;
        top: -100%;
    }
    display: flex;
    border: 2px solid #fff;
    position: fixed;
    top: 10px;
    right:50% ;
    background: #c5e0f3;
    height: 42px;
    border-radius: 10px;
    cursor: pointer;
    user-select: none;
    .systemTimeDisplayFrameHeader{
        height: 50px;
        width: 16px;
        // background: #e9ecef;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        align-items: center;
        padding: 6px 0;
        box-sizing: border-box;
        .point{
            width: 3px;
            height: 3px;
            border-radius: 50%;
            background: #898989;
        }
    }
    .systemTimeDisplayFrameContent{
        flex: 1;
        // background: rgba(243,243,243,0.6);
        padding: 0 10px;
        display: flex;
        align-items: center;
        .systemTimeDisplayFrameIcon{
            width: 20px;
            height: 20px;
            cursor: pointer;
            position: relative;
            top: -8px;
        }
        .timeText{
            font-size: 20px;
            font-family: 'arial';
            // margin-right: 10px;
        }
    }
    .popupControl{
        position: absolute;
        width: 30px;
        top: 0;
        right: -32px;
        display: flex;
        flex-direction: column;
        .iconItem{
            // display: flex;
            // justify-content: center;
            // align-items: center;
            width: 18px;
            height: 18px;
            ::v-deep svg{
                width: 100%;
                height: 100%;
            }
        }
    }
    .systemTimeDisplayFormatListNew{
        position: absolute;
        width: 160px;
        top: calc(100% + 5px);
        right: 0;
        display: flex;
        flex-direction: column;
        background: #f0f3f5;
        border: 1px solid #aeacad;
        padding: 10px;
        border-radius: 5px;
        box-shadow: 0 2px 2px rgb(0 0 0 / 22%);
        grid-gap: 10px;
        color: #838383;
        font-size: 14px;
        .systemTimeLiBox{
            display: flex;
            flex-wrap: wrap;
            .systemTimeLi{
                width: calc((100% - 0px) / 3);
                margin-bottom: 10px;
            }
        }
    }
    .systemTimeDisplayFormatList{
        position: absolute;
        top: calc(100% + 20px);
        left: 0;
        display: flex;
        flex-direction: column;
        background: #f3f7f9;
        padding: 14px;
        border-radius: 8px;
        box-shadow: 0 2px 2px rgb(0 0 0 / 22%);
        grid-gap: 10px;
        .systemTimeDisplayFormatListTail{
            width: 20px;
            height: 20px;
            position: absolute;
            right: 50%;
            top: -10px;
            background: #f3f7f9;
            transform: rotate(45deg);
        }

    }
}
</style>