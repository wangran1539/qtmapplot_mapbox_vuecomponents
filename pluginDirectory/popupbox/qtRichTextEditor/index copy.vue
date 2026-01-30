<template>
  <div class="qtRichTextEditorWrapper" v-if="showFlag === 'rich'">
    <div
      class="qtRichTextEditorContent"
      :style="`width:${richInfo.width}px;height:${richInfo.height}px;top:${richInfo.top}px;left:${richInfo.left}px;`"
      @mouseenter="isInContent = true"
      @mouseleave="isInContent = false"
    >
      <div
        class="editor-container editor-container_document-editor editor-container_include-style editor-container_include-fullscreen"
        ref="editorContainerElement"
      >
        <div class="editor-container__toolbar" ref="editorToolbarElement"></div>
        <div class="editor-container__editor-wrapper">
          <div class="editor-container__editor">
            <ckeditor
              ref="ckeditorRef"
              v-model="richInfo.content"
              :editor="editor"
              :config="editorConfig"
              @ready="onReady"
              @input="onChange"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import pluginsManager from "@p/js/manager";
import {
  DecoupledEditor,
  Alignment,
  Autoformat,
  AutoImage,
  AutoLink,
  Autosave,
  BalloonToolbar,
  Base64UploadAdapter,
  BlockQuote,
  Bold,
  Code,
  CodeBlock,
  Emoji,
  Essentials,
  FontBackgroundColor,
  FontColor,
  FontFamily,
  FontSize,
  Fullscreen,
  GeneralHtmlSupport,
  Heading,
  Highlight,
  HorizontalLine,
  ImageBlock,
  ImageCaption,
  ImageEditing,
  ImageInline,
  ImageInsert,
  ImageInsertViaUrl,
  ImageResize,
  ImageStyle,
  ImageTextAlternative,
  ImageToolbar,
  ImageUpload,
  ImageUtils,
  Indent,
  IndentBlock,
  Italic,
  Link,
  LinkImage,
  List,
  ListProperties,
  MediaEmbed,
  Mention,
  Paragraph,
  RemoveFormat,
  SpecialCharacters,
  SpecialCharactersArrows,
  SpecialCharactersCurrency,
  SpecialCharactersEssentials,
  SpecialCharactersLatin,
  SpecialCharactersMathematical,
  SpecialCharactersText,
  Strikethrough,
  Style,
  Subscript,
  Superscript,
  Table,
  TableCaption,
  TableCellProperties,
  TableColumnResize,
  TableProperties,
  TableToolbar,
  TodoList,
  Underline,
} from "@pd/common/ckeditor/ckeditor5/ckeditor5.js";
import translations from "@pd/common/ckeditor/ckeditor5/translations/zh-cn.js";
// import "@pd/common/ckeditor/ckeditor5/ckeditor5-editor.css";
// import "@pd/common/ckeditor/ckeditor5/ckeditor5-content.css";
// import "@pd/common/ckeditor/ckeditor5/ckeditor5.css";
// import "@pd/common/ckeditor/style.css";
import ckeditorVue from "@pd/common/ckeditor/index.js";
// import {domToPng} from "@p/js/class/utils/modern-screenshot.mjs"

export default {
  name: "qtRichTextEditor",
  props: ["http", "baseUrl"],
  components: { ckeditor: ckeditorVue },
  data() {
    return {
      isInContent: false,
      showFlag: false,
      richInfo: { width: 0, height: 0, left: 0, top: 0, content: "" },
      editor: DecoupledEditor,
      editorConfig: {
        language: "zh-cn",
        licenseKey: "GPL",
        translations: [translations],
        toolbar: {
          items: [
            "undo",
            "redo",
            "|",
            "heading",
            "|",
            "fontSize",
            "fontFamily",
            "fontColor",
            "fontBackgroundColor",
            "|",
            "bold",
            "italic",
            "underline",
            "strikethrough",
            "subscript",
            "superscript",
            "code",
            "removeFormat",
            "|",
            "specialCharacters",
            "horizontalLine",
            "link",
            "insertImage",
            "mediaEmbed",
            "insertTable",
            "highlight",
            "blockQuote",
            "codeBlock",
            "|",
            "alignment",
            "|",
            "bulletedList",
            "numberedList",
            "todoList",
            "outdent",
            "indent",
          ],
          shouldNotGroupWhenFull: true,
        },
        plugins: [
          Alignment,
          AutoImage,
          AutoLink,
          Autosave,
          BalloonToolbar,
          Base64UploadAdapter,
          BlockQuote,
          Bold,
          Code,
          CodeBlock,
          Essentials,
          FontBackgroundColor,
          FontColor,
          FontFamily,
          FontSize,
          Fullscreen,
          Heading,
          Highlight,
          HorizontalLine,
          ImageBlock,
          ImageCaption,
          ImageEditing,
          ImageInline,
          ImageInsert,
          ImageInsertViaUrl,
          ImageResize,
          ImageStyle,
          ImageTextAlternative,
          ImageToolbar,
          ImageUpload,
          ImageUtils,
          Indent,
          IndentBlock,
          Italic,
          Link,
          LinkImage,
          List,
          ListProperties,
          MediaEmbed,
          Paragraph,
          RemoveFormat,
          SpecialCharacters,
          SpecialCharactersArrows,
          SpecialCharactersCurrency,
          SpecialCharactersEssentials,
          SpecialCharactersLatin,
          SpecialCharactersMathematical,
          SpecialCharactersText,
          Strikethrough,
          Subscript,
          Superscript,
          Table,
          TableCaption,
          TableCellProperties,
          TableColumnResize,
          TableProperties,
          TableToolbar,
          TodoList,
          Underline,
        ],
        balloonToolbar: [
          "bold",
          "italic",
          "|",
          "link",
          "insertImage",
          "|",
          "bulletedList",
          "numberedList",
        ],
        fontFamily: {
          supportAllValues: true,
        },
        fontSize: {
          options: [10, 12, 14, "default", 18, 20, 22],
          supportAllValues: true,
        },
        heading: {
          options: [
            {
              model: "paragraph",
              title: "Paragraph",
              class: "ck-heading_paragraph",
            },
            {
              model: "heading1",
              view: "h1",
              title: "Heading 1",
              class: "ck-heading_heading1",
            },
            {
              model: "heading2",
              view: "h2",
              title: "Heading 2",
              class: "ck-heading_heading2",
            },
            {
              model: "heading3",
              view: "h3",
              title: "Heading 3",
              class: "ck-heading_heading3",
            },
            {
              model: "heading4",
              view: "h4",
              title: "Heading 4",
              class: "ck-heading_heading4",
            },
            {
              model: "heading5",
              view: "h5",
              title: "Heading 5",
              class: "ck-heading_heading5",
            },
            {
              model: "heading6",
              view: "h6",
              title: "Heading 6",
              class: "ck-heading_heading6",
            },
          ],
        },
        image: {
          toolbar: [
            "toggleImageCaption",
            "imageTextAlternative",
            "|",
            "imageStyle:inline",
            "imageStyle:wrapText",
            "imageStyle:breakText",
            "|",
            "resizeImage",
          ],
        },
        link: {
          addTargetToExternalLinks: true,
          defaultProtocol: "https://",
          decorators: {
            toggleDownloadable: {
              mode: "manual",
              label: "Downloadable",
              attributes: {
                download: "file",
              },
            },
          },
        },
        list: {
          properties: {
            styles: true,
            startIndex: true,
            reversed: true,
          },
        },
        // placeholder: 'Type or paste your content here!',
        table: {
          contentToolbar: [
            "tableColumn",
            "tableRow",
            "mergeTableCells",
            "tableProperties",
            "tableCellProperties",
          ],
        },
      },
    };
  },
  created() {
    this.PA = pluginsManager.addClass({
      REQUEST: this.http,
      URLCONFIG: this.baseUrl,
      CLASS: "plotAttribute",
    });
    this.PA.on("richPopupFlagChange", (e) => {
      this.showFlag = e;
      if (this.showFlag === "rich") {
        this.PA.MU.lock();
      } else {
        this.PA.MU.unlock();
      }
    });
    this.PA.on("emitRichInfo", (e) => {
      this.richInfo = e;
    });
    this.addDragEvent();
    // document.getElementsByTagName('link')[0].href
  },
  beforeDestroy() {},
  methods: {
    addDragEvent() {
      document.addEventListener("mousedown", () => {
        if (this.showFlag === "rich" && !this.isInContent) {
          this.PA.U.mouseDown(
            () => {
              this.showFlag = "";
            },
            () => {
              this.PA.refreshRichInfo();
            }
          );
        }
      });
    },
    onReady(editor) {
      this.editorInstance = editor;
      [...this.$refs.editorToolbarElement.children].forEach((child) =>child.remove());
      this.$refs.editorToolbarElement.appendChild(editor.ui.view.toolbar.element);
    },
    onChange(val) {
      if(!this.editorInstance) return

      this.PA.richContentChange(val,this.editorInstance.ui.view.editable.element.innerHTML);
      // domToPng(this.editorInstance.ui.view.editable.element).then(dataUrl=>{
      //   this.PA.richContentChange(val,dataUrl);
      //   // console.log(dataUrl);
      //   // const link = document.createElement("a")
      //   // link.download = "a.png"
      //   // link.href = dataUrl
      //   // link.click()
      // })
      
    },
  },
};
</script>

<style lang="scss" scoped>
.qtRichTextEditorWrapper {
  .qtRichTextEditorContent {
    position: fixed;
    .editor-container {
      height: 100%;
      width: 100%;
    }
    .editor-container__toolbar {
      position: absolute;
      bottom: calc(100% + 2px);
    }
    .editor-container__editor-wrapper {
      height: calc(100% - 4px);
      width: calc(100% - 4px);
      padding-left: 2px;
      padding-top: 2px;
      background-color: #fff;
      color: #333;
      position: relative;
    }
  }
}
</style>
<style>
:root {
  --ck-z-default: 1200;
}
</style>