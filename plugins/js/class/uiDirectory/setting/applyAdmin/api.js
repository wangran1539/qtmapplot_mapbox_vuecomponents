import { uiBase } from '@p/js/class/ui/ui.js'
import {
    schemeList,
    addScheme,
    saveOrUpdate,
    delScheme,
    getInfoById,
    appliedScheme,
    exportScheme,
    exportFile,
    saveOrUpdateBatches,
    delPosotion,
    getCountryList,
    editPosCon,
    delPosCon,
    getNewInfoById
} from "../../../../../http/qtColorOption";
class applyAdminApi extends uiBase {
    constructor({ QP, parent }) {
        super({ QP })
        this.P = parent
        this.rtti = 'applyAdminApi'
    }
    //区域管理--获取区域树
    getlistTreeArea(){
        return this.R.get(this.UC.baseUrl + 'fence/listTreeArea') 
    }
    //区域管理--新增/更新区域分类
    upsertAreaCategory(params){
        return this.R.post(this.UC.baseUrl + 'fence/upsertAreaCategory',params) 
    }
    //区域管理--删除分类
    deleteCategory(id){
        return this.R.delete(this.UC.baseUrl + `fence/areaCategory/${id}`) 
    }
    //区域管理--区域分类列表
    listAreaCategory(){
        return this.R.get(this.UC.baseUrl + `fence/listAreaCategory`) 
    }
    //区域管理--新增区域
    upsertArea(params){
        return this.R.post(this.UC.baseUrl + `fence/upsertArea`,params) 
    }
    //区域管理--删除区域
    deleteArea(id){
        return this.R.delete(this.UC.baseUrl + `fence/area/${id}`) 
    }
    //区域管理--区域列表
    listArea(){
        return this.R.get(this.UC.baseUrl + `fence/listArea`) 
    }
    //区域管理--区域信息查询
    getAreaInfo(id){
        return this.R.get(this.UC.baseUrl + `fence/getArea?id=${id}`) 
    }
    //态势输出--查询输出列表
    getExportImgInfo(){
        return this.R.get(this.UC.baseUrl + 'situationOut/list')
    }
    //态势输出,储存获取历史输出图配置
    exportImgSaveOrUpdate(params){
        return this.R.post(this.UC.baseUrl + 'situationOut/saveOrUpdate',params)
    }
    //国家地区管理--用户批量删除常用国家
    deleteuserNation(params){
        return this.R.post(this.UC.baseUrl + 'userNation/deleteBatch',params)
    }
    //国家地区管理--用户保存国家到常用国家地区
    saveUserNation(params){
        return this.R.post(this.UC.baseUrl + 'userNation/saveOrUpdateBatches',params)
    }
    //国家地区管理--获取用户自定义国家地区
    getUserNationList(){
        return this.R.get(this.UC.baseUrl + 'userNation/listForType')
    }
    //国家地区管理--获取所有国家
    getMapCountryList(){
        return this.R.get(this.UC.baseUrl + 'mapCountry/list')
    }
    //国家地区管理--获取洲分类国家
    getContinentList(){
        return this.R.get(this.UC.baseUrl + 'mapContinents/list')
    }
    //系统选项--保存用户配置信息
    SaveConfig(params) {
        return this.R.post(this.UC.baseUrl + 'confUser/saveOrUpdate',params)
    }
    //系统选项--获取当前用户配置信息
    getConfigUser() {
        return this.R.get(this.UC.baseUrl + 'confUser/getConfUser')
    }
    //地图视图-按分类查询-返回树结构
    viewListForChild() {
        return this.R.get(this.UC.baseUrl + 'view/listForChirdren')
    }
    //新建视图
    viewSaveOrUpdate(param) {
        return this.R.post(this.UC.baseUrl + 'view/saveOrUpdate', param)
    }
    //删除视图
    deleteViews(params) {
        return this.R.post(this.UC.baseUrl + 'view/deleteByIds', params)
    }
    //视图拖拽
    ViewsDragg(parmas) {
        return this.R.post(this.UC.baseUrl + "view/reOders", parmas)
    }

    //获取颜色方案列表
    getColorList() {
        return schemeList(this.R, this.UC,)
    }
    // 颜色应用方案新增/编辑接口
    addScheme(parmas) {
        return addScheme(this.R, this.UC, parmas)
    }
    //增加修改弹框中的新增立场
    saveOrUpdate(parmas) {
        return saveOrUpdate(this.R, this.UC, parmas)
    }
    //应用方案删除
    delScheme(parmas) {
        return delScheme(this.R, this.UC, parmas)
    }
    //获取当前选中的方案的立场列表
    getInfoById(parmas) {
        return getNewInfoById(this.R, this.UC, parmas)
    }
    // 应用到场景
    appliedScheme(parmas) {
        return appliedScheme(this.R, this.UC, parmas)
    }
    // 应用方案导入接口
    exportScheme(parmas) {
        return exportScheme(this.R, this.UC, parmas)
    }
    // 导出国家立场关系
    exportFile(parmas) {
        return exportFile(this.R, this.UC, parmas)
    }
    //弹框立场列表拖拽改变顺序
    saveOrUpdateBatches(parmas) {
        return saveOrUpdateBatches(this.R, this.UC, parmas)
    }
    //删除一个立场
    delPosotion(parmas) {
        return delPosotion(this.R, this.UC, parmas)
    }
    //获取国家列表
    getCountryList() {
        return getCountryList(this.R, this.UC)
    }
    //  编辑国家立场
    editPosCon(parmas) {
        return editPosCon(this.R, this.UC, parmas)
    }
    // 删除国家立场关系
    delPosCon(parmas) {
        return delPosCon(this.R, this.UC, parmas)
    }

    //地图层级分类（预设）查询全部列表
    getStyleMaplevelClassifyList() {
        return new Promise(resolve => {
            this.R.get(this.UC.baseUrl + 'styleMaplevelClassify/list').then(async (res) => {
                if (!res.data.result || !res.data.result.length) {//添加三个默认预设
                    const levelClassifyList = [{ name: '2K分辨率配置', id: this.U.uuid() }, { name: '4K分辨率配置', id: this.U.uuid() }, { name: '8K分辨率配置', id: this.U.uuid() }]
                    await this.styleMaplevelClassifySaveOrUpdateBatch(levelClassifyList,true)
                    resolve(levelClassifyList)
                } else {
                    resolve(res.data.result)
                }
            })
        })
    }

    //地图层级分类（预设）批量编辑
    styleMaplevelClassifySaveOrUpdateBatch(list, isAdd) {
        return new Promise(resolve => {
            this.R.post(this.UC.baseUrl + 'styleMaplevelClassify/saveOrUpdateBatch', list).then(async(res) => {
                if (res.data.code === 200 && isAdd) {
                    const levelList = [
                        { name: "全球视野层级", startValue: 0, endValue: 3, },
                        { name: "国家全局层级", startValue: 3, endValue: 6,},
                        { name: "重要周边层级", startValue: 6, endValue: 9,},
                        { name: "重要方向层级", startValue: 9, endValue: 12,},
                        { name: "局部方向层级", startValue: 12, endValue: 15, },
                        { name: "局部区域层级", startValue: 15, endValue: 18,},
                        { name: "目标区域层级", startValue: 18, endValue: 21,},
                        { name: "要点目标层级", startValue: 21, endValue: 24,},
                    ]
                    for (let item of list) {
                        let data = levelList.map(ite => { ite.classifyId = item.id; return ite })
                        await this.styleMaplevelSaveOrUpdateBatches(data)
                    }
                }
                resolve(res)
            })
        })
    }

    //地图层级分类（预设）删除
    styleMaplevelClassifyDelete(data) {
        return this.R.post(this.UC.baseUrl + 'styleMaplevelClassify/delete', data)
    }

    //地图层级批量编辑
    styleMaplevelSaveOrUpdateBatches(data) {
        return this.R.post(this.UC.baseUrl + 'styleMaplevel/saveOrUpdateBatches', data)
    }

    
    //地图层级查询
    getStyleMaplevelList(data) {
        return this.R.get(this.UC.baseUrl + 'styleMaplevel/list', { params: data })
    }

    //国家配色阵营模块
    //新增一个阵营
    addCamp(parmas) {
         return this.R.post(this.UC.baseUrl + 'schemeCamp/saveOrUpdate', parmas)
    }
    //删除一个阵营
    deleteCamp(parmas) {
        return this.R.post(this.UC.baseUrl + 'schemeCamp/delete', parmas)
    }
    //阵营批量编辑
    bulkEditCamp(parmas) {
        return this.R.post(this.UC.baseUrl + 'schemeCamp/saveOrUpdateBatches', parmas)
    }
    
    

}

export { applyAdminApi }