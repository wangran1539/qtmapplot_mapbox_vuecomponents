<template>
    <qtDialogWrapper class="qtPlotAnimationEditPlayChapterSetWrapper" dialogTitle="章节设置" v-if="chapterItem&&chapterItem.type==='chapter'">
        <div class="qtPlotAnimationEditPlayChapterSetContent">
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">切换控制</label>
                <qtSelect
                    class="qtPlotAnimationEditPlayChapterSetFormItemInput"
                    v-model="chapterData.switchControl"
                    :selectList="switchControlList"
                />
            </div>
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">切换模式</label>
                <qtSelect
                    class="qtPlotAnimationEditPlayChapterSetFormItemInput"
                    v-model="chapterData.switchMode"
                    :selectList="chapterSwitchMoldeList"
                />
            </div>
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">切换时长</label>
                <qtTimeInput class="qtPlotAnimationEditPlayChapterSetFormItemInput" v-model="chapterData.switchTime" :pattern="`{h}:{i}:{s}`" />
            </div>
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">天文时间</label>
                <qtCheckBox 
                        v-model="chapterData.isAstronomy">
                </qtCheckBox>
            </div>
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">起始时间</label>
                <tsbhTimeInput class="qtPlotAnimationEditPlayChapterSetFormItemInput" v-model="chapterData.astronomyStartTime" :pattern="`{y}-{m}-{d} {h}:{i}`" pickerType="dateTimePicker" :disabled="!chapterData.isAstronomy"/>
            </div>
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">结束时间</label>
                <tsbhTimeInput class="qtPlotAnimationEditPlayChapterSetFormItemInput" v-model="chapterData.astronomyEndTime" :pattern="`{y}-{m}-{d} {h}:{i}`" pickerType="dateTimePicker" :disabled="!chapterData.isAstronomy"/>
            </div>
            <!-- <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">演播控制</label>
                <qtSelect
                   class="qtPlotAnimationEditPlayChapterSetFormItemInput"
                    v-model="chapterData.timeControl"
                    :selectList="timeControlList"
                    :disabled="!chapterData.isAstronomy"
                />
            </div> -->
            <!-- <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">倍数控制</label>
                <qtNumberInput class="qtPlotAnimationEditPlayChapterSetFormItemInput"
                                    :disabled="!chapterData.isAstronomy"
                                    :step="1"
                                    :maxNum='Infinity'
                                    :minNum='0'
                                    v-model="chapterData.speed" />
            </div> -->
            
            <div class="qtPlotAnimationEditPlayChapterSetFormItem">
                <label class="qtPlotAnimationEditPlayChapterSetFormItemLabel">演播时长</label>
                <qtTimeInput class="qtPlotAnimationEditPlayChapterSetFormItemInput" v-model="chapterData.astronomyLapsedTime" :pattern="`{h}:{i}:{s}`" :disabled="!chapterData.isAstronomy"/>
            </div>
            <span>态势图显隐</span>
            <div class="qtPlotAnimationEditPlayChapterSetPlotTreeContent">
                <chapterTree v-model="chapterTreeData"/>
            </div>
        </div>
        <div class="qtPlotAnimationEditPlayChapterSetFooter">
            <div class="qtPlotAnimationEditPlayChapterSetBtn" @click="submit">确定</div>
            <div class="qtPlotAnimationEditPlayChapterSetBtn" @click="close">取消</div>
        </div>
    </qtDialogWrapper>
</template>

<script>

import { chapterSwitchMoldeList, } from '../../../js/config/enum'
import chapterTree from './chapterTree'
import svgConfig from "@p/svgConfig";
export default {
    props:['chapterItem','A'],
    components:{chapterTree},
    data(){
        return{
            svgConfig,
            chapterSwitchMoldeList,
            switchControlList:[
                { label: "上一项结束后开始", value: 2 },
                { label: "手动开始", value: 0 },
            ],
            // timeControlList:[
            //     { label: "倍数控制", value: 0 },
            //     { label: "演播时长控制", value: 1 },
            // ],
            chapterData:{},
            chapterTreeData:[]
        }
    },
    methods:{
        showEditChapter(data){
            let chapterData=JSON.parse(JSON.stringify(data.props))

            const defaultData = {
                switchControl:2,
                switchMode:0,
                switchTime:0,
                // timeControl:0,
                // speed:1,
                astronomyLapsedTime:0
            }

            chapterData.astronomyStartTime = chapterData.astronomyStartTime===null ?
                new Date(new Date(new Date().setDate(new Date().getDate()-1)).setHours(0,0,0)):
                new Date(chapterData.astronomyStartTime);
            chapterData.astronomyEndTime = chapterData.astronomyEndTime ===null ?
                new Date(new Date().setHours(24,0,0)):
                new Date(chapterData.astronomyEndTime);

            for(let i in defaultData){
                if([undefined, null].includes(chapterData[i]))chapterData[i] = defaultData[i]
            }

            this.chapterData = chapterData;

            //赋值树勾选状态
            this.chapterTreeData = JSON.parse(JSON.stringify(qtPluginsManager.refs.qtPlotManageTree.treeData));
            let studioShowProperties = chapterData.studioShowProperties?JSON.parse(chapterData.studioShowProperties):[]
            if(studioShowProperties.length)this.chapterTreeData=this.chapterTreeData.map((cur)=>{
                if(cur.children && cur.children.length){
                    cur.children.forEach(item => {
                        if(studioShowProperties.find(ite=>ite.id === item.id)){
                            item.select = true
                        }
                    });
                    if(!cur.children.some(item=>!item.select)){
                        cur.select = true
                    }
                }
                return cur 
            })

        },
        submit(){
            let chapterData = JSON.parse(JSON.stringify(this.chapterData))
            delete chapterData.startTime
            delete chapterData.endTime
            chapterData.astronomyStartTime = new Date(this.chapterData.astronomyStartTime).getTime();
            chapterData.astronomyEndTime = new Date(this.chapterData.astronomyEndTime).getTime();

            // 获取树勾选状态
            let plotMapShowNodes=this.chapterTreeData.reduce((pre,cur)=>{
                if(cur.children){
                    cur.children.forEach(item => {
                        if(item.select)pre.push({type:cur.type,id:item.id})
                    });
                }
                return pre 
            },[])
            chapterData.studioShowProperties=JSON.stringify(plotMapShowNodes)

            this.A.H.chapterSaveOrUpdate(chapterData).then(res=>{
                this.A.refreshScenes()
                if(res.data.code===200){
                    this.$emit("close")
                }
            })
        },
        close(){
            this.$emit('close');
        },
    },
    watch:{
        chapterItem(newVal){
            if(newVal&&newVal.type==='chapter'){
                this.showEditChapter(newVal)
            }
            
        }
    }
}
</script>

<style lang='scss' scoped>
    .qtPlotAnimationEditPlayChapterSetWrapper{
        width: 360px;
        .qtPlotAnimationEditPlayChapterSetContent{
            padding: 20px 20px 0 20px;
            background: #f3f3f3;
            display: flex;
            flex-direction: column;
            grid-gap: 10px;
            .qtPlotAnimationEditPlayChapterSetFormItem {
                display: grid;
                grid-template-columns: auto 1fr;
                grid-gap: 10px;
                height: 30px;
                align-items: center;
                label {
                    width: 66px;
                }
                .qtPlotAnimationEditPlayChapterSetFormItemInput{
                    height: 100%;
                }
                .timeContent {
                    border-radius: 6px;
                }
            }
            .qtPlotAnimationEditPlayChapterSetPlotTreeContent{
                height: 300px;
                background: #fff;
                border: 1px solid #7f7f7f;
                padding: 14px;
                box-sizing: border-box;
                overflow-y: auto;
                &::-webkit-scrollbar{
                    width: 6px;
                }
                &::-webkit-scrollbar-thumb{
                    background: #999999;
                }
            }
        }
        .qtPlotAnimationEditPlayChapterSetFooter{
            display: flex;
            justify-content: center;
            grid-gap: 30px;
            margin: 20px 0;
            .qtPlotAnimationEditPlayChapterSetBtn{
                text-align: center;
                padding: 6px 36px;
                cursor: pointer;
                background: #e6e6e6;
                user-select: none;
                border: 1px solid grey;
                border-radius: 8px;
            }
        }

    }

</style>
