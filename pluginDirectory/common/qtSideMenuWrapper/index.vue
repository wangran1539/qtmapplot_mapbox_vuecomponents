<template>
    <div class="qtSideMenuWrapper">
        <div class="qtSideMenuHeader">
            {{ headerName }}
            <div class="qtSideMenuCloseBtn" @click="closeBtnClick">
                <qtSvgIcon class="qtSideMenuCloseBtnSvg" iconName="qtMenuCloseBtn" />
            </div>
        </div>
        <slot></slot>
    </div>
</template>

<script>

export default {
    name:'qtSideMenuWrapper',
    props:['headerName'],
    methods:{
        closeBtnClick(){
            this.$emit('close')
        }
    }
    
}
</script>

<style lang="scss" scoped>
.qtSideMenuWrapper{
    background: #f3f3f3;
    position: absolute;
    left: 100%;
    top: 0;
    height: 100%;
    padding: 30px 50px;
    box-sizing: border-box;
    &::before{
        content: "";
        height: 100%;
        width: 0.9375rem;
        position: absolute;
        top: 0;
        right: -0.9375rem;
        background: linear-gradient(90deg, rgba(0, 0, 0, 0.4), transparent);
    }
    .qtSideMenuHeader{
        font-size: 24px;
        display: flex;
        align-items: center;
        margin-bottom: 24px;
        .qtSideMenuCloseBtn{
            width: 24px;
            height: 24px;
            cursor: pointer;
            user-select: none;
            margin-left: 10px;
            margin-top: 4px;
            .qtSideMenuCloseBtnSvg{
                height: 100%;
                width: 100%;
            }
        }
    }
}
</style>