<template>
  <div class="qtContextMenuWrapper">
    <div
      class="contextMenuContent"
      ref="contextMenuContent"
      v-show="isShowContextMenu"
      :style="`top:${contextMenu.top}px;left:${contextMenu.left}px;`"
    >
      <div
        v-for="(item, index) in contextMenuList[contextMenu.listIndex]"
        :key="index"
        @mousedown="contextMenuItemClick($event,item)"
        :class="`contextMenuRow${item.type || ''}`"
        :style="{ color: item.disabled ? '#ccc' : '#000000' }"
      >
        <span v-if="item.icon" v-html="svgConfig[item.icon]" class="btnImg"></span>
        {{ item.name || item.label || "" }}
      </div>
    </div>
    <!-- 隐藏input用于实现失焦 -->
    <input
      class="contextMenuHideInput"
      ref="contextMenuHideInput"
      @blur="closeMenu"
      @focus="openMenu"
      type="text"
    />
  </div>
</template>
  
  <script>
import svgConfig from "@p/svgConfig";
export default {
  name: "qtContextMenu",
  props: {
    contextMenuList: {
      type: Array,
      default: () => {
        return [];
      },
    },
    contextMenuTypeConfig: {
      type: Array,
      default: () => {
        return [];
      },
    },
    contextMenuType: {
      type: String,
      default: () => {
        return 'type';
      },
    },
    
  },
  data() {
    return {
      svgConfig,
      isShowContextMenu: false,
      contextMenu: { top: 100, left: 100, index: [], listIndex: 0 },
    };
  },
  methods: {
    closeMenu() {
      this.isShowContextMenu = false;
    },
    openMenu() {
      this.isShowContextMenu = true;
    },
    itemContextmenu(e, item, index,str,strItem) {
      let listIndex = 0;
      if (this.contextMenuTypeConfig.length > 0) {
        listIndex = this.contextMenuTypeConfig.indexOf(item[this.contextMenuType]);
      }
      if(listIndex === -1) return
      this.contextMenu.listIndex = listIndex;
      this.contextMenu.item = item;
      this.contextMenu.index = index;
      this.contextMenu.event=e;
      this.contextMenu.top = e.clientY;
      this.contextMenu.left = e.clientX;
      if(str && strItem) this.contextMenu[str] = strItem;
      this.$refs.contextMenuHideInput.focus();
      this.openMenu()
      this.$nextTick(()=>{
        let dom=this.$refs.contextMenuContent
        if(Number(e.clientY)+Number(dom.offsetHeight)>document.body.offsetHeight){
           this.contextMenu.top = e.clientY-Number(dom.offsetHeight);
        }
      })
    },
    contextMenuItemClick(e,item) {
      if(!item.disabled)
      this.$emit("contextMenuItemClick",item,this.contextMenu,e);
    },
  },
};
</script>
  
  <style lang="scss" scoped>
.qtContextMenuWrapper {
  .contextMenuContent {
    position: fixed;
    background: #fff;
    border: solid 1px #7f7f7f;
    padding: 6px;
    z-index: 100;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
    min-width: 100px;
    .contextMenuRow {
      display: flex;
      cursor: pointer;
      user-select: none;
      padding: 2px;
      &:hover {
        background: #ffe699;
      }
    }
    .contextMenuRowDashline {
      height: 1px;
      border-bottom: 1px solid #d9d9d9;
    }
    .btnImg{
      width: 20px;
      margin-right: 6px;
    }
  }
  .contextMenuHideInput {
    position: fixed;
    width: 0px;
    height: 0px;
    overflow: hidden;
    max-width: 0px;
    max-height: 0px;
    border: 0;
    left: -100%;
    top: -100%;
  }
}
</style>