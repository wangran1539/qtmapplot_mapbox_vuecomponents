<template>
  <div class="qtTable">
    <div class="qtTableMain">
      <table
        border="0"
        width="100%"
        cellpacing="0"
        cellpadding="5"
        align="center"
      >
        <thead>
          <tr>
            <th v-if="isShowCheck" style="min-width:40px">
              <tsbhCheckbox
                v-model="tableHeadObj.selected"
                :key="tableHeadObj.id"
                :node="tableHeadObj"
                @change="outTextIsBackgroundChangeEvent"
                @nodeCheckObj="headNodeCheckObj"
                class="outTextIsBackground"
              />
            </th>
            <th style="min-width:40px">序号</th>
            <th v-for="(j, index) in tableHeadObj.tableHeadList" :key="index">
              {{ j.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <!-- 表格内容 -->
          <tr
            :class="tableChooseList.indexOf(item.id) !== -1 ? 'activeTr' : 'tr'"
            v-for="(item, index) in treeData"
            :key="index"
            @click="handleTr(item)"
            @contextmenu.prevent="itemContextmenu($event, item, index)"
          >
            <td v-if="isShowCheck">
              <tsbhCheckbox
                v-model="item.selected"
                :key="item.id"
                :node="item"
                @change="outTextIsBackgroundChangeEvent"
                @nodeCheckObj="nodeCheckObj"
                class="outTextIsBackground"
              />
            </td>
            <td style="width:40px">
                <div v-if="isPagination">{{(current-1)*size+(index+1)}}</div>
                <div v-else>{{index+1}}</div>
            </td>
           <template v-if="!tableHeadObj.type">
               <td v-for="(j, ind) in tableHeadObj.tableHeadList" :key="ind">
                <template v-if="j.value==='location'">
                  <div class="locationContainer">
                    <div class="locationZhanwei">
                        <div class="locationIcon" v-html="svgConfig.qtReginalThemesLocation" v-if="item[j.value]&&item[j.value].location&&item[j.value].location.coordinates" :title="'['+item[j.value].location.coordinates+']'"></div>
                    </div>
                    <div class="locationIcon" v-html="svgConfig.qtReginalThemesSelectPoint"  @click="changePosition(item)"></div>
                  </div>
                </template>
                <template v-else>
                  <div :style="{'width': '100%'}">{{ item[j.value]}}</div>
                </template>        
            </td>
           </template>
           <template v-else-if="tableHeadObj.type==='chartStyle'||tableHeadObj.type==='areaColor' || tableHeadObj.type==='detailConfig'">
               <td v-for="(j, ind) in tableHeadObj.tableHeadList" :key="ind">
                <template v-if="j.value==='picPath'">
                  <label  v-if="item.type==='0'" :for="'colorConfigSetItemIcon'+index" class="colorConfigSetItemIcon" >
                      <span v-if="!item.picPath">+</span>
                      <img v-if="item.picPath" :src="item.picPath" style="width:100%;height:100%">
                  </label>
                  <input type="file" :id="'colorConfigSetItemIcon'+index"  style="display:none" @change="addFile($event,item)">
                </template>
                <template v-else-if="j.value==='color'">
                  <qtColorEdit  class="colorConfigSetItemInput"
                        v-model="item.color"
                        :colorPicker="true" 
                        @change="changeColor($event,item)"/>
                </template>
                <template v-else-if="j.value==='transparency'">
                  <div class="valueScopeContainer" @dblclick="changeScope($event,'transparency',item,index)">
                      {{item.transparency}}
                  </div>
                </template>
                <template v-else-if="j.value==='chartStyleOption'">
                  <div class="tableOptiontextContainer">
                    <!-- <span class="tableOptiontext" v-if="item.type==='0'" @click="moveUp(item,index)">上移</span>
                    <span class="tableOptiontext" v-if="item.type==='0'" @click="moveDown(item,index)">下移</span> -->
                    <span class="tableOptiontext" @click="deleteItem(item,index)">删除</span>
                  </div>
                </template>
                <template v-else-if="j.value==='areaColorOption'">
                  <div class="tableOptiontextContainer">
                    <span class="tableOptiontext" @click="deleteItem(item,index)">删除</span>
                  </div>
                </template>
                <template v-else-if="j.value==='detailConfigOption'">
                  <div class="tableOptiontextContainer">
                    <span class="tableOptiontext" @click="editItem(item,index)">编辑</span>
                    <!-- <span class="tableOptiontext"  @click="moveUp(item,index)">上移</span>
                    <span class="tableOptiontext" @click="moveDown(item,index)">下移</span> -->
                    <span class="tableOptiontext" @click="deleteItem(item,index)">删除</span>
                  </div>
                </template>
                <template v-else-if="j.value==='name'">
                  <div v-if="item.type==='1'" class="tableValueContainer">
                    <div class="valueScopeContainer" @dblclick="changeScope($event,'minValue',item,index)" :title="item.minValue">
                      {{item.minValue}}
                    </div>
                    <span>-</span>
                    <div class="valueScopeContainer" @dblclick="changeScope($event,'maxValue',item,index)" :title="item.maxValue">
                      {{item.maxValue}}
                    </div>
                  </div>
                  <div v-else :style="{'width': '100%'}">{{ item.name}}</div>
                 
                </template>
                 
                <template v-else>
                  <div :style="{'width': '100%'}">{{ item[j.value]}}</div>
                </template>        
            </td>
           </template>
           
          </tr>
          <tr v-if="colorSetType===1 || colorSetType===2"  class="tr">
            <td style="width:40px">
                <div >{{treeData.length+1}}</div>
            </td>
            <td v-for="(j, ind) in tableHeadObj.tableHeadList" :key="ind" >
               <div class="tableOptiontextContainer" v-if="ind===0">
                  <div class="tableOptiontext" v-if="colorSetType===2">
                    <span @click="addWrapperItem">增加</span> 
                    <listSelectWrapper ref="listSelectWrapper" :selectList="wrapperList" @select="addItem"/>
                  </div>
                  <span class="tableOptiontext" @click="addItem" v-if="colorSetType===1">增加</span>
                  <span class="tableOptiontext" @click="averageNumberLevel" v-if="colorSetType===1">平均等级数值</span>
              </div>
            </td>
          </tr>
        <qtContextMenu
          :contextMenuList="contextMenuList"
          :contextMenuTypeConfig="contextMenuTypeConfig"
          ref="qtContextMenu"
          @contextMenuItemClick="contextMenuItemClick"
        />
        </tbody>
      </table>
    </div>
    <div class="qtTableFoot" v-if="isPagination">
      <qtPagination
        :total="desserts.length"
        :size='size'
        :current='current'
        @currentChange="currentChange"
        :isShowSizeChange="false"
      />
  </div>
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
import listSelectWrapper from "./listSelectWrapper.vue"
export default {
  props: ["tableHeadObj", "desserts", "tableChooseList",'includesSelect','isShowCheck','contextMenuList',"isPagination",'size',"colorSetType","wrapperList"],
  components:{listSelectWrapper},
  data() {
    return {
      svgConfig,
      selectValue: 0,
      nowChangeItem: {},
      current:1,
      treeData:[]
    };
  },
  methods: {
    outTextIsBackgroundChangeEvent(val) {
    },
    headNodeCheckObj(val){
      this.desserts.map(item=>{
        item.selected=val.selected?true:false;
        return item
      })
      this.$emit("headNodeCheckObj", val);
    },
    nodeCheckObj(val) {
      if(this.desserts.some(item=>!item.selected)) {
        this.tableHeadObj.selected=false
      }else{
        this.tableHeadObj.selected=true
      }
      this.$emit("nodeCheckObj", val);
    },
    handleTr(val) {
      this.$emit("handleTr", val);
    },
    itemContextmenu(e, item, index) {
      if(this.contextMenuList &&this.contextMenuList.length){
        this.$refs.qtContextMenu.itemContextmenu(e, item, index);
      }
    },
    contextMenuItemClick(item,contextMenu,e){
      this.$emit("contextMenuItemClick",item,contextMenu,e)
    },
    changePosition(item){
      this.$message.success('进入选点模式！')
      this.nowChangeItem = JSON.parse(JSON.stringify(item))
      map.on('click',this.handleClick)
    },
    handleClick(e){
      const marker = new mapboxgl.Marker().setLngLat(e.lngLat).addTo(map)
      let coordinates = [e.lngLat.lng,e.lngLat.lat]
      this.$emit('changeLocation',coordinates,this.nowChangeItem)
      setTimeout(() => {
        marker.remove()
      }, 5000);
      map.off('click',this.handleClick)
    },
    //页数改变
    currentChange(e){
      this.current=e
      this.treeData=this.desserts.slice((e-1)*this.size,e*this.size)
    },
    //添加文件
    addFile(e,item){
      this.$emit("addFile",e,item)
    },
    //更改颜色
    changeColor(e,item){
      this.$emit("changeColor",e,item)
    },
    //上移
    moveUp(item,index){
      this.$emit("moveUp",item,index)
    },
    //下移
    moveDown(item,index){
      this.$emit("moveDown",item,index)
    },
    //删除
    deleteItem(item,index){
      this.$emit("deleteItem",item,index)
    },
    //编辑
    editItem(item,index){
      this.$emit("editItem",item,index)
    },
    //添加面板项
    addWrapperItem(){
      this.$nextTick(()=>{
        this.$refs.listSelectWrapper[0].open()
      })
    },
    //改变数值范围
    changeScope(event,type,item,index){
            event.preventDefault();
            let dom=event.target;
            let that=this;
            //获取div的文本
            let oldHtml = dom.innerText;
            //创建input输入框并赋予属性值
            dom.childNodes[0].data = "";
            let newInput = document.createElement("input");
            newInput.type = "number";
            newInput.value = oldHtml;
            newInput.style.fontSize = "16px";
            newInput.style.padding = "5px";
            newInput.style.outline="none"
            newInput.style.boxSizing="border-box"
            newInput.style.width="60px"
            newInput.style.height="30px"
            //将input置入div中
            dom.appendChild(newInput);
            newInput.focus();
            //input失焦事件
            newInput.onblur = function () {
                if(newInput.value !== '' && newInput.value !== null){
                    dom.removeChild(newInput)
                    dom.childNodes[0].data = newInput.value;
                    item[type]=Number(newInput.value)
                    that.$emit("changeScope",item)   
                }else{
                    dom.childNodes[0].data = oldHtml
                }
                that.$forceUpdate()
            };
    },
    //增加项
    addItem(item){
      this.$emit("addItem",item)
    },
    //平均等级数值
    averageNumberLevel(){
      this.$emit("averageNumberLevel")
    }


  },
  watch:{
    desserts:{
      handler(val){
        if(this.isPagination){
          this.treeData=this.desserts.slice((this.current-1)*this.size,this.current*this.size)
        }else{
          this.treeData=this.desserts
        } 
      },
      immediate:true
    }
  }
};
</script>

<style lang="scss" scoped>
.qtTable {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  .qtTableMain {
    // width: 100%;
    // overflow-y: auto;
    flex: 1;
    .tr:nth-child(2n) {
      background-color: rgba(109, 109, 111, 0.1);
    }
    table {
      border-spacing: collapse;
      border-spacing: 0;
      background-color: #fff;
    }
    .tr {
      cursor: pointer;
      text-align: center;
    }
    .tr:hover {
      background-color: #ffe699;
    }
    .activeTr {
      background-color: #ffe699;
    }
    table th {
        background-color: rgba(45, 45, 46, 0.2);
        text-align: center;
        padding: 5px;
        border: 1px solid #949494;
        font-weight: 500;
        min-width: 80px;
    }
    table td {
      text-align: center;
      padding: 5px;
      border: 1px solid #949494;
      white-space: nowrap;
    }
    .outTextIsBackground {
      margin-left: 3px;
    }
    select {
      width: 100%;
      height: 100%;
      border: none;
      background: none;
      font-size: 16px;
      text-align: center;
    }
    .select {
      color: #aaa;
    }
    .chooseSelect {
      color: #000;
    }
    .select:focus,
    .chooseSelect:focus {
      border: none;
      outline: none;
    }
    .option {
      width: 100%;
      margin-top: 15px;
    }
  }
  .qtTableFoot {
    position: absolute;
    bottom: 10px;
  }
  .colorConfigSetItemIcon{
    width: 30px;
    height: 30px;
    display: flex;
    font-size: 20px;
    margin: 0 auto;
    cursor: pointer;
    user-select: none;
  }
  .colorConfigSetItemInput{
    width: 100%;
    height: 30px;
  }
  .tableOptiontextContainer{
    display: flex;
    grid-gap: 10px;
    justify-content: center;
    align-items: center;
    .tableOptiontext{
      cursor: pointer;
      color: #657c9c;
      position: relative;
    }
  }
  .tableValueContainer{
    display: flex;
    justify-content: center;
    align-items: center;
    .valueScopeContainer{
      width: 60px;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
    }

  }
  
}
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  width: 6px;
  background: rgba(218, 218, 218);
}
::-webkit-scrollbar-thumb {
  background-color: rgb(146, 146, 146);
  background-clip: padding-box;
  min-height: 28px;
  transition: background-color 0.3s;
  cursor: pointer;
}
::-webkit-scrollbar-thumb:hover {
  background-color: rgb(146, 146, 146);
}
.locationContainer{
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  justify-content: center;
  align-items: center;
  grid-gap: 10px;
  .locationZhanwei{}

  .locationIcon{
    width: 16px;
    height: 16px;
    float: right;
    cursor: pointer;
  }
}
</style>