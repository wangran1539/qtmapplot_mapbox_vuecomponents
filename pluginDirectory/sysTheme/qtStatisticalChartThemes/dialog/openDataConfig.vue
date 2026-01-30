<template>
    <qtDialogWrapper class="qsctAddDataWrapper" v-if="isShow" dialogTitle="数据翻转"  :isShowClose="true" @close="close">
        <div class="qsctAddDataContainer">
            <div class="qsctAddDataFileInputContainer">
              <el-row style="height: 30px;">
                <el-col :span="4">X轴</el-col>
                <el-col :span="20">
                  <el-radio v-model="dataConfig.xData" :label="item.label" v-for="(item,index) in list" :key="'xData-'+index" @change="xChange(item,index)">{{item.label}}</el-radio>
                </el-col>
              </el-row>
              <el-row style="height: 30px;margin-top: 20px;">
                <el-col :span="4">Y轴</el-col>
                <el-col :span="20">
                   <el-checkbox-group v-model="dataConfig.yData" >
                    <el-checkbox v-for="(item,index) in list" :label="item.label" :disabled="item.disabled"></el-checkbox>
                   </el-checkbox-group>
                </el-col>
              </el-row>
            </div>
            <div class="qsctAddDataBtnContainer">
                <div class="qsctAddDataBtn" @click="save">确定</div>
            </div>
        </div>
    </qtDialogWrapper>
</template>

<script>

export default {
    data(){
        return{
            isShow: false,
            list:[],
            dataConfig:{
              xData:'',
              yData:[],
            }
        }
    },
    methods: {
        async open(val) {
          val.forEach(element => {
            this.list.push({
              label:element,
              disabled:false
            })
          });
          this.isShow = true; 
        },
        save() {
            if(!this.dataConfig.xData || !this.dataConfig.yData.length ){
              this.$message.warning("X轴Y轴数据不能为空");
              return
            }
            this.$emit('setXYData',this.dataConfig)
            this.close()
        },
        xChange(item,index){
          this.list.forEach(it=>it.disabled = false);
          this.list[index].disabled = true;
          this.dataConfig.yData = [];
        },
        close() {
            this.isShow=false;
            this.dataConfig = {
              xData:'',
              yData:[],
            }
            this.list = [];
        }
    }
}
</script>
<style lang='scss' scoped>
.qsctAddDataWrapper {
    .qsctAddDataContainer{
        padding: 20px;
        display: flex;
        flex-direction: column;
        grid-gap: 14px;
        .qsctAddDataFileInputContainer{
            grid-gap: 10px;
            align-items: center;
            .qsctAddDataFileName{
                flex: 1;
                box-sizing: border-box;
                height: 100%;
                border: 1px solid #8e8e8e;
                border-radius: 6px;
                background: #fff;
                display: flex;
                align-items: center;
                padding-left: 6px;
            }
            .qsctAddDataFileInputBtn{
                width: 30px;
                height: 30px;
                border: 1px solid #8e8e8e;
                border-radius: 6px;
                background: #e6e6e6;
                cursor: pointer;
                user-select: none;
                text-align: center;

            }
        }
        .qsctAddDataBtnContainer{
            display: flex;
            justify-content: center;
            .qsctAddDataBtn{
                padding: 4px 30px;
                background-color: #E6E6E6;
                border: 1PX solid #000;
                text-align: center;
                border-radius: 6px;
                box-sizing: border-box;
                cursor: pointer;
                user-select: none;
            }
        }
    }
}

</style>
