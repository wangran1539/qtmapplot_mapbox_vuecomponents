<template>
    <div class="qtPlotAttriubteInfo">
        <qtTextInput class="qtPlotAttriubteInfoInput qtPlotAttriubteInfoName" @blur="saveTreeNodeName" @keydownEnter="saveTreeNodeName" v-model="plotName" v-show="showFlag !== 'multiple'" />
        <qtSelect class="qtPlotAttriubteInfoInput qtPlotAttriubteInfoCountry  " @selectChange="saveCountryName"  :selectList="countryList" v-model="countryName"/>
        <qtSelect class="qtPlotAttriubteInfoInput qtPlotAttriubteInfoCountry  " @selectChange="saveSelectEquipData"  :selectList="equipList" v-model="equipInfo"/>
        <!-- <div class="qtPlotAttriubteInfoInput qtPlotAttriubteInfoData">
            数据
        </div> -->
        <div class="qtPlotAttriubteEquipInfo" v-if="equipInfo">
            <div class="qtPlotAttriubteEquipInfoRow" v-for="(item,index) in equipDict[equipInfo]" :key="index">
                <div class="qtPlotAttriubteEquipInfoRowItem" v-for="(value, key) in item">
                    {{ value }}
                </div>
            </div>
        </div>
    </div>
</template>

<script>
const equipInfoHeader = ['类别','型号','描述']

export default {
    props:['PA', 'PM', 'CC', 'showFlag' ,'CM'],
    data(){
        return {
            plotName:'',
            treeNodeId:'',
            treeNodeMap:{},
            countryList:[],
            countryName:"",
            oftenUseCountryList:[],
            equipInfo:'',
            equipList:[
                { label:'无', value:'' },
                { label:'J-20', value:'J-20' },
                { label:'C919', value:'C919' },
                { label:'001型', value:'001型' },
                { label:'002型', value:'002型' },
                { label:'003型', value:'003型' },
                { label:'055型', value:'055型' },
                { label:'052D型', value:'052D型' },
                { label:'054A型', value:'054A型' },
                { label:'056A型', value:'056A型' },
                { label:'093B型', value:'093B型' },
                { label:'095型', value:'095型' },
                { label:'901型', value:'901型' },
                { label:'903A型', value:'903A型' },
                { label:'98式', value:'98式' },
                { label:'15式', value:'15式' },
                { label:'PL-10', value:'PL-10' },
                { label:'PL-12', value:'PL-12' },
            ],
            equipDict:{
                'J-20':[
                    equipInfoHeader,
                    ['飞机','J-20','隐形第五代制空战斗机']
                ],
                'C919':[
                    equipInfoHeader,
                    ['飞机','C919','喷气式中程干线客机']
                ],
                '001型':[
                    equipInfoHeader,
                    ['航母','001型','满载排水量6.75万吨，滑跃甲板，可搭载24架歼-15舰载机及直升机，具备区域防空与反舰能力。']
                ],
                '002型':[
                    equipInfoHeader,
                    ['航母','002型','满载排水量7万吨，国产首艘航母，舰载机搭载量提升至36架，配备红旗-10近防系统。']
                ],
                '003型':[
                    equipInfoHeader,
                    ['航母','003型','满载排水量8万余吨，电磁弹射系统，可搭载歼-35隐身舰载机、空警-600预警机，综合战力接近美国“福特级”。']
                ],
                '055型':[
                    equipInfoHeader,
                    ['驱逐舰','055型','满载排水量1.3万吨，112单元通用垂发系统，可发射鹰击-21高超音速导弹、长剑-10巡航导弹，双波段雷达+综合射频系统，反潜/反导能力全球领先。']
                ],
                '052D型':[
                    equipInfoHeader,
                    ['驱逐舰','052D型','满载排水量7,500吨，64单元垂发系统，配备海红旗-9B防空导弹、鹰击-18反舰导弹，区域防空主力。']
                ],
                '054A型':[
                    equipInfoHeader,
                    ['护航舰','054A型','满载排水量4,000吨，32单元垂发系统，搭载红旗-16防空导弹、鱼-8反潜导弹，反潜/护航主力。']
                ],
                '056A型':[
                    equipInfoHeader,
                    ['护航舰','056A型','满载排水量1,400吨，近海巡逻、反潜、护渔，配备鹰击-83反舰导弹及反潜鱼雷。']
                ],
                '093B型':[
                    equipInfoHeader,
                    ['核潜艇','093B型','水下排水量7,000吨，搭载鹰击-18反舰导弹、鱼-10重型鱼雷，静音水平较早期型号降低30分贝。']
                ],
                '095型':[
                    equipInfoHeader,
                    ['核潜艇','095型','水下排水量1.01万-1.07万吨，无轴泵喷推进+全电推进，噪音水平85分贝，可携带24枚鹰击-21导弹实施饱和打击。']
                ],
                '901型':[
                    equipInfoHeader,
                    ['补给舰','901型','满载排水量4.8万吨，可为航母编队提供燃油、弹药、干货补给，航速25节，伴随远洋作战。']
                ],
                '903A型':[
                    equipInfoHeader,
                    ['补给舰','903A型','满载排水量2.3万吨，四向补给系统，保障驱护舰编队远海持续作战。']
                ],
                '98式':[
                    equipInfoHeader,
                    ['坦克','98式','配备125毫米高膛压滑膛炮，其猎-歼式火控系统结合激光测距仪、热成像仪等设备，实现2000米距离内高首发命中率。防护系统包含等效700毫米装甲及JD-3红外干扰装置，动力初期搭载1200马力柴油机。']
                ],
                '15式':[
                    equipInfoHeader,
                    ['坦克','15式','全重约33-36吨，配装全新设计研制的新型105毫米线膛坦克炮及新一代炮射反坦克导弹，采用了新一代紧凑型柴油发动机和综合传动系统，使用尾舱式自动装弹机。']
                ],
                'PL-10':[
                    equipInfoHeader,
                    ['导弹','PL-10','红外成像制导，具备大离轴角发射能力，适合近距离格斗，抗干扰性强，广泛装备于歼-10、歼-16等战机。']
                ],
                'PL-12':[
                    equipInfoHeader,
                    ['导弹','PL-12','主动雷达制导，具备“发射后不管”能力，可对抗高机动目标，是中国空军中程空战的主力武器。']
                ],
            }
        }
    },
    created(){
        this.PA.on('selectPlotChange',e=>this.getPlotNameByPlot(e))
        this.PM.on('treeDataMapChange',e=>this.treeDataMapChangeHandle(e))
        this.CM.on("userNationListChange", (e) => {
            //拿到常用的国家列表
            this.oftenUseCountryList = JSON.parse(JSON.stringify(e[0].children))
            e[1].children.forEach(item =>{
                this.oftenUseCountryList.push(item)
            })
            // this.getCountryList()
        });
        // 将颜色配置改成当前默认方案的国家配色，不从常用国家列表进行选择了
        this.CC.on("getNowStandpoint", (e)=>{
             if(!e.campVOS.length) return
            const newSelectList = e.campVOS.map((i) => {
                return i.positionVOS.filter(item => item && item.name).map(item => ({
                    label: item.name,
                    value: item.rpositionCountryVOS ? item.rpositionCountryVOS.map(country => country.tsDictCountry?.name).join(',') : '',
                }));
            });
            let arr = []
            newSelectList.map(arrItem =>{
                arrItem.forEach(childrenItem=>{
                    arr.push(childrenItem)
                })
            })
            this.countryList = arr.reduce((acc,item)=>{
                // 拆分value值
                const values = item.value.split(",");
                // 为每个拆分后的值创建新对象
                values.forEach(val =>{
                    if(val.trim().length !== 0){
                        acc.push({
                            label: val.trim(),
                            name: val.trim() //去掉可能存在的空格
                        })
                    }
                })
                return acc;
            }, [])
            this.countryList.unshift({label:"默认",name:"默认"})
        })
    },
    methods:{
        saveSelectEquipData(){
            this.PA.MU.changePlotAttributes(this.PA.selectPlot,{equipData:this.equipInfo})
        },
        saveCountryName(){
            this.PA.saveCountryName(this.countryName)
        },
        getCountryList(){
            this.oftenUseCountryList.forEach(item =>{
                item.label = item.name
            })
            this.countryList = this.oftenUseCountryList
        },
        saveTreeNodeName(){
            if(!this.showFlag)return
            const id = this.treeNodeId;
            let obj = { id, name: this.plotName}
            if (this.PM.PMT.treeDataMap[id].style) {
              let style = JSON.parse(this.PM.PMT.treeDataMap[id].style)
              style.properties.attributes.plotName = this.plotName
              obj.style = JSON.stringify(style)
              qtPluginsManager.plots[id].attributes = { ...qtPluginsManager.plots[id].attributes, plotName: this.plotName }
            }
            this.PM.PMT.tdUpdate([obj])
            this.PA.setPlotNodeName(this.plotName)
        },
        getPlotNameByPlot(plot){
            if(plot){
                this.treeNodeId = plot.qtPlotManageTreeId
                this.countryName = plot._options.attributes.qtCountry || ''
                this.equipInfo = plot._options.attributes.equipData || ''
            }
            this.updatePlotName(false)
        },
        treeDataMapChangeHandle(nodeMap){
            this.treeNodeMap = nodeMap
            this.updatePlotName()
        },
        updatePlotName(isSave = true){
            if(this.treeNodeId){
                const nowSelectNode = this.treeNodeMap[this.treeNodeId]
                if(nowSelectNode){
                    this.plotName = nowSelectNode.name
                    this.PA.setPlotNodeName(this.plotName,isSave)
                }
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.qtPlotAttriubteInfo{
    margin: 10px 0;
    display: flex;
    padding: 0 20px;
    position: relative;
    .qtPlotAttriubteEquipInfo{
        position: absolute;
        left:401px;
        top:0px;
        background: #f3f3f3;
        border-top:1px solid #284977;
        .qtPlotAttriubteEquipInfoRow{
            width:400px;
            display: flex;
            .qtPlotAttriubteEquipInfoRowItem{
                flex:1;
                border-right:1px solid #284977;
                border-bottom:1px solid #284977;
                display:flex;
                justify-content: center;
                align-items: center;
                &:nth-child(3){
                    width: 300px;
                    flex: none;
                    padding: 2px 4px;
                }
            }
        }
    }
    .qtPlotAttriubteInfoInput{
        height: 30px;
        margin: 0 3px;
    }
    .qtPlotAttriubteInfoName{
        flex: 1;
    }
    .qtPlotAttriubteInfoCountry{
        width: 80px;
    }
    .qtPlotAttriubteInfoData{
        width: 70px;
        display: flex;
        justify-content: center;
        align-items: center;
        background: #ffffff;
        border: 1px solid #858181;
        border-radius: 6px;
        box-sizing: border-box;
        cursor: pointer;
        user-select: none;
    }


}
</style>