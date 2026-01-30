import { uiBase } from '@p/js/class/ui/ui.js'
class monitoringSituationApi extends uiBase{
    constructor({ QP, parent }) {
        super({ QP })
        this.P = parent
        this.rtti = 'monitoringSituationApi'
    }
    // 获取卫星轨道上图的数据
    getSatellitesOrbitData(params){
        return  this.R.post('/qtmapdata/dataSatellite/generateSatellitesOrbit',params)
    }
    // 获取信关站所有的列表
    getGroundStationDataList(){
        return  this.R.get('/qtmapdata/dataObserveStation/list')
    }
    // 获取地面承载网的列表
    getGroundCarryingNetsList(){
        return  this.R.get('/qtmapdata/dataGroundNetwork/list')
    }
    // 获取星间拓扑链接顺序
    getInterstellarForSatellite(){
        return  this.R.get('/qtmapdata/dataInterstellar/getInterstellarForSatellite')
    }
    //名称查询卫星树列表
    searchTreeList(params){
        return  this.R.get('/qtmapdata/dataSatellite/list',params)
    }
}
export {monitoringSituationApi}