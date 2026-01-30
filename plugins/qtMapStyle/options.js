/*
 * @Date: 2023-10-19 14:27:06
 * @LastEditors: wangpeizhi
 * @LastEditTime: 2023-10-23 19:52:58
 * @FilePath: \qtmapplot_mapbox_vuecomponents-1\plugins\qtMapStyle\options.js
 */
let mapStyleOption = [
    {
        url:'default',
        label:'暖绿',
        icon:'qtMapStyleLightVec'
    },
    {
        url:'yingxiang',
        label:'影像',
        icon:'qtMapStyleStateImage'
    },
    {
        url:'heizi',
        label:'暗紫',
        icon:'qtMapStyleStateAz'
    },
    {
        url:'huise',
        label:'典灰',
        icon:'qtMapStyleStateDh'
    },
    {
        url:'osm',
        label:'明蓝',
        icon:'qtMapStyleLightOsm'
    }
];
let mapProModeOption = [
    {
        url:'qtMapStyleMecatro',
        label:'墨卡托'
    },
    // {
    //     url:'qtMapStyleLonLat',
    //     label:'经纬度'
    // },
    {
        url:'qtMapStyle3DEarth',
        label:'三维地球'
    },
    {
        url:'qtMapStyleLonLat',
        label:'经纬度'
    },
];
let mapViewOption = [
    {
        url:'qtPlotManageAdd',
        label:'中国周边'
    },
    {
        url:'qtPlotManageAdd',
        label:'东海方向'
    },
    {
        url:'qtPlotManageAdd',
        label:'台海方向'
    },
    {
        url:'qtPlotManageAdd',
        label:'南海方向'
    },
    {
        url:'qtPlotManageAdd',
        label:'中印方向'
    },
    {
        url:'qtPlotManageAdd',
        label:'朝鲜半岛'
    },
    {
        url:'qtPlotManageAdd',
        label:'印度洋'
    },
    {
        url:'qtPlotManageAdd',
        label:'西太平洋'
    },
];
export {
    mapStyleOption,
    mapProModeOption,
    mapViewOption
};