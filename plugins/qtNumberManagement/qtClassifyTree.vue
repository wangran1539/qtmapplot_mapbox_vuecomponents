<template>
    <!-- 地图数据 -->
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
              v-model="node.isCheck"
              :key="node.userId"
              :node="node"
              @change="outTextIsBackgroundChangeEvent"
              @nodeCheckObj="nodeCheckObj"
              class="outTextIsBackground" />
            <div class="qtTreeLiNameText" @click="toggle(node)">
              <span class="qtTreeLiNameTextL">
                {{node.nickName}}
              </span>
            </div>
          </div>
          <div v-if="node.children && node.open">
            <qtShareTree :treeData="node.children"  @nodeObj="nodeObj" @changeOpen="changeOpen" />
          </div>
        </li>
      </ul>
  </template>
   
  <script>
  
  export default {
    props: [ 'treeData'],
    name:"qtClassifyTree",
    data () {
      return {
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
      toggle(node){
        // node.open = !node.open;
        this.$emit('changeOpen', node)
      },
      changeOpen(val){
        this.$emit('changeOpen', val)
      },
      outTextIsBackgroundChangeEvent(val){
      },
      nodeCheckObj(val,checked){
        this.$emit('nodeObj',val,checked)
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
    },
    beforeDestroy () { },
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
        }
        .qtTreeLiNameTextLR{
          width: calc(100% - 35px);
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
  }
  </style>