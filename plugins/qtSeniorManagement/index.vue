<template>
    <div class="qtSeniorManagementWrapper">
        <div class="qtSeniorManagementWrapperItem" v-for="item in listData">
            {{ item.label }}
        </div>
    </div>
</template>

<script>
export default {
    name: "qtSeniorManagement",
    data() {
        return {
            listData: [
                {
                    label: "用户管理",
                },
                {
                    label: "标号管理",
                },
                {
                    label: "地图数据管理",
                },
                {
                    label: "作战数据管理",
                },
                {
                    label: "三维模型管理",
                },
                {
                    label: "服务管理",
                },
            ],
        };
    },
};
</script>

<style lang="scss" scoped>
.qtSeniorManagementWrapper{
    padding-top: 20px;
    width: 100%;
    display: flex;
    flex-direction: column;
    height: 300px;
    justify-content: space-between;
    .qtSeniorManagementWrapperItem{
        width: 82%;
        margin: 0 auto;
        height: 32px;
        background-color: #e4e4e4;
        border: #666666 solid 2px;
        border-radius: 6px;
        text-align: center;
        line-height: 32px;
        color: #000000;
    }
}
</style>
