<template>
    <qtContextMenu
        :contextMenuList="contextMenuList"
        ref="qtContextMenu"
        :contextMenuTypeConfig="[8,2,6,4,7,100]"
        @contextMenuItemClick="contextMenuItemClick"
    />
</template>
<script>
import contextMenuMixin from '@pd/animation/qtReplay/components/animationList/js/contextMenuMixin'
import { playControlList } from '../../js/config/enum'
export default {
    props:['A','playTime','isPlay','E'],
    mixins: [contextMenuMixin],
    data(){
        return{
            contextMenuItem:null,
            contextMenuList: [
                //type 8 演播控制快捷键
                playControlList,
                //type 2 动画
                [
                    { name: "标号重命名" },
                    { name: "效果选项..." },
                    { type: "Dashline" },
                    { name: "从此动作开始播放" },
                    { type: "Dashline" },
                    { name: "插入动作" },
                    { name: "与此动作同时", icon: "qtPlotAnimationEditPlayMeanshileControl"},
                    { name: "在此动作结束后开始", icon: "qtPlotAnimationEditPlayAfterControl"},
                    { type: "Dashline" },
                    { name: "删除动作" },
                ],
                //type 6 分支
                [
                    { name: "分支重命名" },
                    { name: "删除此分支" },
                ],
                //type 4 章节
                [
                    { name: "章节重命名" },
                ],
                //type 7 插入动作
                [
                    { name: "取消插入动作" },
                ],
                [
                  { name: "删除动作" },
                ],
            ],
        }
    },
    methods:{
        contextMenuItemClick(item, contextMenu,e) {
            this.contextMenuItem=contextMenu;
            switch (item.name) {
                case "标号重命名":
                    let dom = contextMenu.event.target.offsetParent.getElementsByClassName("qtPlotAnimationInTreeItemName")[0]
                    this.resetName(e,dom,contextMenu.item,'animationPlot')
                    break;
                case "效果选项...":
                    this.E.emit('showPopup',{ item:contextMenu.item.props.type, type:'action', data:contextMenu.item })
                    break;
                case "从此动作开始播放":
                    this.A.playFromSelect(contextMenu.item.props.startTime)
                    break;
                case "与此动作同时":
                    this.A.insertAnimation(contextMenu.index,1)
                    break;
                case "在此动作结束后开始":
                    this.A.insertAnimation(contextMenu.index,2)
                    break;
                case "取消插入动作":
                    this.A.cancelInsertAnimation(contextMenu.index)
                    break;
                case "删除动作":
                    this.A.H.animationDeleteBatch(this.contextMenuItem.item.id).then(()=>{
                        this.A.refreshChapter()
                    })
                    break;
                case "分支重命名":
                    this.$emit('menuEvent',{
                        type:'branchReName',
                        val:this.contextMenuItem.item.id
                    })
                    break;
                case "删除此分支":
                    this.delBranch()
                    break;
                case "章节重命名":
                    this.resetName(e,contextMenu.event.target,contextMenu.item,'chapter')
                    break
            }

            if(contextMenu.item.type === 8){
                this.A.setAnimationPlayControl(contextMenu.item.props,item.value)
            }
        },
        delBranch(){
            this.A.H.branchDelete(this.contextMenuItem.item.id).then(res=>{
                this.A.refreshChapter()
            })
        },
        itemContextmenu(val) {
            let {e,index,item}=val
            item = JSON.parse(JSON.stringify(item))
            //过滤掉专题数据类型动画
            if(item.props.plotType === 'review') {
              item.type = 100;
            }

            this.$refs.qtContextMenu.itemContextmenu(e, item, index);
        },
    },
    watch:{ 
        isPlay:{
            handler(val){
                if(val){
                    playControlList[5].disabled = false
                }else{
                    playControlList[5].disabled = true
                }
            },
            immediate:true
        }
    }
}
</script>

<style lang='scss' scoped>

</style>
