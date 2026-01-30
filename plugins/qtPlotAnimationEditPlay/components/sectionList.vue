<template>
  <div class="sectionListWrapper">
    <div class="sectionList">
      <qtTree
        v-model="sectionList"
        ref="sectionList"
        @itemContextmenu="itemContextmenu"
        @itemDbclickmenu="itemDbclickmenu"
        @selectNodeChange="selectNodeChange"
        @treeRowMouseDown="treeRowMouseDown"
        @treeRowMouseMove="treeRowMouseMove"
        @iconItemClick="iconItemClick"
        :selectNodeIndex="selectNodeIndex"
        :isDragging="treeRowMouseDownIndexs"
        :treeLevel="0"
      />
    <qtContextMenu
      :contextMenuList="contextMenuList"
      ref="qtContextMenu"
      @contextMenuItemClick="contextMenuItemClick"
    />
    </div>
    <div class="sectionListBtnContainer">
      <div class="sectionListBtn"
           @click="addSection">
        新建章节
      </div>
    </div>
  </div>
</template>

<script>
import svgConfig from "@p/svgConfig";
import {addEditSection,getAllActionTreeListByInfoId,deleteSection} from "@p/js/qtSituationBroadcast";
export default {
  name: "sectionList",
  props: ["http", "baseUrl", "chooseScenarioId", "playTime"],
  data() {
    return {
      svgConfig,
      sectionList: [],
      contextMenuList: [
        [
          //声音
          { name: "章节重命名" },
          { type: "Dashline" },
          { name: "删除" },
        ]
      ],
      selectNodeIndex: [], //章节列表选择节点index
      selectNodeItem: null, //章节列表选择节点
      contextMenuItem:null,//章节列表右键节点
      // 鼠标落下准备拖拽的下标
      treeRowMouseDownIndexs: [],
      treeRowMouseDownItem: null,
      // 鼠标移动时划过的下标
      treeRowMouseMoveIndexs: [],
      treeRowMouseMoveItem: null,
    };
  },
  mounted() {
  },
  methods: {
    //新建章节
    addSection(){
      addEditSection(this.http, this.baseUrl, {infoId: this.chooseScenarioId,scenarioId:this.chooseScenarioId}).then(res => {
        if (res.data.success) {
          this.$message.success("添加或修改章节成功!")
          this.getSectionList();
        } else {
          console.error(res)
        }
        }).catch(res => {
          console.error(res)
        })
    },
    //删除章节
    deleteSection(id){
      if(id)
      deleteSection(this.http,this.baseUrl,id).then(res=>{
        if(res.data.code===200){
          this.$message.success("删除成功")
          this.getSectionList();
        }
      })
    },
    //阶段重命名
    renameSection (rename, item) {
      if(!item||!item.id) return
      let data=JSON.parse(JSON.stringify(item))
      data.name=rename
      addEditSection(this.http, this.baseUrl, data).then(res => {
        if (res.data.code===200) {
          this.$message.success("重命名成功!")
          this.getSectionList()
        } else {
          console.error(res)
        }
      }).catch(res => {
        console.error(res)
      })
    },
    /**
     * 获取章节列表
     * type 1 阶段 2动画 4章节
     */
    getSectionList() {
      if(!this.chooseScenarioId) return
      getAllActionTreeListByInfoId(this.http,this.baseUrl,this.chooseScenarioId).then(res=>{
        if (res.data && res.data.code === 200) {
          this.sectionList = res.data.result ? res.data.result : [];
          //不同章节的相机和字幕时间连续
          this.sectionList.forEach(item=>{
            if(item.cameras&&item.cameras.length){
              item.cameras.map(ite=>{
                ite.startTime+=item.startTime
                return ite
              })
            }
            if(item.studioSubtitles&&item.studioSubtitles.length){
              item.studioSubtitles.map(ite=>{
                ite.startTime+=item.startTime
                ite.endTime+=item.startTime
                return ite
              })
            }
          })
          this.$emit('sectionListChange',this.sectionList);
          console.log("1111111111sectionList",this.sectionList);
      }
      })
    },
    //章节列表右键菜单
    itemContextmenu(e, item, index) {
      this.$refs.qtContextMenu.itemContextmenu(e, item, index);
    },
    //树结构右键菜单项点击事件
    contextMenuItemClick(item, contextMenu,e) {
      this.contextMenuItem=contextMenu;
      switch (item.name) {
        case "删除":
            this.deleteSection(contextMenu.item.id);
            break;
        case "重命名":
            this.resetName(e,contextMenu.event.target,contextMenu.item)
          break;
        // case "视图设置":
        //     this.$parent.setSection(contextMenu.item);
          // break;
      }
    },

    //章节重命名 event 点击事件 dom 重命名项的dom，id重命名项的id，index 重命名项所在树层级index
    resetName(event,dom,item){
        event.preventDefault();
        let that=this;
        //获取div的文本
        let oldHtml = dom.innerText;
        //创建input输入框并赋予属性值
        dom.innerHTML = "";
        let newInput = document.createElement("input");
        newInput.type = "text";
        newInput.value = oldHtml
        newInput.style.fontSize = "16px";
        newInput.style.padding = "5px";
        newInput.style.outline="none"
        newInput.style.boxSizing="border-box"
        newInput.style.width="100%"
        //将input置入div中
        dom.appendChild(newInput);
        newInput.focus();
        document.addEventListener("keydown",keyDownMethod);
        //input失焦事件
        newInput.onblur = function () {
            document.removeEventListener("keydown",keyDownMethod);
            if(newInput.value !== ''){
                dom.innerHTML = newInput.value;
                that.renameSection(newInput.value,item.props)     
            }else{
                dom.innerHTML = oldHtml
            }
        };
        function keyDownMethod(event){
            if(event.code==='Enter'){
                newInput.blur()   
            }else if(event.code==="Escape"){
                newInput.blur()   
            }
        }
    },
    //章节列表双击操作
    itemDbclickmenu(e, item, index) {
      this.$parent.switchSectionAction('action');
      this.selectNodeChange(index, item);
    },
    //章节图标项点击操作
    iconItemClick(item,index){
      this.$parent.setSection(item);
    },
    //章节列表节点选择
    selectNodeChange(index, item) {
      this.selectNodeIndex = [];
      this.selectNodeIndex.push(index);
      this.selectNodeItem = item;
      this.$emit("selectNodeItemChange", item,index);
    },
    //树拖动
    treeRowMouseDown(item, indexs) {
      this.treeRowMouseDownIndexs = indexs;
      this.treeRowMouseDownItem = item;
      document.addEventListener("mouseup", this.dragOver);
    },
    treeRowMouseMove(item, indexs) {
      if (
        this.treeRowMouseDownIndexs.length &&
        this.treeRowMouseDownIndexs.join(",") !== indexs.join(",")
      ) {
        this.treeRowMouseMoveItem = item;
        this.treeRowMouseMoveIndexs = indexs;
      }
    },
    dragOver() {
      document.removeEventListener("mouseup", this.dragOver);
      if (this.treeRowMouseDownItem && this.treeRowMouseMoveItem) {
        // let data = [this.treeRowMouseDownItem, this.treeRowMouseMoveItem];
        // dragNode(this.http, this.baseUrl, data)
        //   .then((res) => {
        //     if (res.data.code === 200) {
        //       this.$message.success("拖拽成功!");
        //       this.getActionList();
        //     } else {
        //       console.error(res);
        //     }
        //   })
        //   .catch((res) => {
        //     console.error(res);
        //   });
      }
      this.treeRowMouseDownItem = null;
      this.treeRowMouseMoveItem = null;
      this.treeRowMouseDownIndexs = [];
      this.treeRowMouseMoveIndexs = [];
    },
  },
  watch: {
    chooseScenarioId: {
      handler(newValue, oldValue) {
        this.getSectionList();
      },
      immediate: true,
    },
  },
};
</script>

<style lang="scss" scoped>
.sectionListWrapper {
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
   .sectionList {
      background: #fff;
      border: 1px solid #a8a8a8;
      flex: 1;
      overflow-y: auto;
      &::-webkit-scrollbar {
        background-color: #e5e5e5;
        width: 8px;
      }
      &::-webkit-scrollbar-thumb {
        background: #999999;
      }
    }
   .sectionListBtnContainer{
      margin-top: 4px;
      display: flex;
     .sectionListBtn {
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