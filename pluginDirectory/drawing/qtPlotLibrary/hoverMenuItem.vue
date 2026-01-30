<template>
    <div class="qtPlotLibraryHoverMenuItem">
        <div class="qtPlotLibraryHoverMenuItemRow" v-for="(item,index) in value" :key="index" >
            <div class="qtPlotLibraryHoverMenuItemRowContent" @click="plotLibraryrowClick(item),expandItem(item,index)">
                {{ item.name }}
                <div class="qtPlotLibraryHoverMenuItemRowArrow" v-if="item.children && item.children.length"></div>
            </div>
            <qtPlotLibraryHoverMenuItem
                v-show="item.isExpand && item.children && item.children.length"
                class="qtPlotLibraryHoverMenuItemChildren"
                ref="qtPlotLibraryHoverMenuItemChildren"
                v-model="item.children"
                @plotLibraryrowClick="plotLibraryrowClick"
            />
        </div>
    </div>
</template>

<script>
export default {
    name:'qtPlotLibraryHoverMenuItem',
    props:['value'],
    model: {
        prop: "value",
        event: "change",
    },
    data(){
        return {
            hoverIndex:-1,
        }
    },
    methods:{
        plotLibraryrowClick(item){
            if(item.last)this.$emit('plotLibraryrowClick',item)
        },
        expandItem(item,index){
            let copyValue = JSON.parse(JSON.stringify(this.value))
            copyValue[index].isExpand = !item.isExpand
            this.$emit('change', copyValue)
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotLibraryHoverMenuItem{
    position: relative;
    background: #f3f3f3;
    padding: 8px 0;
    .qtPlotLibraryHoverMenuItemRow{
        position: relative;
       
        white-space: nowrap;
        min-width: 90px;
        .qtPlotLibraryHoverMenuItemRowContent{
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding:1px 10px;
            &:hover{
                background: #d9d9d9;
            }
            .qtPlotLibraryHoverMenuItemRowArrow{
                display: block;
                content: "";
                width: 6px;
                height: 6px;
                border-top: 1px solid #0b0b0b;
                border-right: 1px solid #0b0b0b;
                transform: rotate(45deg);
                margin-left: 20px;
            }
        }
        .qtPlotLibraryHoverMenuItemChildren{
            padding-left: 10px;
        }
    }
}
</style>