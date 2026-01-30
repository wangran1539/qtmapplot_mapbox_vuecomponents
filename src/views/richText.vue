<template>
  <div class="richTextDiv">
    富文本编辑器
    <qtRichTextAttribute @ref="qtRichTextAttribute" @styleCommonEventListener="styleCommonEventListener"></qtRichTextAttribute>
  </div>
</template>

<script>
export default {
    mounted(){
       
    },
    methods: {
      styleCommonEventListener: function (data) {
        console.log("richtext监听",data)
      }
    }
}
</script>

<style lang="scss" scoped>

</style>