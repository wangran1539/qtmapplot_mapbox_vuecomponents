<template>
    <div class="qtSystemOptionWrapper">
        <div class="qtSystemOptionItem" v-for="outItem in configOptionList" :key="outItem.title">
            {{outItem.title}}
            <div class="qtSystemOptionBox">
                <div class="qtSystemOptionBoxItem" v-for="inItem in outItem.options" :key="inItem.label">
                  <template v-if="!inItem.hide">
                    {{inItem.label}}
                    <qtNumberInput class="qtSystemOptionSelect"  
                        v-if="outItem.type==='defaultSpeedSetting' || inItem.showType === 'qtNumberInput'" 
                        v-model="userConfigList[outItem.type][inItem.key]" 
                        :step='inItem.step'
                        :minNum='0'
                        @change="SelectInputerChange"
                    />
                    <qtSelect class="qtSystemOptionSelect" 
                    v-else 
                    v-model="userConfigList[outItem.type][inItem.key]"  
                        :selectList="inItem.selectList" 
                        @change="SelectInputerChange"
                    />

                  </template>
                 
                   
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import pluginsManager from "@p/js/manager";

export default {
    name: "qtSystemOption",
    data() {
        return {
            styleTop:200,
            styleLeft:700,
            isShowDialog:true,
            configOptionList:[
                {
                    title:'系统基础设置',
                    type:"systemBaseSetting",
                    options:[
                        {
                            label:'界面元素大小',
                            key:'setContentSize',
                            selectList:[
                                {
                                    label: "正常",
                                },
                                {
                                    label: "较大",
                                },
                                {
                                    label: "最大",
                                },
                            ],
                        },
                        {
                            label:'系统状态栏',
                            key:'systemStatus',
                            selectList:[
                                {
                                    label: "开启",
                                },
                                {
                                    label: "关闭",
                                },
                            ],
                        },
                        {
                            label:'帮助信息按钮',
                            key:'GetStartBtn',
                            selectList:[
                                {
                                    label: "开启",
                                },
                                {
                                    label: "关闭",
                                },
                            ],
                        },
                        
                    ]
                },
                {
                    title:'态势标绘设置',
                    type:"situationPlottingSetting",
                    options:[
                        // {
                        //     label:'标号缩放默认',
                        //     key:'labelDefaults',
                        //     selectList:[
                        //         {
                        //             label: "依比例尺缩放",
                        //         },
                        //         {
                        //             label: "不依比例尺缩放",
                        //         },
                        //     ],
                        // },
                        {
                            label:'属性面板弹窗',
                            key:'stylePanel',
                            selectList:[
                                {
                                    label: "左键点选弹窗",
                                },
                                {
                                    label: "Alt+左键点选弹窗",
                                },
                            ],
                        },
                        {
                            label:'文字注记避让',
                            key:'textAvoid',
                            selectList:[
                                {
                                    label: "开启",
                                },
                                {
                                    label: "关闭",
                                },
                            ],
                        },
                        {
                            label:'选择标号定位',
                            key:'labelPostion',
                            selectList:[
                                {
                                    label: "始终移至中心",
                                },
                                {
                                    label: "视图外移至中心",
                                },
                                {
                                    label: "关闭",
                                },
                            ],
                        },
                        
                    ]
                },
                {
                    title:'点类标号默认缩放设置',
                    type:"point",
                    options:[
                        {
                            label:'依比例尺缩放',
                            key:'fixScreenSize',
                            selectList:[
                                {
                                    label: "是",
                                },
                                {
                                    label: "否",
                                },
                            ],
                        },
                        {
                            label:'基准层级',
                            key:'baseZoom',
                            step:1,
                            showType:'qtNumberInput',
                            hide:false
                        },
                        {
                            label:'依比例尺的最小层级',
                            key:'scaleMinZoom',
                            step:1,
                            showType:'qtNumberInput',
                            hide:false
                        },
                        {
                            label:'依比例尺的最大层级',
                            key:'scaleMaxZoom',
                            step:1,
                            showType:'qtNumberInput',
                            hide:false
                        },
                      ]
                },
                {
                    title:'线/面/箭头类默认缩放设置',
                    type:"lineFill",
                    options:[
                        {
                            label:'依比例尺缩放',
                            key:'fixScreenSize',
                            selectList:[
                                {
                                    label: "是",
                                },
                                {
                                    label: "否",
                                },
                            ],
                        },
                        {
                            label:'基准层级',
                            key:'baseZoom',
                            step:1,
                            showType:'qtNumberInput',
                            hide:true
                        },
                        {
                            label:'依比例尺的最小层级',
                            key:'scaleMinZoom',
                            step:1,
                            showType:'qtNumberInput',
                            hide:true
                        },
                        {
                            label:'依比例尺的最大层级',
                            key:'scaleMaxZoom',
                            step:1,
                            showType:'qtNumberInput',
                            hide:true
                        },
                    ]
                },
                {
                    title:'态势演播设置',
                    type:"situationPresentationSetting",
                    options:[
                        {
                            label:'动作选项',
                            key:'actionOption',
                            selectList: [
                                {
                                    label: "不弹窗+按最近设置",
                                },
                                {
                                    label: "不弹窗+按默认设置",
                                },
                                {
                                    label: "弹窗+按最近设置",
                                },
                                {
                                    label: "弹窗+按默认设置",
                                },
                            ],
                        },
                    ]
                },
                {
                    title:'默认速度设置',
                    type:"defaultSpeedSetting",
                    options:[
                        {
                            label:'通用基准速度(km/h)',
                            key:'DefaultSpeed',
                            step:100
                        },
                        {
                            label:'飞机速度(km/h)',
                            key:'aircraftSpeed',
                            step:100
                        },
                        {
                            label:'直升机速度(km/h)',
                            key:'helicopterSpeed',
                            step:100
                        },
                        {
                            label:'舰船速度(节)',
                            key:'boatSpeed',
                            step:10
                        },
                        {
                            label:'车辆速度(km/h)',
                            key:'carSpeed',
                            step:10
                        },
                        {
                            label:'潜艇速度(节)',
                            key:'submarineSpeed',
                            step:10
                        },
                        {
                            label:'超音速导弹(km/h)',
                            key:'supersonicSpeed',
                            step:100
                        },
                        {
                            label:'音速导弹(km/h)',
                            key:'sonicSpeed',
                            step:100
                        },
                        {
                            label:'普通导弹(km/h)',
                            key:'missileSpeed',
                            step:100
                        },
                        {
                            label:'速度系数',
                            key:'speedFactor',
                            step:1
                        },
                    ]
                },
            ],
            actionobj: {
                isPopup: null,
                defaultParams: null,
            },
            listArr: [
                "systemBaseSetting",
                "situationPlottingSetting",
                "situationPresentationSetting",
                "defaultSpeedSetting",
                "lineFill",
                "point",
            ],
            isProgrammatic: false,
            userConfigList: {
                systemBaseSetting: {
                    setContentSize: "正常",
                    systemStatus: "开启",
                    GetStartBtn: "开启",
                },
                situationPlottingSetting: {
                    // labelDefaults: "依比例尺缩放",
                    stylePanel: "左键点选弹窗",
                    textAvoid: "开启",
                    labelPostion: "始终移至中心",
                },
                situationPresentationSetting: {
                    actionOption: "不弹窗+按最默认设置",
                },
                defaultSpeedSetting: {
                    DefaultSpeed: 100,
                    aircraftSpeed: 900,
                    helicopterSpeed: 200,
                    boatSpeed: 30,
                    carSpeed: 40,
                    submarineSpeed: 20,
                    supersonicSpeed: 2000,
                    sonicSpeed: 1224,
                    missileSpeed: 800,
                    speedFactor: 1
                },
                lineFill:{
                  fixScreenSize: "否",
                  baseZoom:4,
                  scaleMinZoom:0,
                  scaleMaxZoom:0,
                },
                point:{
                  fixScreenSize: "是",
                  baseZoom:4,
                  scaleMinZoom:0,
                  scaleMaxZoom:0,
                }
            },
        };
    },
    created() {
        this.MV = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "mapViewAdmin",
        });
        this.PM = pluginsManager.addClass({
            REQUEST: this.http,
            URLCONFIG: this.baseUrl,
            CLASS: "plotManage",
        });
        this.getUserConfig();
    },
    watch: {
        userConfigList(val) { 
            this.changeUserConfig(val)
            this.MV.setUserConfigList(val)
        },
        "userConfigList.lineFill.fixScreenSize"(val){
          this.changeInputValueAndShow("lineFill",val)
        },
        "userConfigList.point.fixScreenSize"(val){
          this.changeInputValueAndShow("point",val)
        },
    },
    methods: {
        openDialog(top,left){
            this.styleTop=top
            this.styleLeft=left
            this.isShowDialog=true
        },
        //修改点/线类标号 是否依比例尺缩放属性  改变输入框显隐以及值
        changeInputValueAndShow(type,val){
          if(val === '否'){
            this.userConfigList[type].baseZoom = 0;
            this.userConfigList[type].scaleMinZoom = 0;
            this.userConfigList[type].scaleMaxZoom = 0;
          }else{
            this.userConfigList[type].baseZoom = this.MV.defaultPlotSetting[type].baseZoom;
            this.userConfigList[type].scaleMinZoom = this.MV.defaultPlotSetting[type].scaleMinZoom;
            this.userConfigList[type].scaleMaxZoom = this.MV.defaultPlotSetting[type].scaleMaxZoom;
          }
          let obj = this.configOptionList.find(it=>it.type === type)
          obj.options.forEach(it=>{
              it.showType && (it.hide = val === '否')
            })

        },

      //selec选择框change事件
       async SelectInputerChange(title, block, value) {
            //判断如果是赋值操作，直接return,不执行select方法
            if (this.isProgrammatic) {
                return;
            }
            //将配置对象转换成字符串,深拷贝
            let thatuserConfigList = JSON.parse(JSON.stringify(this.userConfigList));
            thatuserConfigList = this.MV.setUserConfigList(thatuserConfigList);
            for (const key in thatuserConfigList) {
                if (this.listArr.includes(key)) {
                    thatuserConfigList[key] = JSON.stringify(thatuserConfigList[key]);
                }
            }
            const obj = {
                ...thatuserConfigList,
            };
            //保存用户配置
            await this.MV.SaveConfig(obj)
            this.getUserConfig();
        },
        //获取用户配置列表
        getUserConfig() {
            this.isProgrammatic = true;
            this.MV.getUserConfig().then((res) => {
                //判断是否是首次获取值，如果是，将其赋一个默认值
                if (res.data.result.systemBaseSetting != null) {
                    this.userConfigList = res.data.result;
                    //将配置信息转换成字符串
                    for (const key in this.userConfigList) {
                        if (this.listArr.includes(key)) {
                            this.userConfigList[key] = JSON.parse(this.userConfigList[key]);
                        }
                    }
                    this.userConfigList =  this.MV.getPlotConfigSetting(this.userConfigList);
                }
                this.userConfigList.id = res.data.result.id;
                this.MV.changeClassData('userConfigList',this.userConfigList);
                setTimeout(() => {
                    this.isProgrammatic = false;
                }, 5);
            });
        },
        changeUserConfig(val){
            const mapboxgl = document.getElementsByClassName("mapboxgl-ctrl-bottom-right")[0];
            const bottomTip = document.getElementsByClassName("bottomTip")[0];
            const qtQuickGetStart =document.getElementsByClassName("qtQuickGetStart")[0];
            if(mapboxgl&&bottomTip){
                if (val.systemBaseSetting.systemStatus == "开启") {
                    mapboxgl.style.display = "flex";
                    bottomTip.style.display = "flex";
                } else {
                    mapboxgl.style.display = "none";
                    bottomTip.style.display = "none";
                }
            }
            if(qtQuickGetStart){
                qtQuickGetStart.style.display = val.systemBaseSetting.GetStartBtn == "开启" ? "flex" : "none";
            }
            // this.MV.MS.fixScreenSize = val.situationPlottingSetting.labelDefaults == "依比例尺缩放" ? false : true;
            let lineFill = {
              fixScreenSize:val.lineFill.fixScreenSize === '是' ?false:true,
              baseZoom:val.lineFill.baseZoom === 0 ?  undefined:val.lineFill.baseZoom,
              scaleMinZoom:val.lineFill.scaleMinZoom === 0 ?  undefined:val.lineFill.scaleMinZoom,
              scaleMaxZoom:val.lineFill.scaleMaxZoom === 0 ?  undefined:val.lineFill.scaleMaxZoom
            }
            let point = {
              fixScreenSize:val.point.fixScreenSize === '是' ?false:true,
              baseZoom:val.point.baseZoom === 0 ?  undefined:val.point.baseZoom,
              scaleMinZoom:val.point.scaleMinZoom === 0 ?  undefined:val.point.scaleMinZoom,
              scaleMaxZoom:val.point.scaleMaxZoom === 0 ?  undefined:val.point.scaleMaxZoom
            }
            this.MV.MS.setGlobalPlotInfo({
              lineFill,
              point
            })

            this.MV.MS._enableTextCollision = val.situationPlottingSetting.textAvoid == "开启" ? true : false;
            switch (val.situationPresentationSetting.actionOption) {
                case "弹窗+按最默认设置":
                    this.actionobj = {
                        isPopup: true,
                        defaultParams: "default",
                    };
                    break;
                case "弹窗+按最近设置":
                    this.actionobj = {
                        isPopup: true,
                        defaultParams: "lasted",
                    };
                    break;
                case "不弹窗+按最默认设置":
                    this.actionobj = {
                        isPopup: false,
                        defaultParams: "default",
                    };
                    break;
                case "不弹窗+按最近设置":
                    this.actionobj = {
                        isPopup: false,
                        defaultParams: "lasted",
                    };
                    break;
            }
            this.MV.METHODPASSAGE('animationEditPlay', 'changeActionPopupConfig', this.actionobj)
            //标号定位
            this.PM.changelabelPostion(val.situationPlottingSetting.labelPostion)
        }
    },
};
</script>
<style lang="scss" scoped>
.qtSystemOptionWrapper {
    width: 100%;
    height: 100%;
    overflow-y: auto;
    .qtSystemOptionItem {
        width: 90%;
        margin: 0 auto;
        color: #0d5da4;
        font-weight: bold;
        .qtSystemOptionBox {
            padding: 10px;
            width: 90%;
            margin: 0 auto;
            color: #262626;
            font-size: 15px;
            .qtSystemOptionBoxItem {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 15px;
                div {
                    width: 35%;
                }
                .qtSystemOptionSelect {
                    width: 50%;
                    height: 30px;
                }
            }
        }
    }
}
</style>