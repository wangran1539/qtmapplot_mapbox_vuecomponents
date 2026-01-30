<template>
    <ul class="qtTree">
      <li class="qtTreeLi" v-for="(node,index) in treeData" :key="index" :style="node.children ? 'margin-left:20px' : 'margin-left:35px !important'">
        <div class="qtTreeLiName">
          <div class="qtSelectBtn"
          v-if="node.children"
          :style="`transform: rotate(${node.open ? -135 : -225 }deg);`"
          @click="toggle(node)"
          >
          </div>
          <tsbhCheckbox
            v-if="node.children ? node.showCheckBox : node.showCheckBox"
            v-model="node.isCheck"
            :key="node.id"
            :node="node"
            @change="outTextIsBackgroundChangeEvent"
            @nodeCheckObj="nodeCheckObj"
            class="outTextIsBackground" />
          <div :class="activeChooseList.indexOf(node.id) !== -1 ? 'activeQtTreeLiNameText' : 'qtTreeLiNameText'" @click="toggle(node)" @contextmenu.prevent="itemContextmenu($event,node,index)">
            <span class="smallbtnImg2" v-html="svgConfig.broadcastingEditFadeIn" v-if="isShowIcon && node.type !== 'DataSet'"></span>
            <span :class="isShowLevel ? 'qtTreeLiNameTextLR' : isShowIcon ?'qtTreeLiNameTextL' : 'qtTreeLiNameTextLN'" :title="node.name" @dblclick="resetName(node)">
              {{node.name}}
            </span>
            <div class="treeLiRightIconList">
              <div class="smallbtnImg1" v-for="(value,key,index) in node.presentInfo" :key="index">
                <div class="smallbtnImg" v-html="svgConfig[key]" v-if="isShowIcon && value" :title="getIconName(key)">
                </div>
              </div>
              <!-- <span class="smallbtnImg1" v-html="svgConfig.broadcastingEditObjFilterArrow" v-show="isShowIcon"></span>
              <span class="smallbtnImg1" v-html="svgConfig.broadcastingEditObjFilterExplicitImplicit" v-show="isShowIcon"></span>
              <span class="smallbtnImg1" v-html="svgConfig.qtActionAct" v-show="isShowIcon"></span>
              <span class="smallbtnImg1" v-html="svgConfig.localLabel" v-show="isShowIcon"></span> -->
            </div>
            <span class="qtTreeLiNameTextR" v-show="isShowLevel">{{ getDisplayLevel(node.displayLevel) }}</span>
          </div>
        </div>
        <div v-if="node.children && node.open">
          <qtTree :treeData="node.children" :isShowLevel="isShowLevel" :isShowIcon="isShowIcon" @nodeObj="nodeObj" @changeOpen="changeOpen" @contextmenu="contextmenu" :activeChooseList="activeChooseList" @resetName="resetName"/>
        </div>
      </li>
    </ul>
</template>
 
<script>
import svgConfig from "@p/svgConfig";

export default {
  props: ['http', 'baseUrl', 'treeData','isShowLevel','checkIdList','activeChooseList','isShowIcon'],
  name:"qtTree",
  data () {
    return {
      svgConfig,
    };
  },
  watch: {
    checkIdList(val){
      if(val.length === 0){
        this.treeData.forEach(item => {
            item.isCheck = false
            if(item.children){
              item.children.forEach(j => {
                j.isCheck = false
                if(j.children){
                  j.children.forEach(k => {
                    k.isCheck = false
                  })
                }
              })
            }
          })
      }else{
        val.forEach(i => {
          this.treeData.forEach(item => {
            if(item.id === i){
              item.isCheck = true
            }else{
              if(item.children){
                item.children.forEach(j => {
                  if(j.id === i){
                    j.isCheck = true
                    if(j.children){
                      j.children.forEach(k => {
                        k.isCheck = true
                      })
                    }
                  }
                })
              }
            }
          })
        })
      }
    }
  },
  mounted () {
  },
  methods: {
    getIconName(val){
      switch (val) {
        case 'abbreviation':
          return '标注'
        case 'StrikeCapability':
          return '探测'
        case 'DetectAbility':
          return '打击'
        case 'CarryingPlatform':
          return '平台'
      }
    },
    toggle(node){
      // node.open = !node.open;
      this.$emit('changeOpen', node)
    },
    changeOpen(val){
      this.$emit('changeOpen', val)
    },
    outTextIsBackgroundChangeEvent(val){
    },
    nodeCheckObj(val){
      this.$emit('nodeObj',val)
    },
    nodeObj(val){
      this.$emit('nodeObj',val)
    },
    getNode(val){
      this.getChildrenNode(this.treeData,val)
    },
    // 子级递归查找
    getChildrenNode(data,val){
      data.forEach(j => {
        if(j.id == val){
          return j
        }else{
          if(j.children){
            this.getChildrenNode(j.children)
          }
        }
      })
    },
    itemContextmenu(e,item,index){
      this.$emit('contextmenu',{e:e,item:item,index:index,listIndex:0})
    },
    contextmenu(val){
      this.$emit('contextmenu',val)
    },
    getDisplayLevel(val){
      switch (val) {
        case 1:
          return "一级"
        break;
        case 2:
          return "二级"
        break;
        case 3:
          return "三级"
        break;
        case 4:
          return "四级"
        break;
      }
    },
    resetName(node){
        this.$emit("resetName",node)
    },
  },
};
</script>

<style lang="scss" scoped>
.qtTree {
  list-style-type: none;
  user-select: none;
  .qtTreeLi {
    width: calc(100% - 20px);
    cursor: pointer;
    .qtTreeLiName{
      width: 100%;
      height: 25px;
      display: flex;
      align-items: center;
      .qtSelectBtn {
        box-sizing: unset;
        width: 4.5px;
        height: 4px;
        border-top: 1px solid #000;
        border-left: 1px solid #000;
        transition: all 0.4s;
        cursor: pointer;
        user-select: none;
        margin-right: 10px;
      }
      .outTextIsBackground{
        margin-right: 10px;
      }
      .qtTreeLiNameTextP{
        width: 100%;
        height: 100%;
        font-weight: 700;
        line-height: 25px;
      }
      .qtTreeLiNameText{
        width: 100%;
        height: 100%;
        font-weight: 400;
        line-height: 25px;
      }
      .activeQtTreeLiNameText{
        width: 100%;
        height: 100%;
        font-weight: 400;
        line-height: 25px;
        background-color: #ffe699;
      }
      .qtTreeLiNameTextL{
        float: left;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        width: calc(100% - 130px);
      }
      .qtTreeLiNameTextLN{
        float: left;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        width: calc(100% - 60px);
      }
      .qtTreeLiNameTextLR{
        width: calc(100% - 125px);
        float: left;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qtTreeLiNameTextR{
        width: 32px;
        float: right;
      }
      .qtTreeLiNameTextP:hover , .qtTreeLiNameText:hover{
        background-color: #ffe699;
      }
    }
  }
  .treeLiRightIconList{
    float: right;
    .smallbtnImg1{
      display: block;
      float: right;
      user-select: none;
      cursor: pointer;
      .smallbtnImg{
        width: 20px;
        height: 20px;
        margin-left: 5px;
        margin-top: 2.5px;
      }
    }
  }
  .smallbtnImg2{
    width: 20px;
    height: 20px;
    margin-right: 5px;
    margin-top: 2.5px;
    display: block;
    float: left;
    user-select: none;
    cursor: pointer;
  }
}
</style>