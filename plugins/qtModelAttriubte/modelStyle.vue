<template>
    <div class="qtModelAttriubteModelStyle" v-if="modelValue" >
        <div class="qtModelAttriubteModelStyleContent">
            <!-- typeValue typeIndex -->
            <div class="qtModelAttriubteModelStyleType" v-for="(tv,ti) in uiConfig" :key="ti" v-show="tv.id ? unShowList.indexOf(tv.id) === -1 : true">
                <div class="qtModelAttriubteModelStyleTypeTitle">
                    {{ tv.name }}
                </div>
                <!-- typeChildrenValue typeChildrenIndex -->
                <div class="qtModelAttriubteModelStyleTypeItem" v-for="(tcv,tci) in tv.children || []" :key="tci" v-show="tcv.id ? unShowList.indexOf(tcv.id) === -1 : true">
                    <div class="qtModelAttriubteModelStyleTypeItemTitle">
                        {{ tcv.name }}
                        <tsbhCheckbox
                          v-if="tcv.hasOwnProperty('isCheck')"
                          v-model="tcv.isCheck"
                          :key="tcv.name"
                          :node="tcv"
                          @nodeCheckObj="nodeCheckObj"
                          class="outTextIsBackground" />
                    </div>
                    <!-- styleRowValue styleRowIndex -->
                    <div class="qtModelAttriubteModelStyleItemRow" v-for="(srv,sri) in tcv.children" :key="sri" v-show="srv.id ? unShowList.indexOf(srv.id) === -1 : true">
                        <qtModelAttriubteModelStyleModelStyleRowItem 
                            class="qtModelAttriubteModelStyleItemRowItem" v-for="(item,index) in srv"
                            :isDisabled="(tcv.hasOwnProperty('isCheck') && !tcv.isCheck) || (tcv.id && disabledList.indexOf(tcv.id) !== -1)"
                            :style="`
                                ${item.width ? 'width:' + item.width + '%;' : (styleUiConfig[item.type] === styleUiConfig.text ? '' : 'flex:1;') }
                                margin-left:${item.marginLeft?item.marginLeft:'2'}%;
                                margin-right:${item.marginRight?item.marginRight:'2'}%;
                            `"
                            v-show="item.id ? unShowList.indexOf(item.id) === -1 : true"
                            :key="index"
                            :item="item"
                            :modelValue="escape2Html(modelValue)"
                            :styleUiConfig="styleUiConfig"
                            :http="http"
                            :baseUrl="baseUrl"
                            :disabledList="disabledList"
                            @addChangList="addChangList"
                            @addChangDisabledList="addChangDisabledList"
                            @styleChange="styleChange"
                        />
                    </div>
                    <!-- <div class="overlay" v-if="tcv.hasOwnProperty('isCheck') && !tcv.isCheck"></div> -->
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import qtModelAttriubteModelStyleModelStyleRowItem from './modelStyleRowItem.vue'

export default {
    props: ['styleUiConfig','uiConfig','modelValue',"http", "baseUrl","unShowList","disabledList"],
    mounted(){
        // console.log('styleUiConfig',this.styleUiConfig)
        // console.log('uiConfig',this.uiConfig)
        // console.log('modelValue',this.modelValue)
    },
    name:'qtModelAttriubteModelStyleModelConfig',
    components:{
        qtModelAttriubteModelStyleModelStyleRowItem
    },
  methods: {
      //转意符 换成普通字符
      escape2Html: function (modelValue) {
        if (modelValue[0] && modelValue[0]['dom-content']) {
          let domContent=modelValue[0]['dom-content']
            var arrEntities = { '&lt;': '<', '&gt;': '>', '&#39;': "'", '&quot;': '"' };
            let newVal= domContent.replace(/&(lt|#39|gt|quot);/ig, function (all, t) {
              return arrEntities[all];
            });
            modelValue[0]['dom-content']=newVal
            
        }
        return modelValue
      },
      styleChange(value,item){
        // console.log(value,item,'value,item6666666666666');
          this.$emit('styleChange',value,item)
      },
      nodeCheckObj(val){
        console.log(val,'val<==============');
        this.$emit('nodeObj',val)
      },
      addChangList(val){
        this.$emit('addChangList',val)
      },
      addChangDisabledList(val){
        this.$emit('addChangDisabledList',val)
      }
    }
}
</script>

<style lang="scss" scoped>
.qtModelAttriubteModelStyle{
    width: 100%;
    height: 100%;
    .qtModelAttriubteModelStyleContent{
        .qtModelAttriubteModelStyleType{
            margin-bottom: 10px;
            .qtModelAttriubteModelStyleTypeTitle{
                width: 100%;
                height: 24px;
                background: #80a8cb;
                color: #fff;
                display: flex;
                align-items: center;
                padding-left: 6px;
                box-sizing: border-box;

            }
            .qtModelAttriubteModelStyleTypeItem{
                border: solid 1px #737373;
                margin-top: 12px;
                position: relative;
                padding: 10px 6px;
                .qtModelAttriubteModelStyleTypeItemTitle{
                    position: absolute;
                    background: #f3f3f3;
                    left: 10px;
                    top: -10px;
                    font-size: 15px;
                    padding: 0 6px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    .outTextIsBackground{
                      margin-left: 5px;
                    }
                }
                .qtModelAttriubteModelStyleItemRow{
                    display: flex;
                    align-items: center;
                    margin-top: 6px;
                }
                .overlay{
                  position: absolute;
                  top: 9%;
                  left: 0;
                  width: 100%;
                  height: 91%;
                  background: rgba(0,0,0,0.2);
                  z-index: 1;
                }
            }
        }
    }

}
</style>