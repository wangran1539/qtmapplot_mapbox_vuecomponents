<template>
    <div class="themeSelectContainer" ref="themeSelectContainer">
        <div class="themeSelectContent"  @click="toggleSelectListOpen" @mousedown="toggleIsOpened">
            <div class="themeSelectColorList" v-if="themeItem" :style="`background:${themeItem.background_color}`">
                <div class="themeSelectColorItem" v-for="(color,i) in themeItem.color_list" :key="i" :style="`background:${color}`"></div>
            </div>
            <div class="themeSelectName" v-if="themeItem">{{themeItem.name}}</div>
        </div>
        <div class="themeSelectBtn" :style="`transform: rotate(${isOpen?45:-135}deg);`" @click="toggleSelectListOpen" @mousedown="toggleIsOpened"></div>
        <div class="themeSelectList" ref="themeSelectList"  v-show="isOpen"
            :style="{width: themeSelectListWidth + 'px',top:themeSelectListTop,left:themeSelectListLeft,
            '--beforeBottom': themeSelectListBeforeStyle.bottom, '--beforeTop': themeSelectListBeforeStyle.top,
            '--afterBottom': themeSelectListAfterStyle.bottom, '--afterTop': themeSelectListAfterStyle.top,
            '--beforeBorderColor': themeSelectListBeforeStyle.borderColor, '--afterBorderColor': themeSelectListAfterStyle.borderColor}"
            >
            <div class="themeSelectListItem" v-for="(item,k, index) in selectList" :key="k" @mousedown="themeSelectListItemClick(item,k, index)"> 
                <div class="themeSelectColorList" :style="`background:${item.background_color}`">
                    <div class="themeSelectColorItem" v-for="(color,i) in item.color_list" :key="i" :style="`background:${color}`"></div>
                </div>
                <div class="themeSelectName" :title="item.name">{{item.name}}</div>
                <div class="themeDeleteBtn" v-html="svgConfig.mapLevelDeletePreInstall" @mousedown.stop="deleteTheme(item,k, index)"></div>
            </div>
        </div>
        <input type="text"  ref="themeSelectContainerRef" class="themeSelectContainerHideInput" @blur="closeSelectList" >
    </div>
</template>
  
<script>
import svgConfig from '@p/svgConfig'
  
    export default {
        props:{
            value:{},
            selectList:{},
        },
        model: {
            prop: "value",
            event: "change",
        },
        data () {
            return {
                svgConfig,
                isOpen: false,
                themeSelectListWidth: 100,
                isOpened: false,
                themeSelectListTop: '0',
                themeSelectListLeft: '0',
                themeSelectListAfterStyle: {
                    top: "-12px",
                    bottom: "auto",
                    borderColor: "transparent transparent #fff"
                },
                themeSelectListBeforeStyle: {
                    top: "-14px",
                    bottom: "auto",
                    borderColor: "transparent transparent #8e8e8e"
                },
                themeItem:null,
            }
        },
        methods: {
            toggleIsOpened () {//鼠标落下时记录当前的下拉状态
                this.isOpened = this.isOpen
            },
            toggleSelectListOpen(event) {
                this.triangleBottom = "auto"
                this.themeSelectListWidth = this.$refs.themeSelectContainer.clientWidth
                this.themeSelectListTop = this.$refs.themeSelectContainer.getBoundingClientRect().top + this.$refs.themeSelectContainer.clientHeight + 10 + 'px'
                this.themeSelectListLeft = this.$refs.themeSelectContainer.getBoundingClientRect().left + Math.abs(this.$refs.themeSelectContainer.clientLeft - 1) + 'px'
                this.themeSelectListAfterStyle.top = '-12px'
                this.themeSelectListAfterStyle.bottom = 'auto'
                this.themeSelectListAfterStyle.borderColor = 'transparent transparent #fff'
                this.themeSelectListBeforeStyle.top = '-14px'
                this.themeSelectListBeforeStyle.bottom = 'auto'
                this.themeSelectListBeforeStyle.borderColor = 'transparent transparent #8e8e8e'
                if (!this.isOpened) {//判断下拉状态为关闭时打开，防止重复打开
                    this.isOpen = true
                    this.$refs.themeSelectContainerRef.focus()
                }
                this.$nextTick(() => {
                // 判断底部是否能放下
                    if (this.isOpen) {
                        let screenBound = document.documentElement.clientHeight - (event.screenY + 10)
                        let baseHeight = this.$refs.themeSelectList.clientHeight
                        if (screenBound - baseHeight <= 0) {
                            this.themeSelectListTop = this.$refs.themeSelectContainer.getBoundingClientRect().top + this.$refs.themeSelectContainer.clientHeight - 40 - this.$refs.themeSelectList.clientHeight + 'px'
                            this.themeSelectListAfterStyle.top = 'auto'
                            this.themeSelectListAfterStyle.bottom = '-12px'
                            this.themeSelectListAfterStyle.borderColor = '#fff transparent transparent'
                            this.themeSelectListBeforeStyle.top = 'auto'
                            this.themeSelectListBeforeStyle.bottom = '-14px'
                            this.themeSelectListBeforeStyle.borderColor = '#8e8e8e transparent transparent'
                        }
                    }
                })
            },
            closeSelectList () {
                this.isOpen = false
            },
            themeSelectListItemClick (item,key, index) {
                this.$emit('change', key)
                this.isOpen = false
            },
            deleteTheme(item,key, index){
                if(key===this.themeItem.id){
                    this.themeItem = null
                }
                this.$emit('delete',item,key, index)
            }
        },
        watch:{
            value:{
                handler(newVal,oldVal){
                    this.$nextTick(()=>{
                        if (newVal) {
                            this.themeItem=this.selectList[newVal]
                        }
                    })
                },
                immediate:true
            }
        }
    
    }
</script>
  
<style lang="scss" scoped>
    .themeSelectContainer {
        flex: 1;
        box-sizing: border-box;
        min-width: 70px;
        height: 100%;
        border: 1px solid #8e8e8e;
        border-radius: 6px;
        background: #fff;
        position: relative;
        display: flex;
        align-items: center;
        .themeSelectContent {
            box-sizing: border-box;
            width: calc(100% - 27px);
            height: 100%;
            cursor: pointer;
            user-select: none;
            padding-left: 6px;
            padding-right: 4px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            display: flex;
            align-items: center;
            grid-gap: 10px;
            .themeSelectInputContent{
                width: 100%;
                height: 100%;
            }
        }

        .themeSelectBtn {
            box-sizing: unset;
            width: 6px;
            height: 6px;
            border-top: 1px solid #000;
            border-left: 1px solid #000;
            transition: all 0.4s;
            position: absolute;
            right: 8px;
            cursor: pointer;
            user-select: none;
        }

        .themeSelectList {
            padding: 4px 0;
            position: fixed;
            border: solid 1px #8e8e8e;
            background: #fff;
            z-index: 400;
            border-radius: 0 0 6px 6px;
            max-height: 500px;
            overflow-y: auto;
            .themeSelectListItem {
                margin: 2px;
                padding: 2px 0;
                display: flex;
                align-items: center;
                cursor: pointer;
                user-select: none;
                grid-gap: 10px;
            }
            &::after,
            &::before {
                position: absolute;
                left: 8px;
                border: 7px solid;
                content: '';
            }

            &::after {
                top: var(--afterTop);
                bottom: var(--afterBottom);
                border-color: var(--afterBorderColor);
            }

            &::before {
                top: var(--beforeTop);
                bottom: var(--beforeBottom);
                border-color: var(--beforeBorderColor);
            }

            :hover {
                background: #ffe699;
            }
            &::-webkit-scrollbar {
                    background-color: #dadada;
                    width: 5px;
                    height: 2px;
            }

            &::-webkit-scrollbar-thumb {
                background: #c4c4c4;
            }
        }

        .themeSelectColorList{
            display: flex;
            padding: 4px 6px;
            grid-gap: 6px;
            .themeSelectColorItem{
                width: 14px;
                height: 14px;
            }
        }
        .themeSelectName{
            width: 70px;
            white-space: nowrap;
            text-overflow: ellipsis;
            overflow: hidden;
        }
        .themeDeleteBtn{
            width: 20px;
            height: 20px;
        }
        .themeSelectContainerHideInput {
            width: 0;
            height: 0;
            position: absolute;
            border: 0;
            outline: none;
            right: 0;
            box-sizing: border-box;
            z-index: -100;
        }
    }
</style>
  