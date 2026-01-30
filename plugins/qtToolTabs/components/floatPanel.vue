<template>
  <div class="floatPanelWrapper">
        <div class="floatPanelItem" v-for="(item,index) in floatPanelList" :key="index" >{{item.label}}</div>
  </div>
</template>

<script>
export default {
  components:{},
  data() {
    return {
        floatPanelList:[
            {
                label:"态势场景"
            },
            {
                label:"行动编辑"
            },
            {
                label:"标号库"
            },
            {
                label:"监控态势"
            }
        ],
    };
  },
  props: ['http','baseUrl'],
  mounted() {
    
  },
  methods: {

  },
};
</script>

<style lang="scss" scoped>
.floatPanelWrapper {
    background: #fff;
    white-space: nowrap;
    border: 1px solid #000;
    max-height: 500px;
    overflow-y: auto;
    padding: 6px;
    min-width: 100px;
    .floatPanelItem{
        padding: 2px;
        text-align: center;
        cursor: pointer;
        user-select: none;
        &:hover{
            background: #ffe699;
        }
    }
}
</style>