<!-- 原型系统基础态势 -->
<template>
  <div>
    <div class="imgBox" v-show="showPic">

      <div class="boxDiv" v-for="(item, index) in ImageList" :key="index"><img class='imgTitle'
          :src="getImage(item.url)" /></div>
    </div>
    <div class="xitai_ts_content" ref="dom" v-show="false">
      <el-tree ref="lableTree" :data="treeData" :prop="defaultProps" show-checkbox @check-change="handleCheckChange"
        :render-after-expand="false" node-key="id">
      </el-tree>
    </div>
    <div class="collapses" v-show="false" v-for="(item, index) in dsjColl" :key="index">
      <el-collapse :ref="'here' + index" style="width: 200px">
        <el-collapse-item style="background: #ffffff; font-weight: 900" class="jsjdPopupmain"
          :title="item.properties.name">
          <div class="itemDiv" v-for="(temp, indexs) in item.sj" :key="indexs">
            {{ temp }}
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>


<script>
let popupArr = {};
let flagArr = {};
let plotListObj = window.plotPopup = {};
import { loadArr } from "./load";
import { moveingData } from "./moveingData.js";
import { YXUtils } from '../utils';
import {
  screenPoint,
  screenLine,
  screenFlag,
  screenDom,
  jsjdPopup,
  screenPolygon,
} from "./screen";
import {
  savePopupInfo,
  popupPositionAndAngle,
} from "./popupChangeData";
export default {
  name: 'baseSituation',
  props: ["baseUrl"],
  data () {
    return {
      dsjColl: [],
      showPic: false,
      defaultProps: {
        label: "label",
        children: "children",
      },
      ImageList: [{
        url: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/jsll.png`
      }, {
        url: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/zcgj.png`
      }, {
        url: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/byzs.png`
      }, {
        url: `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/zycb.png`
      }],
      getImage: (item) => {
        if (item)
          return item;
      },

      treeData: [
        {
          id: "11",
          label: "战场设施",
          children: [
            // {
            //   id: "111",
            //   label: "中国",
            //   children: [
            //     {
            //       id: "1111",
            //       label: "侦察预警设施",
            //     },
            //     {
            //       id: "1112",
            //       label: "基地设施",
            //       children: [
            //         {
            //           id: "11121",
            //           label: "机场",
            //         },
            //         {
            //           id: "11122",
            //           label: "港口",
            //         },
            //         {
            //           id: "11123",
            //           label: "军营",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1113",
            //       label: "阵地设施",
            //       children: [
            //         {
            //           id: "11131",
            //           label: "导弹阵地",
            //         },
            //         {
            //           id: "11132",
            //           label: "防空阵地",
            //         },
            //         {
            //           id: "11133",
            //           label: "岸防阵地",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1114",
            //       label: "保障设施",
            //       children: [
            //         {
            //           id: "11142",
            //           label: "弹药库",
            //         },
            //         {
            //           id: "11143",
            //           label: "通信站",
            //         },
            //       ],
            //     },
            //   ],
            // },
            {
              id: "112",
              label: "美国",
              children: [
                {
                  id: "1121",
                  label: "侦察预警设施",
                },
                // {
                //   id: "1122",
                //   label: "基地设施",
                //   children: [
                //     {
                //       id: "11221",
                //       label: "机场",
                //     },
                //     {
                //       id: "11222",
                //       label: "港口",
                //     },
                //     {
                //       id: "11223",
                //       label: "军营",
                //     },
                //   ],
                // },
                {
                  id: "1123",
                  label: "阵地设施",
                  children: [
                    {
                      id: "11231",
                      label: "导弹阵地",
                    },
                    {
                      id: "11232",
                      label: "防空阵地",
                    },
                    {
                      id: "11233",
                      label: "岸防阵地",
                    },
                  ],
                },
                {
                  id: "1124",
                  label: "保障设施",
                  children: [
                    {
                      id: "11242",
                      label: "弹药库",
                    },
                    {
                      id: "11243",
                      label: "通信站",
                    },
                  ],
                },
                // {
                //   id: "1125",
                //   label: "其他",
                // },
              ],
            },
            // {
            //   id: "113",
            //   label: "印度",
            //   children: [
            //     {
            //       id: "1131",
            //       label: "侦察预警设施",
            //     },
            //     {
            //       id: "1132",
            //       label: "基地设施",
            //       children: [
            //         {
            //           id: "11321",
            //           label: "机场",
            //         },
            //         {
            //           id: "11322",
            //           label: "港口",
            //         },
            //         {
            //           id: "11323",
            //           label: "军营",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1133",
            //       label: "阵地设施",
            //       children: [
            //         {
            //           id: "11331",
            //           label: "导弹阵地",
            //         },
            //         {
            //           id: "11332",
            //           label: "防空阵地",
            //         },
            //         {
            //           id: "11333",
            //           label: "岸防阵地",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1134",
            //       label: "保障设施",
            //       children: [
            //         {
            //           id: "11342",
            //           label: "弹药库",
            //         },
            //         {
            //           id: "11343",
            //           label: "通信站",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1135",
            //       label: "其他",
            //     },
            //   ],
            // },
            // {
            //   id: "114",
            //   label: "日本",
            //   children: [
            //     {
            //       id: "1141",
            //       label: "侦察预警设施",
            //     },
            //     {
            //       id: "1142",
            //       label: "基地设施",
            //       children: [
            //         {
            //           id: "11421",
            //           label: "机场",
            //         },
            //         {
            //           id: "11422",
            //           label: "港口",
            //         },
            //         {
            //           id: "11423",
            //           label: "军营",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1143",
            //       label: "阵地设施",
            //       children: [
            //         {
            //           id: "11431",
            //           label: "导弹阵地",
            //         },
            //         {
            //           id: "11432",
            //           label: "防空阵地",
            //         },
            //         {
            //           id: "11433",
            //           label: "岸防阵地",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1144",
            //       label: "保障设施",
            //       children: [
            //         {
            //           id: "11442",
            //           label: "弹药库",
            //         },
            //         {
            //           id: "11443",
            //           label: "通信站",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1145",
            //       label: "其他",
            //     },
            //   ],
            // },
            // {
            //   id: "115",
            //   label: "韩国",
            //   children: [
            //     {
            //       id: "1151",
            //       label: "侦察预警设施",
            //     },
            //     {
            //       id: "1152",
            //       label: "基地设施",
            //       children: [
            //         {
            //           id: "11521",
            //           label: "机场",
            //         },
            //         {
            //           id: "11522",
            //           label: "港口",
            //         },
            //         {
            //           id: "11523",
            //           label: "军营",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1153",
            //       label: "阵地设施",
            //       children: [
            //         {
            //           id: "11531",
            //           label: "导弹阵地",
            //         },
            //         {
            //           id: "11532",
            //           label: "防空阵地",
            //         },
            //         {
            //           id: "11533",
            //           label: "岸防阵地",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1154",
            //       label: "保障设施",
            //       children: [
            //         {
            //           id: "11542",
            //           label: "弹药库",
            //         },
            //         {
            //           id: "11543",
            //           label: "通信站",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1155",
            //       label: "其他",
            //     },
            //   ],
            // },
            // {
            //   id: "116",
            //   label: "英国",
            //   children: [
            //     {
            //       id: "1161",
            //       label: "侦察预警设施",
            //     },
            //     {
            //       id: "1162",
            //       label: "基地设施",
            //       children: [
            //         {
            //           id: "11621",
            //           label: "机场",
            //         },
            //         {
            //           id: "11622",
            //           label: "港口",
            //         },
            //         {
            //           id: "11623",
            //           label: "军营",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1163",
            //       label: "阵地设施",
            //       children: [
            //         {
            //           id: "11631",
            //           label: "导弹阵地",
            //         },
            //         {
            //           id: "11632",
            //           label: "防空阵地",
            //         },
            //         {
            //           id: "11633",
            //           label: "岸防阵地",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1164",
            //       label: "保障设施",
            //       children: [
            //         {
            //           id: "11642",
            //           label: "弹药库",
            //         },
            //         {
            //           id: "11643",
            //           label: "通信站",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1165",
            //       label: "其他",
            //     },
            //   ],
            // },
            // {
            //   id: "117",
            //   label: "俄罗斯",
            //   children: [
            //     {
            //       id: "1171",
            //       label: "侦察预警设施",
            //     },
            //     {
            //       id: "1172",
            //       label: "基地设施",
            //       children: [
            //         {
            //           id: "11721",
            //           label: "机场",
            //         },
            //         {
            //           id: "11722",
            //           label: "港口",
            //         },
            //         {
            //           id: "11723",
            //           label: "军营",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1173",
            //       label: "阵地设施",
            //       children: [
            //         {
            //           id: "11731",
            //           label: "导弹阵地",
            //         },
            //         {
            //           id: "11732",
            //           label: "防空阵地",
            //         },
            //         {
            //           id: "11733",
            //           label: "岸防阵地",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1174",
            //       label: "保障设施",
            //       children: [
            //         {
            //           id: "11742",
            //           label: "弹药库",
            //         },
            //         {
            //           id: "11743",
            //           label: "通信站",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1175",
            //       label: "其他",
            //     },
            //   ],
            // },
            // {
            //   id: "118",
            //   label: "法国",
            //   children: [
            //     {
            //       id: "1181",
            //       label: "侦察预警设施",
            //     },
            //     {
            //       id: "1182",
            //       label: "基地设施",
            //       children: [
            //         {
            //           id: "11821",
            //           label: "机场",
            //         },
            //         {
            //           id: "11822",
            //           label: "港口",
            //         },
            //         {
            //           id: "11823",
            //           label: "军营",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1183",
            //       label: "阵地设施",
            //       children: [
            //         {
            //           id: "11831",
            //           label: "导弹阵地",
            //         },
            //         {
            //           id: "11832",
            //           label: "防空阵地",
            //         },
            //         {
            //           id: "11833",
            //           label: "岸防阵地",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1184",
            //       label: "保障设施",
            //       children: [
            //         {
            //           id: "11842",
            //           label: "弹药库",
            //         },
            //         {
            //           id: "11843",
            //           label: "通信站",
            //         },
            //       ],
            //     },
            //     {
            //       id: "1185",
            //       label: "其他",
            //     },
            //   ],
            // },
          ],
        },
        {
          id: "12",
          label: "兵力部署",
          children: [
            {
              id: "121",
              label: "中国",
              children: [
                {
                  id: "1211",
                  label: "领导与指挥机构",
                  children: [
                    {
                      id: "12111",
                      label: "司令部",
                    },
                    {
                      id: "12113",
                      label: "指挥关系线",
                    },
                  ],
                },
                {
                  id: "1212",
                  label: "部队部署",
                },
                {
                  id: "1213",
                  label: "战略平台",
                  children: [
                    {
                      id: "12131",
                      label: "空基战略平台部署",
                      children: [
                        {
                          id: "121311",
                          label: "轰炸机",
                        },
                        {
                          id: "121312",
                          label: "隐身飞机",
                        },
                        {
                          id: "121313",
                          label: "侦察机",
                        },
                        {
                          id: "121314",
                          label: "加油机",
                        },
                      ],
                    },
                    {
                      id: "12132",
                      label: "海基战略平台部署",
                      children: [
                        {
                          id: "121321",
                          label: "航空母舰",
                        },
                        {
                          id: "121322",
                          label: "两栖攻击舰",
                        },
                        {
                          id: "121323",
                          label: "核潜艇",
                        },
                      ],
                    },
                    {
                      id: "12133",
                      label: "陆基战略平台部署",
                      children: [
                        {
                          id: "121331",
                          label: "反导系统",
                        },
                      ],
                    },
                    {
                      id: "12134",
                      label: "天基战略平台部署",
                      children: [
                        {
                          id: "121341",
                          label: "天基卫星",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: "122",
              label: "美国",
              children: [
                {
                  id: "1221",
                  label: "领导与指挥机构",
                  children: [
                    {
                      id: "12211",
                      label: "司令部",
                    },
                    {
                      id: "12212",
                      label: "领导与指挥结构图",
                    },
                    {
                      id: "12213",
                      label: "指挥关系线",
                    },
                  ],
                },
                {
                  id: "1222",
                  label: "部队部署",
                },
                {
                  id: "1223",
                  label: "战略平台",
                  children: [
                    {
                      id: "12231",
                      label: "空基战略平台部署",
                      children: [
                        {
                          id: "122311",
                          label: "轰炸机",
                        },
                        {
                          id: "122312",
                          label: "隐身飞机",
                        },
                        {
                          id: "122313",
                          label: "侦察机",
                        },
                        {
                          id: "122314",
                          label: "加油机",
                        },
                      ],
                    },
                    {
                      id: "12232",
                      label: "海基战略平台部署",
                      children: [
                        {
                          id: "122321",
                          label: "航空母舰",
                        },
                        {
                          id: "122322",
                          label: "两栖攻击舰",
                        },
                        {
                          id: "122323",
                          label: "核潜艇",
                        },
                        {
                          id: "122324",
                          label: "港口基地",
                        },
                      ],
                    },
                    {
                      id: "12233",
                      label: "陆基战略平台部署",
                      children: [
                        {
                          id: "122331",
                          label: "反导系统",
                        },
                      ],
                    },
                    {
                      id: "12234",
                      label: "天基战略平台部署",
                      children: [
                        {
                          id: "122341",
                          label: "天基卫星",
                        },
                      ],
                    },
                  ],
                },
              ],
            },

            {
              id: "123",
              label: "印度",
              children: [
                {
                  id: "1231",
                  label: "领导与指挥机构",
                  children: [
                    {
                      id: "12311",
                      label: "司令部",
                    },
                    {
                      id: "12313",
                      label: "指挥关系线",
                    },
                  ],
                },
                {
                  id: "1232",
                  label: "部队部署",
                },
                {
                  id: "1233",
                  label: "战略平台",
                  children: [
                    {
                      id: "12331",
                      label: "空基战略平台部署",
                      children: [
                        {
                          id: "123311",
                          label: "轰炸机",
                        },
                        {
                          id: "123312",
                          label: "隐身飞机",
                        },
                        {
                          id: "123313",
                          label: "侦察机",
                        },
                        {
                          id: "123314",
                          label: "加油机",
                        },
                      ],
                    },
                    {
                      id: "12332",
                      label: "海基战略平台部署",
                      children: [
                        {
                          id: "123321",
                          label: "航空母舰",
                        },
                        {
                          id: "123322",
                          label: "两栖攻击舰",
                        },
                        {
                          id: "123323",
                          label: "核潜艇",
                        },
                        {
                          id: "123324",
                          label: "港口基地",
                        },
                      ],
                    },
                    {
                      id: "12333",
                      label: "陆基战略平台部署",
                      children: [
                        {
                          id: "123331",
                          label: "反导系统",
                        },
                      ],
                    },
                    {
                      id: "12334",
                      label: "天基战略平台部署",
                      children: [
                        {
                          id: "123341",
                          label: "天基卫星",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: "124",
              label: "日本",
              children: [
                {
                  id: "1241",
                  label: "领导与指挥机构",
                  children: [
                    {
                      id: "12411",
                      label: "司令部",
                    },
                    {
                      id: "12413",
                      label: "指挥关系线",
                    },
                  ],
                },
                {
                  id: "1242",
                  label: "部队部署",
                },
                {
                  id: "1243",
                  label: "战略平台",
                  children: [
                    {
                      id: "12431",
                      label: "空基战略平台部署",
                      children: [
                        {
                          id: "124311",
                          label: "轰炸机",
                        },
                        {
                          id: "124312",
                          label: "隐身飞机",
                        },
                        {
                          id: "124313",
                          label: "侦察机",
                        },
                        {
                          id: "124314",
                          label: "加油机",
                        },
                      ],
                    },
                    {
                      id: "12432",
                      label: "海基战略平台部署",
                      children: [
                        {
                          id: "124321",
                          label: "航空母舰",
                        },
                        {
                          id: "124322",
                          label: "两栖攻击舰",
                        },
                        {
                          id: "124323",
                          label: "核潜艇",
                        },
                        {
                          id: "124324",
                          label: "港口基地",
                        },
                      ],
                    },
                    {
                      id: "12433",
                      label: "陆基战略平台部署",
                      children: [
                        {
                          id: "124331",
                          label: "反导系统",
                        },
                      ],
                    },
                    {
                      id: "12434",
                      label: "天基战略平台部署",
                      children: [
                        {
                          id: "124341",
                          label: "天基卫星",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: "125",
              label: "韩国",
              children: [
                {
                  id: "1251",
                  label: "领导与指挥机构",
                  children: [
                    {
                      id: "12511",
                      label: "司令部",
                    },
                    {
                      id: "12513",
                      label: "指挥关系线",
                    },
                  ],
                },
                {
                  id: "1252",
                  label: "部队部署",
                },
                {
                  id: "1253",
                  label: "战略平台",
                  children: [
                    {
                      id: "12531",
                      label: "空基战略平台部署",
                      children: [
                        {
                          id: "125311",
                          label: "轰炸机",
                        },
                        {
                          id: "125312",
                          label: "隐身飞机",
                        },
                        {
                          id: "125313",
                          label: "侦察机",
                        },
                        {
                          id: "125314",
                          label: "加油机",
                        },
                      ],
                    },
                    {
                      id: "12532",
                      label: "海基战略平台部署",
                      children: [
                        {
                          id: "125321",
                          label: "航空母舰",
                        },
                        {
                          id: "125322",
                          label: "两栖攻击舰",
                        },
                        {
                          id: "125323",
                          label: "核潜艇",
                        },
                        {
                          id: "125324",
                          label: "港口基地",
                        },
                      ],
                    },
                    {
                      id: "12533",
                      label: "陆基战略平台部署",
                      children: [
                        {
                          id: "125331",
                          label: "反导系统",
                        },
                      ],
                    },
                    {
                      id: "12534",
                      label: "天基战略平台部署",
                      children: [
                        {
                          id: "125341",
                          label: "天基卫星",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: "126",
              label: "英国",
              children: [
                {
                  id: "1261",
                  label: "领导与指挥机构",
                  children: [
                    {
                      id: "12611",
                      label: "司令部",
                    },
                    {
                      id: "12613",
                      label: "指挥关系线",
                    },
                  ],
                },
                {
                  id: "1262",
                  label: "部队部署",
                },
                {
                  id: "1263",
                  label: "战略平台",
                  children: [
                    {
                      id: "12631",
                      label: "空基战略平台部署",
                      children: [
                        {
                          id: "126311",
                          label: "轰炸机",
                        },
                        {
                          id: "126312",
                          label: "隐身飞机",
                        },
                        {
                          id: "126313",
                          label: "侦察机",
                        },
                        {
                          id: "126314",
                          label: "加油机",
                        },
                      ],
                    },
                    {
                      id: "12632",
                      label: "海基战略平台部署",
                      children: [
                        {
                          id: "126321",
                          label: "航空母舰",
                        },
                        {
                          id: "126322",
                          label: "两栖攻击舰",
                        },
                        {
                          id: "126323",
                          label: "核潜艇",
                        },
                        {
                          id: "126324",
                          label: "港口基地",
                        },
                      ],
                    },
                    {
                      id: "12633",
                      label: "陆基战略平台部署",
                      children: [
                        {
                          id: "126331",
                          label: "反导系统",
                        },
                      ],
                    },
                    {
                      id: "12634",
                      label: "天基战略平台部署",
                      children: [
                        {
                          id: "126341",
                          label: "天基卫星",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: "127",
              label: "俄罗斯",
              children: [
                {
                  id: "1271",
                  label: "领导与指挥机构",
                  children: [
                    {
                      id: "12711",
                      label: "司令部",
                    },
                    {
                      id: "12713",
                      label: "指挥关系线",
                    },
                  ],
                },
                {
                  id: "1272",
                  label: "部队部署",
                },
                {
                  id: "1273",
                  label: "战略平台",
                  children: [
                    {
                      id: "12731",
                      label: "空基战略平台部署",
                      children: [
                        {
                          id: "127311",
                          label: "轰炸机",
                        },
                        {
                          id: "127312",
                          label: "隐身飞机",
                        },
                        {
                          id: "127313",
                          label: "侦察机",
                        },
                        {
                          id: "127314",
                          label: "加油机",
                        },
                      ],
                    },
                    {
                      id: "12732",
                      label: "海基战略平台部署",
                      children: [
                        {
                          id: "127321",
                          label: "航空母舰",
                        },
                        {
                          id: "127322",
                          label: "两栖攻击舰",
                        },
                        {
                          id: "127323",
                          label: "核潜艇",
                        },
                        {
                          id: "127324",
                          label: "港口基地",
                        },
                      ],
                    },
                    {
                      id: "12733",
                      label: "陆基战略平台部署",
                      children: [
                        {
                          id: "127331",
                          label: "反导系统",
                        },
                      ],
                    },
                    {
                      id: "12734",
                      label: "天基战略平台部署",
                      children: [
                        {
                          id: "127341",
                          label: "天基卫星",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: "128",
              label: "法国",
              children: [
                {
                  id: "1281",
                  label: "领导与指挥机构",
                  children: [
                    {
                      id: "12811",
                      label: "司令部",
                    },
                    {
                      id: "12813",
                      label: "指挥关系线",
                    },
                  ],
                },
                {
                  id: "1282",
                  label: "部队部署",
                },
                {
                  id: "1283",
                  label: "战略平台",
                  children: [
                    {
                      id: "12831",
                      label: "空基战略平台部署",
                      children: [
                        {
                          id: "128311",
                          label: "轰炸机",
                        },
                        {
                          id: "128312",
                          label: "隐身飞机",
                        },
                        {
                          id: "128313",
                          label: "侦察机",
                        },
                        {
                          id: "128314",
                          label: "加油机",
                        },
                      ],
                    },
                    {
                      id: "12832",
                      label: "海基战略平台部署",
                      children: [
                        {
                          id: "128321",
                          label: "航空母舰",
                        },
                        {
                          id: "128322",
                          label: "两栖攻击舰",
                        },
                        {
                          id: "128323",
                          label: "核潜艇",
                        },
                        {
                          id: "128324",
                          label: "港口基地",
                        },
                      ],
                    },
                    {
                      id: "12833",
                      label: "陆基战略平台部署",
                      children: [
                        {
                          id: "128331",
                          label: "反导系统",
                        },
                      ],
                    },
                    {
                      id: "12834",
                      label: "天基战略平台部署",
                      children: [
                        {
                          id: "128341",
                          label: "天基卫星",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "13",
          label: "军事专题",
          children: [
            {
              id: "131",
              label: "美军全球兵力部署",
            },
            {
              id: "132",
              label: "美军防空反导体系部署",
            },
            {
              id: "133",
              label: "美军侦察预警兵力部署",
            },
            {
              id: "134",
              label: "美军反潜兵力部署",
            },
            {
              id: "137",
              label: "美军全球兵力部署详情",
            },
            {
              id: "138",
              label: "美盟兵力部署详情",
            },
            {
              id: "140",
              label: "美盟基地静态部署",
            },
            {
              id: "139",
              label: "航母默认能力范围",
            },
            // {
            //   id: "138",
            //   label: "防空识别区",
            // },
          ],
        },
      ],
      layerDict: [
        // 'world_land_polygon_zhuan_china',
        "vec_war_zone_polygons_middle",
        "vec_war_zone_polygons_east",
        "vec_war_zone_polygons_south",
        "vec_war_zone_polygons_west",
        "vec_war_zone_polygons_north",
        "vec_war_zone_line",
        "vec_war_zone_point",
        "oneway_link",
        "oneway_link_ocean",
        "oneway_link_label_land",
        "oneway_link_label_ocean",
        "war_zone_polygons_usa",
        "war_zone_line_usa",
        "war_zone_point_usa",
        "vec_war_zone_polygons_russia",
        "vec_war_zone_line_russia",
        "vec_war_zone_point_russia",
        "world_land_polygon_zhuan_usa"
      ]
    }
  },
  mounted () {
    YXUtils._judgeIfMapRenderComplete('loadComplete', (e) => {
      if (e) {

        map.on("zoomend", () => {
          var zoom = map.getZoom(),
            val = false;
          if (zoom > 4.6) {
            val = true;
          }
          if (this.updateByZoom) {
            this.updateByZoom(val);
          }
        });
      }
    })

  },
  methods: {
    /**
     * 控制目标的层级缩放
     */
    updateByZoom (val) {
      moveingData.features.map((item) => {
        if (
          item.properties.type !== "航母轨迹" &&
          item.properties.type !== "战略侦察机轨迹" &&
          item.properties.type !== "隐形战斗机轨迹" &&
          item.properties.type !== "战略轰炸机轨迹"
        ) {
          var id = item.properties.Id + "jtbs";
          var plot = mapSDK.getObjFromMapById(id);
          if (plot) {
            plot.spreadUpdate({
              visible: val,
              "label-visible": val,
            });
          }
        }
      });
    },
    addToMap () {
      map.setZoom(3.8485878119318473) // 临时补丁，解决因为无极缩放在不同层级大小不同导致的问题
      this._initData()
      // this.$parent.$refs.diplomacyRef.$refs.diplomacyChart.addyhgj();
      YXUtils.setCameraByName('全局视角')
      setTimeout(() => {
        this.addZhtst();
        YXUtils.setVisibleLayer(this.layerDict, true)
        // let node = { id: "gjlc_mgjmm" };
        // this.$parent.$refs.eventTree.selectNode(node, true);
        // let node1 = { id: "ydyl" };
        // this.$parent.$refs.eventTree.selectNode(node1, true);
        // let node2 = { id: "mgzq" };
        // this.$parent.$refs.eventTree.selectNode(node2, true);
        // let node3 = { id: "elszq" };
        // this.$parent.$refs.eventTree.selectNode(node3, true);
      }, 500);
      this.showPic = true
    },
    remove () {
      this.showPic = false
      // this.$parent.$refs.diplomacyRef.$refs.diplomacyChart.removeYhgj()
      this.removeZhtst();
      this.$refs.lableTree.setCheckedKeys([]);
      YXUtils.setVisibleLayer(this.layerDict, false)
      // let node = { id: "gjlc_mgjmm" };  临时注释
      // this.$parent.$refs.eventTree.selectNode(node, false);
      // let node1 = { id: "ydyl" };
      // this.$parent.$refs.eventTree.selectNode(node1, false);
      // let node2 = { id: "mgzq" };
      // this.$parent.$refs.eventTree.selectNode(node2, false);
      // let node3 = { id: "elszq" };
      // this.$parent.$refs.eventTree.selectNode(node3, false);
    },

    _initData () {
      this.dsjColl = loadArr["热门事件位置"].features.filter(
        (r) => r.properties.type == "大炸点"
      );

      window.playPopupControl = new QTMap.QTGeoGraphicalPopCon(window.mapSDK);

    },
    //图层树改变事件
    handleCheckChange (data, cheched, indeter) {
      //如果选中进这里
      if (indeter) return;

      //获取所有没有子节点的子节点
      let arr = [];
      //递归获取根节点
      let getAllChild = function (datas) {
        datas.forEach((item) => {
          if (item.children) {
            getAllChild(item.children);
          } else {
            arr.push(item);
          }
        });
      };
      getAllChild([data]);
      //遍历根节点
      arr.forEach((item) => {
        if (cheched) {

          this.addPlot(item);
        } else {
          this.removePlot(item);
        }
      });
    },

    //删除综合态势图
    removeZhtst () {
      for (let item in plotListObj["热门事件位置"]) {
        plotListObj["热门事件位置"][item].remove();
        delete plotListObj["热门事件位置"][item];
      }
      plotListObj["热门事件位置"] = null;
    },
    //删除标号
    removePlot (object) {
      if (object) {
        let fb = "全球M基础点位";
        let fbBS = object.id.substr(0, 3);
        if (fbBS == "111" || fbBS == "121") {
          fb = "我方";
        } else if (fbBS == "113" || fbBS == "123") {
          fb = "印作战目标";
        } else if (fbBS == "114" || fbBS == "124") {
          fb = "日作战目标";
        } else if (fbBS == "115" || fbBS == "125") {
          fb = "韩作战目标";
        } else if (fbBS == "116" || fbBS == "126") {
          fb = "英作战目标";
        } else if (fbBS == "117" || fbBS == "127") {
          fb = "俄罗斯作战目标";
        } else if (fbBS == "118" || fbBS == "128") {
          fb = "法国作战目标";
        }
        this.removeAbility(object)
        let data = plotListObj[object.label + fb];
        if (!data) return;

        for (let item in data) {
          if (data[item] && data[item].remove) {
            data[item].remove();
          }
        }
        plotListObj[object.label + fb] = null;
        if (object.label == "领导与指挥结构图") {
          this.showImg = false;
        }
        if (object.label == "美军全球兵力部署详情") {
          for (let item in popupArr) {
            if (item.indexOf("Popup") != -1 && item.indexOf("jdPopup") == -1) {
              popupArr[item].close();
            }
          }
        }
        if (object.label == "美盟兵力部署详情") {
          for (let item in popupArr) {
            if (item.indexOf("jdPopup") != -1) {
              popupArr[item].close();
            }
          }
        }
        if (object.label == '美盟基地静态部署') {
          for (let item in popupArr) {
            if (item.indexOf("BaseJtbs") != -1) {
              popupArr[item].close();
            }
          }
        }
      }
    },
    removeAbility (object) {
      if (object.label !== '能力范围') return;
      this.hmHasAbility = false;
      var plotList = this._filtersHmPlot();
      for (var i = 0; i < plotList.length; i++) {
        if (plotList[i] && plotList[i]._partsManager) {
          let nlq = plotList[i]._partsManager.getChildByName(
            plotList[i].id + "loadAmrecian"
          );
          if (nlq) {
            plotList[i].removeAbility(plotList[i].id + "loadAmrecian");

            delete plotList[i]._partsManager.objectMap[plotList[i].id + "loadAmrecian"]
            delete plotList[i]._partsManager.partOpts[plotList[i].id + "loadAmrecian"]
          }
        }

      }
    },
    //添加标号
    addPlot (object, area) {
      let fb = "全球M基础点位";
      let data = null;
      let fbBS = object.id.substr(0, 3);
      if (fbBS == "111" || fbBS == "121") {
        fb = "我方";
      } else if (fbBS == "113" || fbBS == "123") {
        fb = "印作战目标";
      } else if (fbBS == "114" || fbBS == "124") {
        fb = "日作战目标";
      } else if (fbBS == "115" || fbBS == "125") {
        fb = "韩作战目标";
      } else if (fbBS == "116" || fbBS == "126") {
        fb = "英作战目标";
      } else if (fbBS == "117" || fbBS == "127") {
        fb = "俄罗斯作战目标";
      } else if (fbBS == "118" || fbBS == "128") {
        fb = "法国作战目标";
      }

      if (plotListObj[object.label + fb]) return;
      plotListObj[object.label + fb] = {};
      loadArr[fb].features.forEach((r, index) => r.properties.id = loadArr[fb].name + index)
      var loadArrList = popupPositionAndAngle(loadArr[fb]);
      if (area == "bfslb") {
        loadArrList.features = loadArrList.features.filter(
          (r) => r.properties.area == "北方司令部"
        );
      }

      switch (object.label) {
        case "侦察预警设施":
          data = loadArrList.features.filter(
            (r) =>
              r.properties.type == "雷达站" || r.properties.type == "战略雷达站"
          );
          break;
        case "机场":
          data = loadArrList.features.filter(
            (r) =>
              r.properties.type == "机场" ||
              r.properties.type == "空军基地" ||
              r.properties.type == "空军部队"
          );
          break;
        case "港口":
          // var data1 = popupPositionAndAngle(loadArr[fb])

          data = loadArrList.features.filter(
            (r) =>
              r.properties.type == "港口" ||
              r.properties.type == "海军基地" ||
              r.properties.type == "海军部队"
          );

          break;

        case "港口基地":
          if (plotListObj["港口基地全球M基础点位"] == {}) {
            for (let item in plotListObj["港口基地全球M基础点位"]) {
              if (item.indexOf("Popup") != -1) {
                plotListObj["港口基地全球M基础点位"][item].open();
              }
            }
          } else {
            data = loadArrList.features.filter(
              (r) => r.properties.type == "静态部署港口"
            );
          }

          break;
        case "军营":
          data = loadArrList.features.filter(
            (r) =>
              r.properties.type == "兵营" ||
              r.properties.type == "陆军部队" ||
              r.properties.type == "陆军基地"
          );
          break;
        case "导弹阵地":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "导弹"
          );
          break;
        case "防空阵地":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "萨德阵地"
          );
          break;
        case "岸防阵地":
          break;
        case "雷达站":
          data = loadArrList.features.filter(
            (r) =>
              r.properties.type == "战略雷达站" || r.properties.type == "雷达"
          );
          break;
        case "弹药库":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "弹药库"
          );
          break;
        case "通信站":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "通信站"
          );
          break;
        case "司令部":
          data = loadArrList.features.filter(
            (r) =>
              r.properties.type == "M司令部" ||
              r.properties.type == "大区司令部"
          );
          break;
        case "部队部署":
          data = loadArrList.features.filter(
            (r) =>
              r.properties.type == "空军" ||
              r.properties.type == "海军" ||
              r.properties.type == "陆军" ||
              r.properties.type == "陆战队" ||
              r.properties.type == "维和部队"
          );
          break;
        case "轰炸机":
          data = loadArrList.features.filter(
            (r) =>
              r.properties.type == "B2轰炸机" ||
              r.properties.type == "战略轰炸机"
          );
          break;
        case "隐身飞机":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "隐形战斗机"
          );
          break;
        case "侦察机":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "战略侦察机"
          );
          break;
        case "加油机":
          break;
        case "航空母舰":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "航母"
          );
          break;
        case "两栖攻击舰":
          data = loadArrList.features.filter(
            (r) =>
              r.properties.type == "两栖攻击舰" ||
              r.properties.type == "巡洋舰" ||
              r.properties.type == "驱逐舰"
          );
          break;
        case "核潜艇":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "核潜艇"
          );
          break;
        case "反导系统":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "反导系统"
          );
          break;
        case "天基卫星":
          break;
        case "美军全球兵力部署":
          // data = loadArr[fb].features.filter(
          //   (r) =>
          //     r.properties.type == "空军" ||
          //     r.properties.type == "海军" ||
          //     r.properties.type == "陆军" ||
          //     r.properties.type == "陆战队"
          // );
          break;
        case "美军防空反导体系部署":
          break;
        // case "美军侦察预警兵力部署":
        //    data = loadArrList.features.filter(
        //     (r) => r.properties.type == "雷达站"
        //   );
        //   break;
        case "美军反潜兵力部署":
          break;
        case "领导与指挥结构图":
          this.showImg = true;
          break;
        case "指挥关系线":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "虚线"
          );
          break;
        case "防空识别区":
          data = loadArrList.features.filter(
            (r) =>
              r.properties.type == "防空识别区" ||
              r.properties.type == "防空识别区注记"
          );
          break;
        case "美军全球兵力部署详情":
          for (let item in popupArr) {
            if (item.indexOf("Popup") != -1 && item.indexOf("jdPopup") == -1) {
              popupArr[item].open();
            }
          }
          break;
        case "美盟兵力部署详情":
          for (let item in popupArr) {
            if (item.indexOf("jdPopup") != -1) {
              popupArr[item].open();
            }
          }
          break;
        case "美盟基地静态部署":
          if (object.label == '美盟基地静态部署') {
            for (let item in popupArr) {
              if (item.indexOf("BaseJtbs") != -1) {
                popupArr[item].open();
              }
            }
          }
        case "海上态势":
          break;
        case "空中态势":
          break;
        case "其他":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "其他"
          );
          break;
        case "司令部":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "司令部"
          );
          break;
        case "弹药库":
          data = loadArrList.features.filter(
            (r) => r.properties.type == "弹药库"
          );
          break;
        case "能力范围":
          // 获取能力圈的数据信息
          data = loadArrList.features.filter(
            (r) => r.properties.type == "航母"
          );

          break;
        default:
          break;
      }
      if (!data) return;
      //循环遍历图层中数据
      for (let i = 0; i < data.length; i++) {
        //从新赋值图层样式
        if (plotListObj[object.label + fb][i]) return;
        plotListObj[object.label + fb][i] = {};
        this.checkLayer(data[i], object.label + fb, i);
      }
    },
    //标号上图
    showPlot (data, obj, index) {
      let option = screenPoint(data, obj, index);
      let plot1 = new QTMap.QTJPlot(mapSDK, option);
      plot1.fixScreenSize = true
      plot1.addToMap();
      plotListObj[obj][index] = plot1;
    },
    //海军、陆军、空军基地弹窗
    loadPopup (data, obj, index) {
      return
      if (!data.properties.name || data.properties.name == "" || data.properties.name == '火箭军' || data.properties.name == '空军基地' || data.properties.name == '中国人民解放军驻吉布提保障基地' || !(data.properties.type === '空军' || data.properties.type === '海军' || data.properties.type === '陆战队' || data.properties.type === '空军基地' || data.properties.type === '海军基地' || data.properties.type === '陆军基地')) return
      let jsjdPopupObject = new QTMap.QTPlotPopup(mapSDK, jsjdPopup(data));
      jsjdPopupObject.addToMap(jsjdPopupObject);
      jsjdPopupObject.addMoveDragCallBack((e) => {
        savePopupInfo({
          id: e.id,
          armLength: e.lineLength,
          rotationAngle: e.rotation,
          parallelLineLength: e.parallelLineLength,
        });
        // data.properties.attributes.popup.rotationAngle = e.rotation;
        // data.properties.attributes.popup.armLength = e.lineLength;
      });

      if (data.properties && data.properties.popupType && data.properties.popupType == 'jtbs') {
        plotListObj[obj][index + "BaseJtbs"] = jsjdPopupObject;
        popupArr[data.properties.id + "BaseJtbs"] = jsjdPopupObject;
        popupArr[data.properties.id + "BaseJtbs"].close();
        popupArr[data.properties.id + "BaseJtbs"]._visible = false;
      } else if (data.jdPopup) {
        plotListObj[obj][index + "jdPopup"] = jsjdPopupObject;
        popupArr[data.properties.id + "jdPopup"] = jsjdPopupObject;
        popupArr[data.properties.id + "jdPopup"].close();
        popupArr[data.properties.id + "jdPopup"]._visible = false;
      } else {
        plotListObj[obj][index + "Popup"] = jsjdPopupObject;
        popupArr[data.properties.id + "Popup"] = jsjdPopupObject;
        popupArr[data.properties.id + "Popup"].close();
        popupArr[data.properties.id + "Popup"]._visible = false;
      }

    },
    //标号上图
    checkLayer (data, obj, index) {

      let option = null;
      let plot1 = null;
      data.width = 20;
      data.height = 20;
      switch (data.properties.type) {
        case "大区司令部":
          this.choosePic(data, obj, index);
          break;
        case "司令部":
          data.type = "10:90010001zb";
          data.width = 5;
          data.height = 5;
          this.showPlot(data, obj, index);
          // this.loadPopup(data, obj, index);
          break;
        case "M司令部":
          data.width = 50;
          data.height = 50;
          option = screenFlag(data, obj, index);
          plot1 = new QTMap.QTMapObject(mapSDK, option);
          plot1.fixScreenSize = true
          plot1.addToMap();
          flagArr[data.properties.id] = { plot1 };
          plotListObj[obj][index] = plot1;
          break;
        case "维和部队":
          data.width = 50;
          data.height = 50;
          option = screenFlag(data, obj, index);
          plot1 = new QTMap.QTMapObject(mapSDK, option);
          plot1.fixScreenSize = true
          plot1.addToMap();
          flagArr[data.properties.id] = { plot1 };
          plotListObj[obj][index] = plot1;
          data.type = "10:20020400zb";
          data.width = 30;
          data.height = 20;
          data.properties.offset = [25, -60];
          data.label_opacity = 1;
          data.lable_offset = [2, 0.5];
          data.properties.name = data.properties.country;
          this.showPlot(data, obj, index + "whbd");
          break;
        case "空军":
          data.type = "10:01020103z";
          this.showPlot(data, obj, index);
          //基地弹窗
          this.loadPopup(data, obj, index);
          break;
        case "陆军":
          data.type = "10:01020102z";
          this.showPlot(data, obj, index);
          //基地弹窗
          this.loadPopup(data, obj, index);
          break;
        case "海军":
          data.type = "10:01020105z";
          this.showPlot(data, obj, index);
          //基地弹窗
          this.loadPopup(data, obj, index);
          break;
        case "陆战队":
          data.type = "10:01020104z";
          this.showPlot(data, obj, index);
          //基地弹窗
          this.loadPopup(data, obj, index);
          break;
        case "其他":
          data.type = "10:90010001zb";
          data.width = 5;
          data.height = 5;
          this.showPlot(data, obj, index);
          break;
        case "空军基地":
          data.width = 20;
          data.height = 20;
          if (obj.indexOf("我方") != -1) {
            data.type = "10:06010103zb";
          } else {
            data.type = "10:20020152zb";
          }
          this.showPlot(data, obj, index);
          data.jdPopup = true;
          //基地弹窗
          this.loadPopup(data, obj, index);

          break;
        case "海军基地":
          if (data.properties.name == "中国人民解放军驻吉布提保障基地") {
            data.label_opacity = 1;
          }
          data.width = 20;
          data.height = 20;
          data.type = "10:05010100zb";
          this.showPlot(data, obj, index);
          data.jdPopup = true;
          //基地弹窗

          this.loadPopup(data, obj, index);
          break;
        case "兵营":
          data.width = 5;
          data.height = 5;
          data.type = "10:90010001zb";
          this.showPlot(data, obj, index);
          break;
        case "导弹":
          data.height = 30;
          data.label_opacity = 1;
          data.type = "10:02030105zb";
          this.showPlot(data, obj, index);
          break;
        case "萨德阵地":
          data.height = 30;
          data.label_opacity = 1;
          data.type = "10:02030105zb";
          this.showPlot(data, obj, index);
          break;
        case "雷达站":
          data.type = "10:02110100zb";
          this.showPlot(data, obj, index);
          break;
        case "雷达":
          data.type = "10:02110100zb";
          this.showPlot(data, obj, index);
          break;
        case "战略雷达站":
          data.type = "10:02110100zb";
          this.showPlot(data, obj, index);
          break;
        case "空军部队":
          data.type = "10:20020152zb";
          this.showPlot(data, obj, index);
          break;
        case "陆军部队":
          data.width = 5;
          data.height = 5;
          data.type = "10:90010001zb";
          this.showPlot(data, obj, index);
          break;
        case "陆军基地":
          data.width = 5;
          data.height = 5;
          data.type = "10:90010001zb";
          this.showPlot(data, obj, index);
          data.jdPopup = true;
          //基地弹窗
          this.loadPopup(data, obj, index);
          break;
        case "海军部队":
          data.type = "10:05010100zb";
          this.showPlot(data, obj, index);
          break;
        case "弹药库":
          data.type = "10:90010001zb";
          data.width = 5;
          data.height = 5;
          this.showPlot(data, obj, index);
          break;
        case "机场":
          if (obj.indexOf("我方") != -1) {
            data.type = "10:06010103zb";
          } else {
            data.type = "10:20020152zb";
          }
          this.showPlot(data, obj, index);
          break;
        case "通信站":
          data.type = "10:02101000zb";
          this.showPlot(data, obj, index);
          break;
        case "港口":
          data.width = 5;
          data.height = 5;
          if (data.properties.rank == "1") {
            data.width = 20;
            data.height = 20;
            data.type = "10:05010100zb";
          } else if (data.properties.rank == "2") {
            data.type = "10:90010001zb";
          } else if (data.properties.rank == "3") {
            data.type = "10:90010001zb";
          } else if (data.properties.rank == "4") {
            data.type = "10:90010001zb";
          } else {
            data.type = "10:90010001zb";
          }
          this.showPlot(data, obj, index);
          break;
        case "航母":
          data.width = 25;
          data.height = 12;
          data.label_opacity = 1;
          if (
            obj.indexOf("我方") != -1 ||
            obj.indexOf("俄罗斯作战目标") != -1
          ) {
            data.type = "10:02050100zb";
          } else {
            data.type = "10:02050101zb";
          }

          if (obj == '能力范围全球M基础点位') {
            this.openAbilities(data, obj, index)
          } else {
            this.showPlot(data, obj, index);
          }

          // this.loadPopup(data, obj, index);
          break;
        case "驱逐舰":
          data.width = 30;
          data.height = 15;
          data.type = "10:02050300zb";
          this.showPlot(data, obj, index);
          break;
        case "虚线":
          option = screenLine(data);
          plot1 = new QTMap.QTMapObject(mapSDK, option);
          plot1.fixScreenSize = true
          plot1.addToMap();
          plotListObj[obj][index] = plot1;
          break;
        case "轰炸机":
          data.width = 25;
          data.height = 25;
          data.label_opacity = 1;
          data.type = "10:02060500zb";
          this.showPlot(data, obj, index);
          break;
        case "B2轰炸机":
          data.width = 30;
          data.height = 30;
          data.label_opacity = 1;
          data.type = "10:02060500zb";
          this.showPlot(data, obj, index);
          break;
        case "战略轰炸机":
          data.width = 25;
          data.height = 25;
          data.label_opacity = 1;
          data.type = "10:02060500zb";
          this.showPlot(data, obj, index);
          break;
        case "战略侦察机":
          data.width = 30;
          data.height = 30;
          data.label_opacity = 1;
          data.type = "10:02060700zb";
          this.showPlot(data, obj, index);
          break;
        case "隐形战斗机":
          data.width = 30;
          data.height = 30;
          data.label_opacity = 1;
          data.type = "10:02060300zb";
          this.showPlot(data, obj, index);
          break;
        case "两栖攻击舰":
          data.width = 30;
          data.height = 12;
          data.label_opacity = 1;
          data.type = "10:02050600zb";
          this.showPlot(data, obj, index);
          break;
        case "巡洋舰":
          data.width = 30;
          data.height = 12;
          // data.label_opacity = 1;
          data.type = "10:02050600zb";
          this.showPlot(data, obj, index);
          break;
        case "核潜艇":
          data.width = 30;
          data.height = 12;
          data.label_opacity = 1;
          data.type = "10:02050901zb";
          // data.isMirror = true;
          this.showPlot(data, obj, index);
          break;
        case "防空识别区":
          option = screenPolygon(data);
          plot1 = new QTMap.QTMapObject(mapSDK, option);
          plot1.fixScreenSize = true
          plot1.addToMap();
          plotListObj[obj][index] = plot1;
          break;
        case "防空识别区注记":
          data.width = 1;
          data.height = 1;
          data.label_opacity = 1;
          data.type = "10:90010001zb";
          data.opacity = 0;
          // data.isMirror = true;
          this.showPlot(data, obj, index);
          break;
        case "未知1":
          data.type = "10:90010001zb";
          this.showPlot(data, obj, index);
          break;
        default:
          data.type = "10:90010001zb";
          data.width = 5;
          data.height = 5;
          this.showPlot(data, obj, index);
          break;
      }
    },
    //添加综合态势图
    addZhtst () {

      let data = loadArr["热门事件位置"].features;
      plotListObj["热门事件位置"] = {};
      for (let item in data) {
        if (data[item].properties.type !== "事件") {
          plotListObj["热门事件位置"][item] = {};
          let box = document.createElement("div");
          let textEl = document.createElement("div");
          textEl.innerText = data[item].properties.name;
          textEl.style.textAlign = "center";
          textEl.style.fontSize = "16px";
          textEl.style.marginTop = "-6px";
          textEl.style.textShadow =
            "0px 2px #fff, 2px 0px #fff, -2px 0px #fff, 0px -2px #fff";
          let el = document.createElement("img");
          el.className = "marker";

          el.src = `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/baozha.svg`
          el.style.width = "50px";
          if (data[item].properties.type == "小炸点") {
            el.style.width = "24px";
          } else if (data[item].properties.type == "热点") {
            el.style.width = "30px";
            el.src = `${this.baseUrl.publicPath || ''}/qtPlugins/yxImage/redian.svg`
          }
          box.style.textAlign = "center";
          box.appendChild(el);
          box.appendChild(textEl);
          let marker = new mapboxgl.Marker(box)
            .setLngLat(data[item].geometry.coordinates)
            .addTo(map);
          plotListObj["热门事件位置"][item] = marker;
        }
        if (data[item].properties.type == "大炸点") {
          let jsjdPopupObject = new QTMap.QTPlotPopup(
            mapSDK,
            this.rdsjPopup(data[item], "热门事件位置", item)
          );
          jsjdPopupObject.addToMap(jsjdPopupObject);
          plotListObj["热门事件位置"][item + "popup"] = jsjdPopupObject;
        }
      }
      YXUtils.setCameraByName("全局视角");
      let arr = [];
      //递归获取根节点
      let getAllChild = function (datas) {
        datas.forEach((item) => {
          if (item.children) {
            getAllChild(item.children);
          } else {
            arr.push(item.id);
          }
        });
      };
      getAllChild(this.treeData);
      setTimeout(() => {
        var arrList = arr.filter(
          (r) => r != "137" && r != "138" && r != "12212" && r != "12211" && r !== '122' && r !== '140'
        )
        var arrListClone = [].concat(arrList)

        if (arr.indexOf('12211') > -1) arrList.splice(arr.indexOf('12211'), 1);
        if (arr.indexOf('122') > -1) arrList.splice(arr.indexOf('122'), 1);


        this.$refs.lableTree.setCheckedKeys(
          arrList
        );
      }, 500);
      this.timeChange();
    },
    rdsjPopup (data, obj, index) {

      let dom = document.createElement("div");
      dom.appendChild(this.$refs["here" + index][0].$el);
      let jsjdPopupObject = {
        id: data.properties.id + index + obj,
        coordinates: data.geometry.coordinates,
        type: "geographical",
        popupDom: dom,
        lineType: "broken",
        connectionDomId: data.properties.id + index + obj + "alignPopup",
        lineLength: 300,
        rotation: -30,
        parallelLineLength: 0.1,
        linearGradient: ["#8b8b8b8e", "#222222"],
        visible: false,
      };
      return jsjdPopupObject;



    },
    timeChange () {
      if (window.startAnimationGloble) return;
      window.startAnimationGloble = true;
      var startTime,
        animateTime = 1000000,
        endTime,
        that = this,
        delyTime = 6000,
        curTime = 0;
      function animateStepItem (timestamp) {
        if (!startTime) {
          //设置起始时间和预计结束时间
          startTime = timestamp;
          endTime = startTime + animateTime;
        }
        //动画的当前时间
        let nowTime = timestamp - startTime;
        var prevent = nowTime / animateTime;
        if (nowTime > curTime + delyTime) {
          curTime = nowTime + delyTime;
          if (map.getZoom() >= 4.6) {
            that.play(prevent);
          } else {
            that.play(prevent, true);
          }
        }

        if (timestamp < endTime) {
          //动画达到指定时间的结束逻辑
          requestAnimationFrame(animateStepItem);
        } else {
          //  最后一次执行
          // that.play(prevent)
          window.startAnimationGloble = false;
        }
      }
      requestAnimationFrame(animateStepItem);
    },

    play (prevent, val) {
      moveingData.features.map((item) => {
        var plot, id;
        if (!val) {
          id = item.properties.Id + "jtbs";
          plot = mapSDK.getObjFromMapById(id);
        } else {
          if (
            item.properties.type == "航母轨迹" ||
            item.properties.type == "战略侦察机轨迹" ||
            item.properties.type == "隐形战斗机轨迹" ||
            item.properties.type == "战略轰炸机轨迹"
          ) {
            id = item.properties.Id + "jtbs";
            plot = mapSDK.getObjFromMapById(id);
          }
        }
        if (plot) {
          var coor = this._calculationCoor(
            prevent,
            item.geometry.coordinates[0]
          );
          var angle = this._calculationAngle(plot._options.controlPoints, coor);
          var visible = plot.visible;
          plot.spreadUpdate({
            controlPoints: coor,
            rotation: angle + 90,
            visible: visible,
          });
        }
      });
    },
    _calculationAngle (startCoor, coor) {
      var point1 = turf.point(startCoor);
      var point2 = turf.point(coor);
      var bearing = turf.rhumbBearing(point1, point2);
      return bearing;
    },
    _calculationCoor (pre, data) {
      var lineString = turf.lineString(data);
      var allLength = turf.length(lineString, { units: "miles" });
      var nowPosition = turf.along(lineString, allLength * pre, {
        units: "miles",
      });
      return nowPosition.geometry.coordinates;
    },
    open () {
      this.addToMap();
    },
    close () {
      this.remove();
    },
  }
};
</script>

<style  scoped>
.imgBox {
  z-index: 10;
  display: flex;
  position: absolute;
  bottom: 3rem;
  width: 1200px;
  margin: 0 15px;
  /* left: 50%;
  transform: translate(-50%, 0); */
  position: absolute;
  left: 369px;
  bottom: 20px;
}

.imgTitle {
  width: 100%;
}

.boxDiv {
  width: 25%;
}

.itemDiv {
  max-width: 200px;
  margin: 8px;
  padding: 5px;
  border: 1px #dbd5d5 solid;
  border-radius: 5px;
}

:deep .el-collapse-item__header {
  font-size: 16px;
  padding-left: 10px;
  background: #ffffff;
  height: 35px;
  min-width: 130px;
  font-weight: 900;
  border: 1px solid #333;
  box-sizing: border-box;
  color: #000;
  box-shadow: 0px 0px 4px 1px #8e8e8e;
}

:deep .el-collapse-item__content {
  padding-bottom: 0;
  max-height: 200px;
  overflow-y: auto;
  color: #000;
  border: 1px solid #333;
  box-sizing: border-box;
  box-shadow: 0px 0px 4px 1px #8e8e8e;
}
</style>