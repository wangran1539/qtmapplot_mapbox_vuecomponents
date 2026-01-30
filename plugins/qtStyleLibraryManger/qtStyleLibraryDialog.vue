<template>
  <div class="qtStyleLibraryDialog"
       v-show="createStyleVisible">
    <div class="qtStyleLibraryDialogTitle"><span >{{dialogTitle}}</span></div>
    <div class="formContent">
      <div class="formItem">
        <div class="formItemLabel">样式类型</div>
        <qtSelect class="formItemSelect"
                  v-model="styleTypeValue"
                  :selectList="plotDictList"
                  @change="styleTypeChange" />
      </div>
      <div class="formItem">
        <div class="formItemLabel">样式名称</div>
        <qtTextInput class="formItemInput"
                     v-model="styleName" />
      </div>

      <div class="formItemWrapper"
           v-for="(item, index) in styleType.styles"
           :key="index">
        <div class="formItem"
             v-if="item.type === 'textInput'">
          <div class="fornItemLabel">
            {{ item.label }}
          </div>
          <div class="formItemContent">
            <qtTextInput class="formItemInput"
                         v-model="form[item.key]" />
          </div>
        </div>
        <div class="formItem"
             v-if="item.type === 'numberInput'">
          <div class="formItemLabel">
            {{ item.label }}
          </div>
          <div class="formItemContent">
            <qtNumberInput class="formItemInput"
                           v-model="form[item.key]"
                           :maxNum="item.max"
                           :minNum="item.min"
                           :step="0.1" />

          </div>
        </div>
        <div class="formItem"
             v-if="item.type === 'colorInput'">
          <div class="formItemLabel">
            {{ item.label }}
          </div>
          <div class="formItemContent">
            <qtColorEdit :http="http" :baseUrl="baseUrl" class="formItemColor"
                        v-model="form[item.key]"
                        :colorPicker="true" />
          </div>
        </div>
        <div class="formItem"
             v-if="item.type === 'select'">
          <div class="formItemLabel">
            {{ item.label }}
          </div>
          <div class="formItemContent">
            <qtSelect class="formItemSelect"
                      v-model="form[item.key]"
                      :selectList="item.selectList" />
          </div>
        </div>
      </div>
      <div class="formItem formItemUpload">
        <div class="formItemLabel">缩略图</div>
        <div class="smallImg" ref="smallImg" v-html="getSvg()">
          
        </div>
        <!-- <el-image :src="imageUrl"
                  fit="fill"></el-image>
        <el-upload class="upload-demo"
                    action="https://jsonplaceholder.typicode.com/posts/"
                    :on-change="handleChange"
                    :before-upload="beforeUpload"
                    :show-file-list="false"
                    :file-list="fileList"
                    :auto-upload="false"
                    list-type="picture">
          <el-button class="qt-button">替换</el-button>
        </el-upload> -->
      </div>
      <div class="formButton">
        <div class="btn"
             @click="onSubmit">
          <span>确认</span>
        </div>
        <div class="btn"
             @click="cancel">
          <span>取消</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import * as styleManageApi from "../http/qtStyleManagerApi";
import svgConfig from '@p/svgConfig';
import plotDictList from './plotDictList'

export default {
  props: ['http', 'baseUrl'],
  data () {
    return {
      svgConfig,
      dialogTitle:"创建样式",
      createStyleVisible: false,
      stylesByPlotData: {}, //从棋子上获取的styles数据
      plotDictList,
      fileList: [],
      form: { 'color':'red', 'opacity':1, 'scale':1 },
      styleName: "点样式",
      styleTypeValue: 'point',
    }
  },
  computed: {
    styleType () {
      return this.plotDictList.find(item => item.value === this.styleTypeValue)
    }
  },
  methods: {
    svgToImage() {
      return new Promise(resolve=>{
        const svg = this.$refs.smallImg.getElementsByTagName('svg')[0]
        var canvas = document.createElement('canvas');
        var context = canvas.getContext('2d');

        // 设置Canvas的宽度和高度与SVG相同
        canvas.width = svg.clientWidth;
        canvas.height = svg.clientHeight;

        // 创建一个新的Image对象
        var image = new Image();

        // 当Image对象加载完成后
        image.onload = function() {
          // 将SVG绘制到Canvas上
          context.drawImage(image, 0, 0);

          // 将Canvas转换为DataURL
          var dataURL = canvas.toDataURL('image/png');

          // 创建一个新的Image对象，用于显示PNG图像
          var pngImage = new Image();
          pngImage.src = dataURL;

          canvas.toBlob(blob=>{
            resolve(blob)
          })
        };
        // 将SVG转换为data URL
        var svgData = new XMLSerializer().serializeToString(svg);
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgData);
      })
    },
    getSvg(){
      return {
        'point':this.svgConfig.qtStyleLibraryMangerPoint
          .replace('replaceColor',this.form.color || 'red')
          .replace('replaceOpacity',this.form.opacity || 1),
        'line':this.svgConfig.qtStyleLibraryMangerLine
          .replace('replaceLine-width',this.form['line-width'])
          .replace('replaceLine-dasharray',this.form['line-dasharray'] && this.form['line-dasharray'].join(','))
          .replace('replaceLine-color',this.form['line-color'])
          .replace('replaceLine-opacity',this.form['line-opacity']),
        'fill':this.svgConfig.qtStyleLibraryMangerFill
          .replace('replaceLine-dasharray',this.form['line-dasharray'] && this.form['line-dasharray'].join(','))
          .replace('replaceLine-color',this.form['line-color'])
          .replace('replaceLine-opacity',this.form['line-opacity'])
          .replace('replaceFill-color',this.form['fill-color'])
          .replace('replaceFill-opacity',this.form['fill-opacity']),
        'arrow':this.svgConfig.qtStyleLibraryMangerAllow
          .replace('replaceLine-width',this.form['line-width'])
          .replace('replaceLine-dasharray',this.form['line-dasharray'] && this.form['line-dasharray'].join(','))
          .replace('replaceLine-color',this.form['line-color'])
          .replace('replaceLine-opacity',this.form['line-opacity'])
          .replace('replaceFill-color',this.form['fill-color'])
          .replace('replaceFill-opacity',this.form['fill-opacity']),
        'label':this.svgConfig.qtStyleLibraryMangerLabel
          .replace('replaceLabel-color',this.form['label-color'])
          .replace('replaceLabel-size',this.form['label-size'])
          .replace('replaceLabel-halo-color',this.form['label-halo-color'])

      }[this.styleTypeValue]
    },
    openDialog (param) {
      this.dialogTitle="创建样式"
      this.createStyleVisible = param
      this.styleTypeChange();
    },
    editDialog(param){
          if(!param.id){
            this.$message.warning("请选择样式!")
            return
          }
          this.dialogTitle="编辑样式"
          this.createStyleVisible=true;
          this.styleTypeValue=param.type;
          this.styleName=param.name;
          this.id=param.id;
          this.fileList=[];
          this.imageUrl=this.baseUrl.imgUrl + param['picPath']
          setTimeout(() => {
             this.form=JSON.parse(param.labelStyle);
          });         
    },
    handleChange (files, fileList) {
      if (fileList.length > 1) {
        fileList.splice(0, 1);
      }
      this.fileList = fileList;
      let file = this.fileList[0];
      this.imageUrl = file.url;
    },
    beforeUpload (file) {
      this.fileName = file.name;
    },
    styleTypeChange () {
      this.styleName = {
        point:'点样式',
        line:'线样式',
        fill:'面样式',
        arrow:'箭头样式',
        label:'注记样式'
      }[this.styleTypeValue]
      this.form = {
        point:{ 'color':'red', 'opacity':1, 'scale':1 },
        line:{ 'line-width':1, 'line-dasharray':[1,0], 'line-color':'red', 'line-opacity':1 },
        fill:{ 'line-dasharray':[1,0], 'line-color':'red', 'line-opacity':1, 'fill-color':'red', 'fill-opacity':1 },
        arrow:{ 'line-width':1, 'line-dasharray':[1,0], 'line-color':'red', 'line-opacity':1, 'fill-color':'red', 'fill-opacity':1 },
        label:{ 'label-color':'red', 'label-size':16, 'label-halo-color':'#fff' }
      }[this.styleTypeValue]
    },
    async onSubmit () {
      let stylesByPlotData = this.form;
      stylesByPlotData.plotType = this.styleType.value;
      this.stylesByPlotData = JSON.stringify(stylesByPlotData);
      let formData = new FormData();
      const imgFile = await this.svgToImage()
      formData.append("file", imgFile,'imgFile.png');
      if(this.id) formData.append("id", this.id);
      formData.append("labelStyle", this.stylesByPlotData);
      formData.append("name", this.styleName);
      formData.append("type", this.styleType.value);
      styleManageApi
        .editStyle(this.http, this.baseUrl, formData)
        .then((res) => {
          if (res.data.code === 200) {
            this.$message.success("创建成功");
            this.cancel();
            this.$parent.$refs.qtStyleLibraryMangerList.getAllStyle()
          }
        }).catch(()=>{
           this.$message.warning("创建失败");
        });
    },
    cancel () {
      this.createStyleVisible = false;
      this.clear();
    },
    clear () {
      this.form = {};
      this.fileList = [];
      this.stylesByPlotData = {};
      this.styleName = "";
      this.styleTypeValue = "point";
      this.imageUrl = null;
      this.id=null
    },
  }
}
</script>

<style lang="scss" scoped>
.qtStyleLibraryDialog {
  width: 400px;
  background: #f3f3f3;
  border: 1px solid #0d5da4;
  .qtStyleLibraryDialogTitle {
    background: #284977;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    font-weight: 600;
    color: #fff;
    user-select: none;
    cursor: pointer;
  }
  .formContent {
    padding: 20px;
    display: flex;
    flex-direction: column;
    grid-gap: 10px;
  }
  .formItem {
    display: grid;
    grid-template-columns: auto 1fr;
    height: 30px;
    align-items: center;
    .formItemContent {
      height: 100%;
    }

    .formItemLabel {
      width: 90px;
    }
    .formItemInput {
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }
    .formItemSelect {
      width: 100%;
      height: 100%;
    }
    .formItemColor {
      width: 68px;
      height: 100%;
    }
  }
  .formItemUpload {
    height: auto;
  }
  .formButton {
    display: flex;
    justify-content: center;
    grid-gap: 30px;
    .btn {
      text-align: center;
      padding: 8px 40px;
      cursor: pointer;
      background: #e6e6e6;
      -webkit-user-select: none;
      -moz-user-select: none;
      user-select: none;
      border: 1px solid grey;
      border-radius: 8px;
    }
  }
  .smallImg {
    width: 100px;
    padding: 20px;
    svg{
      width: 100%;
      height: 100%;
    }
    // display: grid;
    // gap: 10px;
    // grid-template-columns: 100px 1fr;
    // grid-template-rows: 100px;
    // background: pink;
    // .upload-demo {
    //   display: flex;
    //   align-items: center;
    // }
  }
  .qt-button {
    width: auto !important;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-evenly;
    border-radius: 5px;
    background: rgb(230, 230, 230);
    border: 1px solid #000;
  }
}
</style>