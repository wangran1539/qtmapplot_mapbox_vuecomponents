<template>
    <div class="qtPlotAttriubtePlotStyle" v-if="modelValue" >
        <div class="qtPlotAttriubtePlotStyleContent">
            <!-- typeValue typeIndex -->
            <div class="qtPlotAttriubtePlotStyleType" v-for="(tv,ti) in uiConfig" :key="ti" v-show="tv.id ? unShowList.indexOf(tv.id) === -1 : true">
                <div class="qtPlotAttriubtePlotStyleTypeTitle">
                    {{ tv.name }}
                </div>
                <!-- typeChildrenValue typeChildrenIndex -->
                <div class="qtPlotAttriubtePlotStyleTypeItem" v-for="(tcv,tci) in tv.children || []" :key="tci" v-show="tcv.id ? unShowList.indexOf(tcv.id) === -1 : true">
                    <div class="qtPlotAttriubtePlotStyleTypeItemTitle">
                        {{ tcv.name }}
                    </div>
                    <!-- styleRowValue styleRowIndex -->
                    
                    <div class="qtPlotAttriubtePlotStyleItemRow" v-for="(srv,sri) in tcv.children" :key="sri" v-show="srv.id ? unShowList.indexOf(srv.id) === -1 : true">
                        <qtPlotAttriubtePlotStylePlotStyleRowItem 
                            class="qtPlotAttriubtePlotStyleItemRowItem" v-for="(item,index) in srv"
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
                            :selectCountry='selectCountry'
                            :http="http"
                            @addChangList="addChangList"
                            @addChangDisabledList="addChangDisabledList"
                            :baseUrl="baseUrl"
                            :disabledList="disabledList"
                            @styleChange="styleChange"
                            :isColorByCountry='isColorByCountry'
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import qtPlotAttriubtePlotStylePlotStyleRowItem from './plotStyleRowItem.vue'

export default {
    props: ['styleUiConfig','uiConfig','modelValue',"http", "baseUrl", "selectCountry","unShowList","disabledList",'isColorByCountry'],
    created(){
    },
    name:'qtPlotAttriubtePlotStylePlotConfig',
    components:{
        qtPlotAttriubtePlotStylePlotStyleRowItem
    },
  methods: {
      //转意符 换成普通字符
    escape2Html: function (value) {
        let modelValue=Object.assign({},value)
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
.qtPlotAttriubtePlotStyle{
    width: 100%;
    height: 100%;
    .qtPlotAttriubtePlotStyleContent{
        .qtPlotAttriubtePlotStyleType{
            margin-bottom: 10px;
            .qtPlotAttriubtePlotStyleTypeTitle{
                width: 100%;
                height: 24px;
                background: #80a8cb;
                color: #fff;
                display: flex;
                align-items: center;
                padding-left: 6px;
                box-sizing: border-box;

            }
            .qtPlotAttriubtePlotStyleTypeItem{
                border: solid 1px #737373;
                margin-top: 12px;
                position: relative;
                padding: 10px 6px;
                .qtPlotAttriubtePlotStyleTypeItemTitle{
                    position: absolute;
                    background: #f3f3f3;
                    left: 10px;
                    top: -10px;
                    font-size: 15px;
                    padding: 0 6px;
                }
                .qtPlotAttriubtePlotStyleItemRow{
                    display: flex;
                    align-items: center;
                    margin-top: 6px;
                }
            }
        }
    }

}
</style>