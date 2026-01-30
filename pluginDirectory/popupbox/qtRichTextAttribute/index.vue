<template>
  <div class="qtRichTextAttribute">
    <div class="tsbhStyleContainerContentTextRow">
      <!-- <tsbhSelect type='contentTextIndex'
                  v-model="contentTextIndex"
                  @change="contentTextIndexChangeEvent"
                  label="索引"
                  :selectList="textIndexSelectList"
                  class="textIndex" /> -->
        <div style="border: 1px solid #ccc; margin-top: 10px;">
            <!-- 工具栏 -->
            <Toolbar
                style="border-bottom: 1px solid #ccc"
                :editor="editorRef"
                :defaultConfig="toolbarConfig"
                :mode="mode"
            />
            <!-- 编辑器 -->
            <Editor
                style="height: 400px; overflow-y: hidden;"
                :defaultConfig="editorConfig"
                :value="html"
                :mode="mode"
                @onChange="onChange"
                @onCreated="onCreated"
            />
        </div>
    </div>
    <!-- <div class="tsbhStyleContainerContentTextRow">
      <tsbhSelect type='fontType'
                  v-model="indexFontType"
                  @change="indexFontTypeChangeEvent"
                  label="字体"
                  :selectList="fontTypeSelectList"
                  class="fontType" />
      <tsbhNumberInput class="contentTextSize"
                       v-model="indexFontSize"
                       @change="indexFontSizeChangeEvent" />
      <tsbhColorBox class="contentTextColor"
                    @colorBoxClick="contentTextColorBoxClick"
                    v-model="contentTextColor"
                    @change="contentTextColorChangeEvent"
                    colorType="text" />
      <tsbhBoldSwitch class="contentTextBold"
                      v-model="indexTextIsBold"
                      @change="indexTextIsBoldChangeEvent" />
      <tsbhItalicsSwitch class="contentTextItalics"
                         v-model="indexTextIsItalics"
                         @change="indexTextIsItalicsChangeEvent" />
    </div> -->
  </div>
</template>

<script>
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import {SlateTransforms} from '@wangeditor/editor'
import { onBeforeUnmount , shallowRef , computed } from 'vue'
export default {
  name: 'qtRichTextAttribute',
  props: ["value",'defaultAttribute',],
  // model: {
  //   prop: "value",
  //   event: "change",
  // },
  components: { Editor, Toolbar },
  data () {
    return {
          html:"",
          contentTextIndex: '索引1',
          indexTextContent: '',//索引文字内容
          indexFontType: '黑体',//索引文字字体
          indexFontSize: 15,
          indexTextIsBold: false,
          indexTextIsItalics: false,
          contentTextColor: 'rgb(255,0,0)',
          textIndexSelectList: [],
          fontTypeSelectList: [],
          toolbarConfig: {
              // toolbarKeys: [ /* 显示哪些菜单，如何排序、分组 */ ],
              // excludeKeys: [ /* 隐藏哪些菜单 */ ],
          },
      editorConfig: {
              fontSizeDefault:'16px',
              placeholder: '请输入内容...',
              MENU_CONF: {
                uploadImage: {
                  // fieldName: 'your-fileName',
                  base64LimitSize: 100 * 1024 * 1024, // 10M 以下插入 base64
                  async customUpload (file,insertFn) {
                    const formData = new FormData();
                    formData.set("file", file)
                    request({ url: '/qt-file/upload', method: "post", data: fromData } ).then((res) => {
                      if (res.data.code == "200") {
                        let imgurl = res.data.result
                        this.$message.success("导入成功");
                        insertFn(imgurl,"","")
                        }
                      })
                    }},
              }
          },
          domContent:"",
          mode:'default',
          editor: null
      }
  },
  watch: {
    domContent (val) {
      this.$emit('change', val)
    },
  },
  created () {
    this.editorRef = shallowRef()
    for (let i in this.defaultAttribute) {
      this[i] = this.defaultAttribute[i]
    }
    this.html = this.value
    this.html=this.escape2Html(this.html)
  },
  
  methods: {
    //转意符 换成普通字符
    escape2Html: function (str) {
        var arrEntities = { '&lt;': '<', '&gt;': '>', '&#39;': "'", '&quot;': '"' };
        let newVal= str.replace(/&(lt|#39|gt|quot);/ig, function (all, t) {
          return arrEntities[all];
        });
        return newVal
      },
    onCreated(editor) {
        this.editorRef.value = editor // 【注意】一定要用 Object.seal() 否则会报错
    },
    onChange (editor) {
      this.domContent=editor.getHtml()
    },
    insertTextHandler() {
        const editor = this.editor
        if (editor == null) return
        editor.insertText(' hello ')
    },
    printEditorHtml() {
        const editor = this.editor
        if (editor == null) return
    },
    disableHandler() {
        const editor = this.editor
        if (editor == null) return
        editor.disable()
    },
    contentTextColorBoxClick () {
      this.$emit('change', {
        type: 'contentText_contentTextColorBoxClick'
      })
    },
    contentTextColorChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_contentTextColorChangeEvent',
        val
      })
    },
    contentTextIndexChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_contentTextIndexChangeEvent',
        val
      })
    },
    indexTextContentChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_indexTextContentChangeEvent',
        val
      })
    },
    indexFontTypeChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_indexFontTypeChangeEvent',
        val
      })
    },
    indexFontSizeChangeEvent (val) {
      console.log("字号变化",val)
      SlateTransforms.setNodes(this.editor, {
        fontSize:val
      }, {
        mode:"highest"
      })
      
    },
    indexTextIsBoldChangeEvent (val) {
      this.$emit('styleCommonEventListener', {
        type: 'contentText_indexTextIsBoldChangeEvent',
        val
      })
    },
    indexTextIsItalicsChangeEvent (val) {
      this.$emit('styleCommonEventListener', val)
    },
  },
  beforeDestroy() {
        const editor = this.editorRef.value
        if (editor == null) return
        editor.destroy() // 组件销毁时，及时销毁 editor ，重要！！！
  },
}
</script>
<style src="@wangeditor/editor/dist/css/style.css"></style>
<style lang="scss" scoped>
.qtRichTextAttribute{
  // width:350px;
}
.tsbhStyleContainerContentText {
  padding: 16px 0px 4px 8px;
  .tsbhStyleContainerContentTextRow {
    display: flex;
    margin-bottom: 4px;
    height: 28px;
    align-items: center;
    .textIndex {
      width: 110px;
      height: 28px;
      margin-right: 10px;
    }
    .indexInput {
      width: 197px;
      height: 28px;
    }
    .fontType {
      width: 152px;
      height: 28px;
      margin-right: 8px;
    }
    .contentTextSize {
      width: 58px;
      height: 28px;
      margin-right: 5px;
    }
    .contentTextColor {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
    .contentTextBold {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
    .contentTextItalics {
      width: 28px;
      height: 28px;
      margin-right: 5px;
    }
  }
}
</style>