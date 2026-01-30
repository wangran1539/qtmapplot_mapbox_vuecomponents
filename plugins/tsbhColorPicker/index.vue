<template>
  <picker-dropdown ref="dropdown"
                   v-model="showPicker"
                   @pick="confirmValue"
                   :color="color">
  </picker-dropdown>
</template>

<script>
import Color from './color';
import PickerDropdown from './components/picker-dropdown.vue';

export default {//此组件直接搬运的element
  name: 'tsbhColorPicker',
  props: {
    value: String,
    colorFormat: String,
  },

  inject: {
    elForm: {
      default: ''
    },
    elFormItem: {
      default: ''
    }
  },

  computed: {
    displayedColor () {
      if (!this.value && !this.showPanelColor) {
        return 'transparent';
      }

      return this.displayedRgb(this.color, this.showAlpha);
    },
  },

  watch: {
    value (val) {
      if (!val) {
        this.showPanelColor = false;
      } else if (val && val !== this.color.value) {
        this.color.fromString(val);
      }
    },
    color: {
      deep: true,
      handler () {
        this.showPanelColor = true;
      }
    },
    displayedColor (val) {
      if (!this.showPicker) return;
      const currentValueColor = new Color({
        enableAlpha: this.showAlpha,
        format: this.colorFormat
      });
      currentValueColor.fromString(this.value);

      const currentValueColorRgb = this.displayedRgb(currentValueColor, this.showAlpha);
      if (val !== currentValueColorRgb) {
        this.$emit('active-change', val);
      }
    }
  },

  methods: {
    handleTrigger () {
      if (this.colorDisabled) return;
      this.showPicker = !this.showPicker;
    },
    // 这里点击画板选中颜色
    confirmValue () {
      const value = this.color.value;
      this.$emit('input', value);
      this.$emit('change', value);
      this.showPicker = false;
    },
    clearValue () {
      this.$emit('input', null);
      this.$emit('change', null);

      this.showPanelColor = false;
      this.showPicker = false;
      this.resetColor();
    },
    hide () {
      this.showPicker = false;
      this.resetColor();
    },
    resetColor () {
      this.$nextTick(_ => {
        if (this.value) {
          this.color.fromString(this.value);
        } else {
          this.showPanelColor = false;
        }
      });
    },
    displayedRgb (color, showAlpha) {
      if (!(color instanceof Color)) {
        throw Error('color should be instance of Color Class');
      }

      const { r, g, b } = color.toRgb();
      return showAlpha
        ? `rgba(${r}, ${g}, ${b}, ${color.get('alpha') / 100})`
        : `rgb(${r}, ${g}, ${b})`;
    }
  },

  mounted () {
    const value = this.value;
    if (value) {
      this.color.fromString(value);
    }
    this.popperElm = this.$refs.dropdown.$el;
  },

  data () {
    const color = new Color({
      enableAlpha: this.showAlpha,
      format: this.colorFormat
    });

    return {
      color,
      showPicker: false,
      showPanelColor: false
    };
  },

  components: {
    PickerDropdown
  }
};
</script>
