<template>
    <div>
        <div class="countryColorStandColorContainer">
            <div class="countryColorTriangle" ref="countryColorTriangle" style="top:0px" v-show="false"></div>
            <div class="standColorOptionCountryList" v-show="checkBoxShow" >
                <qtThreeStatueCheckBox
                    class='CheckBox'
                    v-for="(itemCheckBox, key) in countryData"
                    :key="key"
                    v-model="itemCheckBox.checked"
                    :label="itemCheckBox.name"
                    :isThreeStatu = itemCheckBox.isThreeStatu
                    @change="checkChangeMethod($event, itemCheckBox)"
                />
            </div>
            <div class="countryColorStandColorBody">
                <div class="countryColorStandColorStand">
                    <div class="countryColorStandColorStandItem" v-for="(item, index) in standOption" :key="index" :class="{borderBottom : index+1 !== standOption.length }">
                        <div class="countryColorStandColorCampTitle">
                            <div class="countryColorStandColorCampName">阵营: {{item.name}}</div>
                            <div v-if="isEdit" class="countryColorStandColorAddCamp" @click="addColorPage(item)">新建立场</div>
                        </div>
                            <div class="countryColorStandColorItem" v-for="(colorItem,colorIndex) in item.positionVOS" :key="colorIndex"  @contextmenu.prevent="isEdit ? itemContextmenu($event,colorItem,[colorIndex],index) : null">
                                <div  class="countryColorStandColorItemTitle" :style="{background: getBack(colorItem.color),cursor: 'pointer',}">
                                    <div class="ItemTitleLeft">
                                        <input class="itemTitleNameInput"  type="text" v-if="colorItem.id === inputShow" v-model="colorItem.name" ref="itemTitleNameInput" @change="changeName(colorItem)" @blur="inputShow = null"/>
                                        <div class="itemTitleName"> {{colorItem.name}}</div>
                                        <qtColorEdit
                                            ref="qtColorEdit"
                                            style=" width: 40px;height: 100%;position: absolute;top: 0;left:85px; font-size: 14px;"
                                            v-model="colorItem.color"
                                            :http="http"
                                            :baseUrl="baseUrl"
                                            :gradientColor="false"
                                            :colorPicker="isEdit ? true : false"
                                            name='队标'
                                            form="standColor"
                                            :originalColor='colorItem.color'
                                            tabsSelect="customSolidColor"
                                            @change="changeColor(colorItem,'color')"
                                        >
                                        </qtColorEdit>
                                        <qtColorEdit
                                            ref="qtColorEdit"
                                            style="width: 40px;height: 100%;position: absolute;top: 0;left: 132px; font-size: 14px;text-aline:center"
                                            v-model="colorItem.textColor"
                                            :http="http"
                                            :baseUrl="baseUrl"
                                            :gradientColor="false"
                                            :colorPicker="isEdit ? true : false"
                                            name='队号'
                                            form="standColor"
                                            :originalColor='colorItem.textColor'
                                            tabsSelect="customSolidColor"
                                            @change="changeColor(colorItem,'textColor')"
                                        >
                                        </qtColorEdit>
                                    </div>
                                    <div class="ItemTitleRight">
                                        <div v-if='isEdit' class="countryText" slot="reference" @click="openCheckCountry(colorItem,colorIndex,$event)">
                                            <div>国家</div>
                                            <span class="el-icon-arrow-right"></span>
                                        </div>
                                        <div v-else class='countryText' slot="reference">国家</div>
                                    </div>
                                </div>
                                <div class="standColorOptionDeriveColorList">
                                    <div  class="deriveColorItem" v-for="(bottomColorItem,bottomColorindex) in colorItem.derivedColor" :key="bottomColorindex">
                                        <qtColorEdit ref="qtColorEdit" style=" width: 42px;height: 100%;"
                                            v-model="colorItem.derivedColor[bottomColorindex].color"
                                            :http="http"
                                            :baseUrl="baseUrl"
                                            :gradientColor="false"
                                            :colorPicker="isEdit ? true : false"
                                            form="standColor"
                                            :originalColor='colorItem.derivedColor[bottomColorindex].color'
                                            tabsSelect="customSolidColor"
                                            @change="changeColor(colorItem,'derivedColor',bottomColorItem,bottomColorindex)"
                                        >
                                        </qtColorEdit>
                                    </div>
                                </div>
                                <div class="countryList">
                                    <div  class="countryItem oneSpace" v-for="(CountryItem,countryIndex) in colorItem.rpositionCountryVOS" :key="countryIndex">
                                        {{CountryItem.tsDictCountry ? CountryItem.tsDictCountry.name : getUserdefinedName(CountryItem.countryId)}} 
                                    </div>
                                </div>
                            </div>
                    </div>
                </div>
            </div>
            <!-- 右击菜单 -->
            <qtContextMenu
                ref="qtContextMenus"
                :contextMenuList="contextMenuList"
                @contextMenuItemClick="contextMenuItemClick"
            />
        </div>
    </div>
</template>
 
<script>
import draggable from "vuedraggable";
import svgConfig from "@p/svgConfig";

export default {
    props: ["http", "baseUrl",'CC',"CM", "isEdit"],
    data() {
        return {
            svgConfig,
            standOption: [],
            contextMenuList:[
                [{ name: "重命名" },{ type: "Dashline" },{ name: "删除立场" }]
            ],
            inputShow:null,
            countryData: [],
            nowCurrent:[], // 已有的国家id
            nowPosition:[], // 当前选中的是哪一个立场
            allCheckCounter:[],
            checkBoxShow:false,
            countryIndex:null,
            standOptionIndex:null,
            oftenUseCountryList:[],
            UserdefinedCountryList:[],
        };
    },
    components: {
        draggable,
    },
    watch:{
        inputShow(){
            setTimeout(() => {
                this.$refs.itemTitleNameInput[0].focus()
            }, 100);
        }
    },
    created() {
        this.CC.on('getStandpointList',e=>{ 
            e.forEach(item =>{
                item.positionVOS.forEach(positionVOSItem =>{
                    if (typeof positionVOSItem.derivedColor === 'string') {
                        positionVOSItem.derivedColor = JSON.parse(positionVOSItem.derivedColor)
                    }
                })
            })
            this.standOption = e
        })
        this.CM.on("userNationListChange", (e) => {
            //拿到常用的国家列表
            this.oftenUseCountryList = JSON.parse(JSON.stringify(e[0].children))
            this.UserdefinedCountryList = JSON.parse(JSON.stringify(e[1].children))
        });
    },
    mounted() {
        document.addEventListener('click', this.handleClickOutside);
    },
    beforeDestroy() {
        document.removeEventListener('click', this.handleClickOutside);
    },
    methods: {
        getBackgroundColor(color){
            return JSON.parse(color)
        },
        //鼠标右键点击打开菜单
        itemContextmenu(e, item, colorIndexarr,index) {
            this.standOptionIndex = index
            this.$refs.qtContextMenus.itemContextmenu(e, item, colorIndexarr);
        },
         //右键菜单点击
        contextMenuItemClick(item, contextMenu, e, index) {
            switch (item.name) {
                case "重命名":
                    this.inputShow = contextMenu.item.id
                break;
                case "删除立场":
                    this.delStand(contextMenu.item)
                break;
            }
        },
        delStand(item){
            // if(this.standOption[this.standOptionIndex].positionVOS.length === 1){
            //     this.$message.warning("需要至少保留一个立场!");
            //     return
            // }
            item.derivedColor=JSON.stringify(item.derivedColor)
            this.CC.H.delPosotion(item).then((res) => {
                if (res.data.code == "200") {
                this.$message.success("删除成功");
                this.CC.delAfterGetList();
                }
            });
        },

        // 修改立场数据
        changeStandData(parmas){
            this.CC.H.saveOrUpdate(parmas).then((res) => {
                if (res.data.code == "200") {
                    this.$message.success("修改成功");
                    this.CC.delAfterGetList();
                }
            });
        },
        changeName(item){
            let parmas = {
                color: item.color,
                textColor:item.textColor,
                id: item.id,
                name: item.name,
            };
            this.changeStandData(parmas)
            this.inputShow = null
        },
        // 增减立场国家
        checkChangeMethod(flag, item){
            if (flag) {
                let parmas = {
                    countyId: item.id,
                    id: "",
                    positionId: this.nowPosition.id,
                    tsDictCountry: {
                        id: item.id,
                        name: item.name,
                    },
                };
                this.CC.H.editPosCon(parmas).then((res) => {
                    this.$message.success("增加成功");
                    this.CC.delAfterGetList()
                });
            } else {
                let parmas = {
                countryId: item.id,
                id: "",
                positionId: this.nowPosition.id,
                };
                this.CC.H.delPosCon(parmas).then((res) => {
                    item.isThreeStatu = false
                    this.$message.success("删除成功");
                    this.CC.delAfterGetList()
                });
            }
      
        },
        // 打开新增国家
        openCheckCountry(item,index,e) {
            // this.$refs.countryColorTriangle.style.top =  e.clientY + "px"
            this.checkBoxShow = !this.checkBoxShow
            this.nowPosition = item
            this.nowCurrent = []
            item.rpositionCountryVOS.forEach(element => {
                this.nowCurrent.push(element.countryId)
            });
            this.getCheckCountryList()
            this.getCountryList()
        },
        // 获取国家列表
        getCountryList(){
            this.CC.H.getCountryList().then(res =>{
                if(res.data.code === 200){
                    res.data.result.forEach(element => {
                        element.checked = this.nowCurrent.includes(element.id) ? true : false
                        element.isThreeStatu = this.allCheckCounter.includes(element.id) ? true : false
                    });
                    // 只拿常用国家列表中的国家
                    const newArray = res.data.result.filter(item => {
                        return this.oftenUseCountryList.some(country => country.name === item.name);
                    });
                    const UserdefinedArray = res.data.result.filter(item => {
                        return this.UserdefinedCountryList.some(country => country.name === item.name);
                    });
                    newArray.sort((a, b) => {
                        const indexA = this.oftenUseCountryList.findIndex(country => country.name === a.name);
                        const indexB = this.oftenUseCountryList.findIndex(country => country.name === b.name);
                        return indexA - indexB;
                    });
                    this.countryData = [...newArray,...UserdefinedArray]
                }
            })
        },
        //拿到立场中所有以及被选择的国家
        getCheckCountryList(){
            this.allCheckCounter = []
            this.standOption.forEach(item =>{
                item.positionVOS.forEach(campItem =>{
                    campItem.rpositionCountryVOS.forEach(countryItem =>{
                        //这里判断国家是否在其他立场中 增加 点 的第三种状态
                        this.allCheckCounter.push(countryItem.countryId)
                    })
                })
            })
        },
        // 修改颜色
        changeColor(item,form,ColorItem,Colorindex){
            if(form === 'derivedColor'){
                item.derivedColor[Colorindex].checked = 1
            }
            if(form === 'color' && item.changed === 0){
                item.textColor = item.color
            }
            let colorDerivedColor = this.colorCompare(item.color,item.derivedColor)
            let parmas = {
                color: item.color,
                changed: (form !== 'textColor' && item.changed == 0 )? 0 : 1,
                textColor:(item.changed === 0 && form === 'color') ? item.color : item.textColor,
                id: item.id,
                name: item.name,
                derivedColor:JSON.stringify(colorDerivedColor),
            };
            this.changeStandData(parmas)
        },
        //对比color的衍生色是否相同 有不同的说明更改过 替换color的衍生色
        colorCompare(color,colorList){
            let  colorDerivedColor =  this.CC.getBackgroundColor(color)
            colorList.forEach((item,i) =>{
                if(item.checked === 0){
                    colorList[i].color = colorDerivedColor[i]
                }
            })
            return colorList
        },
        getBack(color){
            return  this.CC.getBackgroundColor(color)[0]
        },
        // 新建立场
        addColorPage(item) {
            this.CC.addSchemePosition("rgb(118, 113, 113)",null,item.id);
        },
        //点击其他地方关闭国家列表弹框
        handleClickOutside(event) {
            const target = event.target;
            if (!this.$el.contains(target)) {
                this.checkBoxShow = false;
            }
        },
        getUserdefinedName(id){
            const arr = this.UserdefinedCountryList.find(item => item.id === id);
            return  arr.name
        }
    },
};
</script>

<style lang="scss" scoped>
.countryColorStandColorContainer {
    width: 100%;
    display: flex;
    flex-direction: column;
    margin-top: 20px;
    background: #fff;
    border: 1px solid grey;
    overflow-y: auto;
    height: 640px;
    position: relative;
    &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
    }
    &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
    }
    .smallMode_head {
        color: #3074b0;
        font-weight: bold;
    }
    .countryColorStandColorBody {
        width: 100%;
        box-sizing: border-box;
        flex: 1;
        padding: 10px;
    }
    .noRadiusButton {
        border: 1px solid #000;
        background: #e6e6e6;
        cursor: pointer;
        padding: 2px 10px;
        margin-top: 10px;
        display: flex;
        align-items: center;
        .btnIcon {
            margin-right: 6px;
            display: flex;
            align-items: center;
        }
    }
}

.qt-button {
    width: 120px;
    height: 30px;
    border: 1px solid #000;
    display: flex;
    border-radius: 5px;
    justify-content: space-evenly;
    align-items: center;
    // margin: 0 8px;
    background: rgba(230, 230, 230, 1);
    cursor: pointer;
    div {
        width: 20px;
        height: 20px;
    }
}
.qt-tree {
  max-height: 300px;
  overflow-y: auto;
}
.countryColorStandColorStand {
    .borderBottom{
            border-bottom: 1px solid #333;
    }
    .countryColorStandColorStandItem {
        width: 100%;
        display: flex;
        flex-direction: column;
        margin-top: 4px;
        transform:none !important;  //这里打开颜色弹框会出现transform: translateZ(0px)这个属性 不知道为什么
        padding: 10px 0 10px 0;
        .countryColorStandColorCampTitle{
            margin-bottom: 3px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 30px;
            .countryColorStandColorCampName{
                line-height: 30px;
                font-weight: 600;
            }
            .countryColorStandColorAddCamp{
                text-align: center;
                padding: 2px 20px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 5px;
                font-size:14px; 
            }
        }
        .countryColorStandColorItemTitle{
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 20px;
            position: relative;
            .ItemTitleLeft{
                display: flex;
                align-items: center;
                .itemTitleName{
                    margin-left: 10px;
                    width: 50px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    text-align: center;
                    font-size: 14px;
                    line-height: 20px;
                }
                .itemTitleNameInput{
                    width: 60px;
                    height: 20px;
                    font-size: 14px;
                    box-sizing: border-box;
                    outline: none;
                    position: absolute;
                    left: 10px;
                }
            }
            .ItemTitleRight{
                display: flex;
                align-items: center;
                margin-right: 10px;
                .countryText{
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    font-size: 14px;
                    line-height: 20px;
                    position: relative;
                    .el-icon-arrow-right{
                        margin-top: 1px;
                    }
                  
                }
            }
        }
        .standColorOptionDeriveColorList{
            display: flex;
            padding-left: 80px;
            align-items: center;
            margin-top: 5px;
            .deriveColorItem{
                width: 40px;
                height: 20px;
                margin:5px 5px 5px 0;
            }
        }
        .countryList{
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            padding-left: 80px;
            margin-bottom: 10px;
            .countryItem{
                border: 1px solid #000;
                margin: 5px 4px 0 0;
                background: white;
                display: flex;
                align-items: center;
                justify-content: space-evenly;
                padding: 2px;
                width: 63px;
                text-align: center;
                overflow: hidden;
                // 超出省略
                white-space: nowrap;
                text-overflow: ellipsis;
            }
        }
    }
}
.countryColorTriangle{
    position: fixed;
    width: 0px;
    height: 0px;
    border-top: 10px solid transparent;
    border-bottom: 10px solid transparent;
    border-right: 10px solid #fff;
    margin-left: 320px;
}
.standColorOptionCountryList{
    position: fixed;
    padding: 10px;
    height: 260px;
    width: 120px;
    overflow: hidden;
    overflow-y: auto;
    background: #fff;
    margin-left: 330px;
    border: 1px solid #000;
    .CheckBox{
        margin-top: 10px;
    }
}

</style>