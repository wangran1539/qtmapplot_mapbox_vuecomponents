<template>
    <div class="qtMapAdminMapStyleContainer">
        <div class="qtMapAdminMapStyleTitle">
            地图样式
        </div>
        <div>
            <div class="qtMapAdminMapStyleList" @mouseenter="mapstyleSelectEnter" @mouseleave="mapstyleSelectLeave">
                <div class="qtMapAdminMapStyleListBox">
                    <div class="qtMapAdminMapStyleItem"  
                        v-for="(item,index) in allMapStyleList.slice(0,4)" 
                        :key="index"
                        @click='clickChangeMapStyle(item,index)'>
                        <img class="qtMapAdminMapStyleSelectItemIcon" :class="{'isActive':isActive === item.id}" :src="baseUrl.mapImgUrl + item.picPath" alt="">
                        <div class="qtMapAdminMapStyleItemName">{{item.name}}</div>
                    </div>
                </div>
                <div class="allMapStyleListSelectOpenIcon"></div>
                <div class="qtMapAdminAllMapStyleList" v-show="allMapStyleShow">
                    <div class="qtMapAdminMapStyleItem" 
                        v-for="(item,index) in allMapStyleList" 
                        :key="index" 
                        @click='clickChangeMapStyle(item,index)'
                    >
                        <img class="qtMapAdminMapStyleSelectItemIcon" :class="{'isActive':isActive === item.id}" :src="baseUrl.mapImgUrl + item.picPath" alt="">
                        <div class="qtMapAdminMapStyleItemName">{{item.name}}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
 
<script>
export default {
    props: ["baseUrl","MA",],
    data(){
        return{
            allMapStyleList:[],
            allMapStyleShow:false,
            isActive:-1,
        }
    },
    created(){
        this.MA.on('isActiveChange',e=>{ this.isActive = e })
        this.MA.on('getAllMapStyleList',e=>{ this.allMapStyleList = e })
    },
    mounted(){
        // this.MA.getMapStyleList()
    },
    methods: {
        //移入移出控制所有样式弹框显隐
        mapstyleSelectEnter(){
            clearTimeout(this.hoverTimeOut)
            this.allMapStyleShow = true
        },
        mapstyleSelectLeave(){
            this.hoverTimeOut = setTimeout(()=>{
                this.allMapStyleShow = false
            },1000)
        },
        clickChangeMapStyle(data,index){
            this.MA.changeMapStyleClick(data,index)
        }
    },
};
</script>

<style lang="scss" scoped>
.qtMapAdminMapStyleContainer{
    width: 100%;
    display: flex;
    flex-direction: column;
    .qtMapAdminMapStyleTitle {
        color: #3074b0;
        font-weight: bold;
    }
    .qtMapAdminMapStyleList{
        border: 1px solid #909090;
        margin-top: 10px;
        display: flex;
        align-content: center;
        justify-content: space-between;
        height: 80px;
        background: #fff;
        position: relative;
        margin-left: 20px;
        .qtMapAdminMapStyleListBox{
            flex: 1;
            display: grid;
            grid-gap: 10px;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            padding: 0 20px;
            .qtMapAdminMapStyleItem{
                width: 60px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                justify-self: center;
                cursor: pointer;
                user-select: none;
                .qtMapAdminMapStyleSelectItemIcon {
                    width: 50px;
                    height: 50px;
                    border: 2px solid #f3f3f3;
                    box-sizing: border-box;
                    border-radius: 10px;
                }
                .isActive{
                    border: 2px solid #005aff;
                }
                .qtMapAdminMapStyleItemName {
                    width: 60px;
                    font-size: 14px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    text-align: center;
                }
            }
          
        }
        .allMapStyleListSelectOpenIcon {
            width: 15px;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            background: #ececec;
            cursor: pointer;
            user-select: none;
            &::after {
                content: "";
                width: 7px;
                height: 7px;
                border-top: 1px solid #0b0b0b;
                border-right: 1px solid #0b0b0b;
                transform: rotate(45deg);
                margin-left: -4px;
                cursor: pointer;
                user-select: none;
            }
        }
        .qtMapAdminAllMapStyleList{
            position: absolute;
            left: 100%;
            border: 1px solid #909090;
            padding: 10px 20px;
            background: #fff;
            top: -1px;
            display: grid;
            grid-gap: 10px;
            grid-template-columns: 1fr 1fr 1fr;
            width: 220px;
            .qtMapAdminMapStyleItem{
                width: 60px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                justify-self: center;
                cursor: pointer;
                user-select: none;
                margin-left: 5px;
                .qtMapAdminMapStyleSelectItemIcon {
                        width: 50px;
                        height: 50px;
                        border: 2px solid #f3f3f3;
                        box-sizing: border-box;
                        border-radius: 10px;
                }
                .isActive{
                    border: 2px solid #005aff;
                }
                .qtMapAdminMapStyleItemName {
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
}
::-webkit-scrollbar-thumb {
    background-color: rgba(144, 147, 153, 0.5);
    background-clip: padding-box;
    min-height: 28px;
    transition: background-color 0.3s;
    cursor: pointer;
}
::-webkit-scrollbar-thumb:hover {
    background-color: rgba(144, 147, 153, 0.3);
}
</style>
