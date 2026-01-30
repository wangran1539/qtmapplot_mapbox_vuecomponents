<template>
  <div class="qtAdvancedToolset">
    <qtAdvancedToolControlMenu :qtAdvancedToolControlList="qtAdvancedToolControlList"
                               :styleData="{'background':'#fff'}" />
    <qtAdvancedToolOption class="qtAdvancedToolOption" />
  </div>
</template>

<script>
import svgConfig from '@p/svgConfig'
export default {
  name: 'qtAdvancedToolset',
  props: ['qtAdvancedToolControlList'],
  data () {
    return {
      svgConfig,
    }
  },
  created () {

  },
  methods: {
  },
}
</script>

<style lang="scss" scoped>
.qtAdvancedToolset {
  .qtAdvancedToolOption {
    margin-top: 8px;
  }
}
</style>