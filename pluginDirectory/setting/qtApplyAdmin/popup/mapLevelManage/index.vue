<template>
    <qtDialogWrapper  class="mapLevelManageWrapper" dialogTitle="地图层级管理" >
        <div class="mapLevelManageContainer">
            <div class="mapLevelManagePreInstall">
                <label class="mapLevelManagePreInstallName">方案</label>
                <qtSelect class="mapLevelManagePreInstallSelect" :selectList="preInstallList" v-model="currentPreInstall" @change="changeCurrentPreInstall"/>
                <div class="mapLevelManagePreInstallBtn"  @click="addPreInstall">
                    <i v-html="svgConfig.mapLevelAddPreInstall"></i>
                </div>
                <div class="mapLevelManagePreInstallBtn"  @click="deleteCurrentPreInstall">
                    <i v-html="svgConfig.mapLevelDeletePreInstall"></i>
                </div>
            </div>
            <div class="mapLevelManageItem" v-for="(item,index) in levelList" :key="index">
                <div class="mapLevelManageItemIndex">{{index+1}}</div>
                <div class="mapLevelManageItemName">
                    <qtTextInput class="mapLevelManageItemInput" v-model="item.name"/>
                </div>
                <div class="mapLevelManageItemArrow"></div>
                <div class="mapLevelManageItemValue">
                    <div class="mapLevelManageItemStartValue">
                        <qtNumberInput class="mapLevelManageItemInput" v-model="item.startValue" :step="1" :minNum='0' :maxNum='24' @change="startValueChange($event,index)"/>
                    </div>
                    <div class="mapLevelManageItemEndValue" v-if="index===levelList.length-1">
                        <qtNumberInput class="mapLevelManageItemInput"  v-model="item.endValue" :step="1" :minNum='0' :maxNum='24'/>
                    </div>
                </div>
                
            </div>
            

        </div>
        <div class="mapLevelManageFooter">
            <div class="mapLevelManageFooterBtn" @click="submit">确定</div>
            <div class="mapLevelManageFooterBtn" @click="close" >取消</div>
        </div>

        <addPreInstall class="addPreInstall" v-if="addPreInstallVisible" :ML="ML" @close="addPreInstallVisible=false"/>
    </qtDialogWrapper>


</template>

<script>
import svgConfig from '@p/svgConfig'
import addPreInstall from './addPreInstall.vue'

export default {
    components:{addPreInstall},
    props:["ML"],
    data(){
        return{
            svgConfig,
            preInstallList:[],
            currentPreInstall:null,
            levelList: [],
            addPreInstallVisible:false
        }
    },
    created(){
        this.ML.on("currentPreInstallChange",(preInstall)=>{
            this.currentPreInstall = preInstall
        })
        this.ML.on("preInstallListChange",(list)=>{
            this.preInstallList = list.map(item=>{
                item.label = item.name;
                item.value = item.id;
                return item
            })
        })
        this.ML.on("currentLevelListChange",(list)=>{
            this.levelList = JSON.parse(JSON.stringify(list))
        })
    },
    methods:{
        startValueChange(val,i){
            let index=i-1
            if(index > -1){
                this.levelList[index].endValue = val
            }
        },
        changeCurrentPreInstall(val){
            this.ML.changeCurrentPreInstall(val)
        },
        deleteCurrentPreInstall() {
            if(this.preInstallList.length<=1){
                this.$message("warning","至少一个预设")
            }
            this.ML.H.styleMaplevelClassifyDelete({ id: this.currentPreInstall }).then(res => {
                this.ML.getPreInstallList(true)
            })       
        },
        addPreInstall(){
            this.addPreInstallVisible = true
        },
        submit(){
            this.ML.H.styleMaplevelSaveOrUpdateBatches(this.levelList).then(res=>{
                this.ML.changeCurrentLevelList(this.levelList)
                this.close()
            })
        },
        close(){
            this.levelList = this.ML.currentLevelList;
            this.$emit("close")
        },
    }

}
</script>

<style lang='scss' scoped>
    .mapLevelManageWrapper{
        width: 360px;
        .mapLevelManageContainer{
            padding: 20px 30px 0 30px;
            background: #f3f3f3;
            display: flex;
            flex-direction: column;
            grid-gap: 10px;
            .mapLevelManagePreInstall{
                display: flex;
                grid-gap: 10px;
                height: 32px;
                margin-bottom: 30px;
                .mapLevelManagePreInstallName{
                    margin: auto;
                }
                .mapLevelManagePreInstallSelect{
                    flex: 1;
                }
                .mapLevelManagePreInstallBtn{
                    width: 32px;
                    height: 32px;
                    background: #e6e6e6;
                    border: 1px solid #000;
                    border-radius: 6px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    i{
                        width: 20px;
                        height: 20px;
                        display: block;
                    }
                }

            }
            .mapLevelManageItem{
                display: flex;
                position: relative;
                .mapLevelManageItemIndex{
                    height: 32px;
                    border: 1px solid #767171;
                    border-radius: 6px;
                    text-align: center;
                    width: 60px;
                    line-height: 32px;
                }
                .mapLevelManageItemInput{
                    height: 100%;
                }
                .mapLevelManageItemName{
                    height: 32px;
                    margin-left: 10px;


                }
                .mapLevelManageItemArrow{
                    width: 28px;
                    height: 28px;
                    border-right: 1px solid #303030;
                    border-bottom: 1px solid #303030;
                    transform: rotate(135deg);
                    position: absolute;
                    left: 170px;
                    top: 2px;
                }
                .mapLevelManageItemValue{
                    margin-left: 20px;
                    
                    .mapLevelManageItemStartValue{
                        height: 32px;
                        margin-top: -20px;

                    }   
                    .mapLevelManageItemEndValue{
                        height: 32px;
                        margin-top: 10px;
                    }
                }
               

            }
        }
        .mapLevelManageFooter{
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin: 20px 0;
            .mapLevelManageFooterBtn{
                text-align: center;
                padding: 6px 36px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }
        .addPreInstall{
            position: absolute;
            left: calc(100% + 10px);
            top: 0;
        }
    }



</style>
