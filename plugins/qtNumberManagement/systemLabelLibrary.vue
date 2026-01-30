<template>
  <div class="systemLabelLibrary">
    <div class="smallMode_head">系统标号库</div>
    <div class="smallMode_body">
      <div class="libraryList">
        <div
          class="itemLibrary"
          v-for="item in libraryList"
          :key="item.id"
          @contextmenu.prevent="itemContextmenu($event, item)"
        >
          {{ item.label }}
        </div>
      </div>
      <button class="libraryImport" @click="uploadFile(false)">导入标号库</button>
    </div>
    <!-- 右击菜单 -->
    <qtContextMenu
      :contextMenuList="contextMenuList"
      ref="qtContextMenu"
      @contextMenuItemClick="contextMenuItemClick"
    />
  </div>
</template>

<script>
export default {
  name: "systemLabelLibrary",
  props: ["baseUrl", "http"],
  data() {
    return {
      libraryList: [
        {
          label: "JunBiao标号库",
          id: "jbbhk",
        },
        {
          label: "XXX专业标号库",
          id: "XXXbhk",
        },
        {
          label: "自定义标号库",
          id: "zdybhk",
        },
      ],
      contextMenuList: [[{ name: "导出" }, { name: "删除" }]],
    };
  },
  methods: {
    itemContextmenu(e, item, index) {
      this.$refs.qtContextMenu.itemContextmenu(e, item, index);
    },
    contextMenuItemClick(item, contextMenu) {
      console.log(contextMenu.item);
      let systemLibraryitem = contextMenu.item;
      switch (item.name) {
        case "删除":
          break;
        case "导出":
          break;
      }
    },
    uploadFile(flag){//是否保留原有objid
      let fileInput = document.createElement('input')
      fileInput.type = 'file'
      fileInput.addEventListener('change',fe=>{
        let file = fe.target.files[0]
        console.log(file,fe);
      })
      fileInput.click()
    },
  },
};
</script>

<style lang="scss" scoped>
.systemLabelLibrary {
  width: 100%;
  margin-top: 20px;
  .smallMode_head {
    color: #3074b0;
    font-weight: bold;
  }
  .smallMode_body {
    width: 100%;
    padding: 10px 10px 40px 10px;
    box-sizing: border-box;
    height: 200px;
    .libraryList {
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      max-height: 100%;
      overflow: auto;
      background: #fff;
      // display: flex;
      padding: 10px;
      flex-wrap: wrap;
      border: 1px solid #808080;
      .itemLibrary {
        display: flex;
        align-items: center;
        justify-content: center;
        // width: 25%;
        padding: 4px;
        cursor: pointer;
        user-select: none;
        &:hover {
          background: #ffe699;
        }
      }
      &::-webkit-scrollbar {
        background-color: #dadada;
        width: 5px;
        height: 2px;
      }

      &::-webkit-scrollbar-thumb {
        background: #c4c4c4;
      }
    }
    .libraryImport {
      margin: 8px auto 0;
      border: 1px solid #000;
      font-size: 16px;
      border-radius: 6px;
      display: block;
      padding: 4px 30px;
      cursor: pointer;
    }
  }
}
</style>