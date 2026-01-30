<template>
  <div class="globalAdjustWrapper">
        <div class="globalAdjustItem" v-for="(item,index) in globalAdjustList" :key="index" >{{item.label}}</div>
  </div>
</template>

<script>
export default {
  components:{},
  data() {
    return {
        globalAdjustList:[
            {
                label:"标号大小"
            },
            {
                label:"字体大小"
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
.globalAdjustWrapper {
    background: #fff;
    white-space: nowrap;
    border: 1px solid #000;
    max-height: 500px;
    overflow-y: auto;
    padding: 6px;
    min-width: 100px;
    .globalAdjustItem{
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