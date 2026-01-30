<!--
 * @Date: 2023-10-21 14:03:22
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-26 19:04:34
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtQuickPage\index.vue
-->
<template>
    <div class="smallMode" @click.stop>
        <div class="smallMode_head">
            {{title}}
        </div>
        <div class="smallMode_body">
            <slot></slot>
        </div>
    </div>
</template>
 
<script>
export default {
    name:"qtQuickPage",
    props:{
        title:{
            type:String,
            default:'默认标题'
        }
    },
    data(){
        return{

        }
    },
    mounted(){

    },
    methods:{

    },
    beforeDestroy(){
        
    }
}
</script>

<style lang="scss" scoped>
// .smallMode{
//     width: 300px;
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     .smallMode_head{
//         width: 100%;
//         height: 30px;
//         font-size: 1rem;
//         font-weight: bolder;
//         color: blueviolet;
//     }
//     .smallMode_body{
//         width: 100%;
//         display: flex;
//         flex-direction: row;
//         flex-wrap: wrap;
//         justify-content: flex-start;
//         align-items: center;
//         .button_view{
//             width: 90px;
//             height: 80px;
//             display: flex;
//             flex-direction: column;
//             flex-wrap: nowrap;
//             justify-content: space-evenly;
//             align-items: center;
//             font-size: 0.8rem;
//             .bgdiv{
//                 width: 50px;
//                 height: 50px;
//                 border-radius: 10px;
//                 -webkit-border-radius: 10px;
//                 -moz-border-radius: 10px;
//                 -ms-border-radius: 10px;
//                 -o-border-radius: 10px;
//                 background: rgba(25, 103, 206, 0.589);
//             }
//         }
//     }
// }
.smallMode{
    width: 100%;
    display: flex;
    flex-direction: column;
    margin-top: 20px;
    flex: 1;
    min-height: 0;
    .smallMode_head{
        color: #3074b0;
        font-weight: bold;
    }
    .smallMode_body{
        width: 100%;
        display: flex;
        flex-direction:column;
        justify-content: center;
        align-items: center;
        padding: 10px 10px 0px 20px;
        box-sizing: border-box;
        flex: 1;
        min-height: 0;
        // grid-gap: 20px;
            .button_view{
            width: 90px;
            height: 80px;
            display: flex;
            flex-direction: column;
            flex-wrap: nowrap;
            justify-content: space-evenly;
            align-items: center;
            font-size: 0.8rem;
            .bgdiv{
                width: 50px;
                height: 50px;
                border-radius: 10px;
                -webkit-border-radius: 10px;
                -moz-border-radius: 10px;
                -ms-border-radius: 10px;
                -o-border-radius: 10px;
                background: rgba(25, 103, 206, 0.589);
            }
        }
    }
}
::-webkit-scrollbar{
    width: 8px;
    height: 10px;
}
::-webkit-scrollbar-track{
    width: 6px;
    background: rgba(#101F1C,0.5);
}
::-webkit-scrollbar-thumb{
    background-color: rgba(144,147,153,0.5);
    background-clip: padding-box;
    min-height: 28px;
    transition: background-color 0.3s;
    cursor: pointer;
}
::-webkit-scrollbar-thumb:hover{
    background-color: rgba(144,147,153,0.3);
}
</style>