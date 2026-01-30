<template>
  <div class="qtSwitchWrapper" @click="toggleSwitch" :style="{width: height * 2 + 'px', height: height + 'px'}">
    <input type="checkbox" :checked="value" ref="checkbox" />
    <span class="qtSwitchSlider"></span>
  </div>
</template>

<script>
export default {
    name: "qtSwitch",
    props: {
        value: {
            type: Boolean,
            default: false
        },
        height: {
            type: String,
            default: "20"
        },
    },
    model: {
        prop: "value",
        event: "change",
    },
    data() {
        return {
            // isSwitched: this.value
        };
    },
    watch: {
        // value(newValue) {
        //     this.isSwitched = newValue;
        // }
    },
    methods: {
        toggleSwitch() {
            // this.isSwitched = !this.isSwitched;
            this.$emit('change', !this.value);
        }
    }
};
</script>

<style scoped>
.qtSwitchWrapper {
    position: relative;
    display: inline-block;
}

.qtSwitchWrapper input {
    opacity: 0;
    width: 0;
    height: 0;
}

.qtSwitchSlider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    border: 1px solid #fff;
    transition: .4s;
    border-radius: 15px;
    width: 100%; /* 设置宽度为父元素的宽度 */
    height: 100%; /* 设置高度为父元素的高度 */
}

.qtSwitchSlider:before {
    content: "";
    position: absolute;
    height: calc(100% - 2px); /* 设置高度为父元素的高度 */
    width: calc(50% - 2px); /* 设置宽度为父元素的宽度 */
    left: 1px; /* 调整位置，使其居中 */
    top: 1px; /* 调整位置，使其居中 */
    background-color: white;
    transition: .4s;
    border-radius: 50%;
}

input:checked + .qtSwitchSlider:before {
    left: 3px;
}

input:checked + .qtSwitchSlider {
    background-color: #2196F3;
}

input:focus + .qtSwitchSlider {
    box-shadow: 0 0 1px #2196F3;
}

input:checked + .qtSwitchSlider:before {
    transform: translateX( 100% ); /* 调整位置，使其居中 */
}
</style>