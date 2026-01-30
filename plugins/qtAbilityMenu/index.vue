<template>
  <div class="qtAbilityMenu"
       ref="qtAbilityMenu"
       @click.stop>
    <input type="text"
           class="qtAbilityMenuInputBlur"
           ref="qtAbilityMenuInputBlur">
    <div class="qtAbilityMenuAllowContainer"
         @click="abilityTreeVisible=!abilityTreeVisible">
      <div class="qtAbilityMenuAllow"
           :style="`transform: rotate(${0}deg);`">
      </div>
    </div>
    <div class="abilityTreeContainer"
         v-if="abilityTreeVisible">
      <qtAbilityTree v-model="abilityList"
                     :treeConfig="abilityTreeConfig"
                     @inputChange="inputChange"
                     @inputBlurChange="inputBlurChange"
                     @childSelectChange="childSelectChange" />
    </div>
  </div>

</template>

<script>
import svgConfig from '@p/svgConfig'
import qtAbilityTree from './components/qtAbilityTree.vue'
export default {
  name: "qtAbilityMenu",
  props: [
    "plotId"
  ],
  components: {
    qtAbilityTree
  },
  data () {
    return {
      svgConfig,
      abilityTreeVisible: false,
      abilityList: [
        {
          "name": "侦察能力",
          "children": [
            {
              "name": "对空探测能力",
              "value": 0,
              "unit": "km",
              "QTMultiOutlineStyle": {
                "line-color": "#0099ff",
                "line-opacity": 1.0,
                "line-width": 1,
                "line-dasharray": [3, 2],
              },
              "QTTreeSectorStyle": {
                "fill-color": "#bbefef"
              },
            },
            {
              "name": "对海探测能力",
              "value": 0,
              "unit": "km",
              "QTMultiOutlineStyle": {
                "line-color": "#0000ff",
                "line-opacity": 1.0,
                "line-width": 1,
                "line-dasharray": [3, 2],
              },
              "QTTreeSectorStyle": {
                "fill-color": "#bbefef"
              },

            },
            {
              "name": "对潜探测能力",
              "value": 0,
              "unit": "km",
              "QTMultiOutlineStyle": {
                "line-color": "#009242",
                "line-opacity": 1.0,
                "line-width": 1,
                "line-dasharray": [3, 2],
              },
              "QTTreeSectorStyle": {
                "fill-color": "#bbefef"
              },

            },
          ],
        },
        {
          "name": "打击能力",
          "children": [
            {
              "name": "对空打击能力",
              "value": 0,
              "unit": "km",
              "QTMultiOutlineStyle": {
                "line-color": "#ed7d31",
                "line-opacity": 1.0,
                "line-width": 1,
              },
              "QTTreeSectorStyle": {
                "fill-color": "#bbefef",
                "min-radius": 0
              },

            },
            {
              "name": "对海打击能力",
              "value": 0,
              "unit": "km",
              "QTMultiOutlineStyle": {
                "line-color": "#f00000",
                "line-opacity": 1.0,
                "line-width": 1,
              },
              "QTTreeSectorStyle": {
                "fill-color": "#bbefef",
                "min-radius": 0
              },

            },
            {
              "name": "对潜打击能力",
              "value": 0,
              "unit": "km",
              "QTMultiOutlineStyle": {
                "line-color": "#ff00ff",
                "line-opacity": 1.0,
                "line-width": 1,
              },
              "QTTreeSectorStyle": {
                "fill-color": "#bbefef",
                "min-radius": 0
              },

            },
            {
              "name": "对地打击能力",
              "value": 0,
              "unit": "km",
              "QTMultiOutlineStyle": {
                "line-color": "#ffc000",
                "line-opacity": 1.0,
                "line-width": 1,
              },
              "QTTreeSectorStyle": {
                "fill-color": "#bbefef",
                "min-radius": 0
              },
            },
          ],
        }
      ],
      abilityTreeConfig: [{ checkbox: false, input: false }, { checkbox: true, input: true }],
    }
  },
  mounted () {
    var _this = this;
    //用于map 上input 失焦
    this.$nextTick(() => {
      this.$refs.qtAbilityMenu.onclick = function (e) {
        if (_this.$refs.qtAbilityMenuInputBlur) {
          _this.$refs.qtAbilityMenuInputBlur.focus()
        }
      }
    })
  },
  methods: {
    inputChange (val, item, index) {
    },
    inputBlurChange (val, item, index) {
      var target = QTMap.mapSDK.getObjFromMapById(this.plotId)
      var id = target.id + "_" + item.name
      var ability = QTMap.mapSDK.getObjFromMapById(id)
      if (ability) {
        for (let key in ability._styleNodeManager.rootNode.childNodeMap) {
          if (key.includes("QTTreeSectorStyle0")) {
            QTMap.mapSDK._commandManager.do(new QTCommandModifyProperties(qtmap.mapSDK).bindObject(ability._styleNodeManager.rootNode.childNodeMap[key]).modifyProperties([{ name: "minRadius", val: item.value - 50 < 0 ? 0 : item.value - 50 }]))
          }
          QTMap.mapSDK._commandManager.do(new QTCommandModifyProperties(qtmap.mapSDK).bindObject(ability._styleNodeManager.rootNode.childNodeMap[key]).modifyProperties([{ name: "maxRadius", val: item.value }]))
        }
      }
    },
    childSelectChange (index, item, flag) {
      if (!this.plotId) return
      if (flag) {
        this.createAbility(item);
      }
      else {
        this.removeAbility(item)
      }
    },
    //移除能力圈
    removeAbility (data) {
      var target = QTMap.mapSDK.getObjFromMapById(this.plotId)
      var id = target.id + "_" + data.name
      var ability = QTMap.mapSDK.getObjFromMapById(id)
      if (ability) {
        QTMap.mapSDK._commandManager.do(new QTCommandRemove(QTMap.mapSDK).bindObject(ability));
      }
      target._options.attributes.abilities.splice(target._options.attributes.abilities.indexOf(id), 1)
      var attriData = [{
        name: "attributes",
        val: target._options.attributes
      }]
      QTMap.mapSDK._commandManager.do(new QTCommandModifyProperties(qtmap.mapSDK).bindObject(target).modifyProperties(attriData))
    },
    //创建能力圈
    createAbility (data) {
      var radius = data.value
      var target = QTMap.mapSDK.getObjFromMapById(this.plotId)
      var abId = target.id + "_" + data.name
      var abObj = QTMap.mapSDK.getObjFromMapById(abId)
      if (abObj) return
      var controlPoints = target._options.controlPoints
      var destination = turf.rhumbDestination(controlPoints, radius, 1, {
        units: "kilometers"
      });

      var plotData = {
        id: abId,
        "plotType": "line2",
        "styles": [
          {
            "rtti": "QTTreeSectorStyle",
            "options": {

              "max-radius": radius, // 最大半径 .
              "min-radius": (data.QTTreeSectorStyle["min-radius"] || data.QTTreeSectorStyle["min-radius"] == 0) ? data.QTTreeSectorStyle["min-radius"] : (radius - 50 < 0 ? 0 : radius - 50), // 最小半径
              "fill-color": data.QTTreeSectorStyle["fill-color"] ? data.QTTreeSectorStyle["fill-color"] : "#e5ffff"
            },
            "children": [
              {
                "rtti": "QTMultiOutlineStyle",

                "options": {
                  "line-opacity": 0.0,
                }
              },
            ]
          },
          {
            "rtti": "QTTreeSectorStyle",
            "options": {

              "max-radius": radius, // 最大半径 .
              "fill-opacity": 0
            },
            "children": [
              {
                "rtti": "QTMultiOutlineStyle",
                "options": data.QTMultiOutlineStyle ? data.QTMultiOutlineStyle : {

                  "line-color": "red",
                  "line-opacity": 1.0,
                  "line-width": 1,
                }
              },
            ]
          },
        ],
        "attributes": {
          plotName: (target._options.attributes ? target._options.attributes.plotName : "") + data.name + "能力范围",
          plotVerCode: "10:002020201000"
        },
        "controlPoints": [

          controlPoints,
          destination.geometry.coordinates,
        ]
      }
      var plot = new QTMap.QTMapObject(QTMap.mapSDK, plotData)
      QTMap.mapSDK._commandManager.do(new QTCommandAdd(QTMap.mapSDK).bindObject(plot));
      if (!target._options.attributes.abilities) {
        target._options.attributes.abilities = []
      }
      target._options.attributes.abilities.push(abId)
      var attriData = [{
        name: "attributes",
        val: target._options.attributes
      }]
      QTMap.mapSDK._commandManager.do(new QTCommandModifyProperties(qtmap.mapSDK).bindObject(target).modifyProperties(attriData))
    },
  },

  watch: {
    plotId: {
      immediate: true,
      handler () {
        this.abilityTreeVisible=false
        var target = QTMap.mapSDK.getObjFromMapById(this.plotId);
        this.abilityList.forEach(item => {
          item.children.forEach(ite => {
            ite.value = 0;
            ite.select = false
          })
        })
        if (target._options.attributes.abilities && target._options.attributes.abilities.length > 0) {
          target._options.attributes.abilities.forEach(id => {
            var ability = QTMap.mapSDK.getObjFromMapById(id);
            if (ability) {
              this.abilityList.forEach(item => {
                item.children.forEach(ite => {
                  if (id.includes(ite.name)) {
                    ite.value = ability._options.styles[0].options['max-radius'] ? ability._options.styles[0].options['max-radius'] : 0;
                    ite.select = true
                  }
                })
              })
            }

          })


        }
      },

    }
  }


}
</script>

<style lang="scss" scoped>
.qtAbilityMenu {
  .qtAbilityMenuAllowContainer {
    border: 1px solid #000;
    width: 18px;
    display: flex;
    justify-content: center;
    height: 18px;
    align-items: center;
    cursor: pointer;
    user-select: none;
    background: #fff;
    .qtAbilityMenuAllow {
      box-sizing: unset;
      width: 0;
      height: 0;
      border-top: solid 10px #000;
      border-right: solid 5px transparent;
      border-bottom: solid 0px transparent;
      border-left: solid 5px transparent;
      transition: all 0.4s;
    }
  }
  .abilityTreeContainer {
    padding: 0 10px 10px 0px;
    border: 1px solid #000;
    background: #fff;
  }
  .qtAbilityMenuInputBlur {
    border: none;
    width: 0;
    height: 0;
    position: absolute;
  }
}
</style>