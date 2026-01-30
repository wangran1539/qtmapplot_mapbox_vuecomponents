import { uiBase } from '@p/js/class/ui/ui.js'
import { applyAdminApi } from './api'

class countryManagement extends uiBase {
    constructor({ QP }) {
        super({ QP })
        this.rtti = 'countryManagement'
        this.emitConfig = {
            countryContinentListChange: 'countryContinentList',//根据洲分类获取国家的数据改变了
            userNationListChange: 'userNationList',//用户自定义国家地区数据改变了
            selectListChange: 'selectList',//用户选中的节点数据变化了
            renameTypeChange: 'renameType',//节点重命名标识更改了
            reNameObjChange: 'reNameObj',//节点重命名数据更改了
            isDraggeChange: 'isDragge',//拖拽标识更改了
            borderListChange: 'borderList',//节点边框数据更改了
            isMouseMoveChange: 'isMouseMove',//鼠标移动标识更改了
        }
        this.countryContinentList = []
        this.userNationList = []
        this.countryList=[]
        this.selectList=[]
        this.renameType = false
        this.reNameObj = {}
        this.isDragge = false
        this.borderList = []
        this.isMouseMove = false
        this.H = new applyAdminApi({ QP, parent: this })
    }
    changeClassData(type,value){
        this[type] = value
        this.emit(`${type}Change`)
    }
    // changeCountryContinentList(value){
    //     this.countryContinentList=value
    //     this.emit('countryContinentListChange')
    // }
    // changeUserNationList(value){
    //     this.userNationList=value
    //     this.emit('userNationListChange')
    // }
    // changeSelectList(value){
    //     this.selectList=value
    //     this.emit('selectListChange')
    // }
    // changeSelectList(value){
    //     this.selectList=value
    //     this.emit('selectListChange')
    // }
    // changeSelectList(value){
    //     this.selectList=value
    //     this.emit('selectListChange')
    // }
    // changeSelectList(value){
    //     this.selectList=value
    //     this.emit('selectListChange')
    // }
    // changeSelectList(value){
    //     this.selectList=value
    //     this.emit('selectListChange')
    // }
    saveUserNation(params) {
        return this.H.saveUserNation(params)
    }
    getContinentList() {
        return this.H.getContinentList()
    }
    getMapCountryList() {
        return this.H.getMapCountryList()
    }
    //获取用户自定义国家地区列表
    getUserNationList() {
        this.H.getUserNationList().then(res => {
            let userNationList = [{
                name: '国家/地区',
                children: [],
                id: 1111,
                type: 1
            }, {
                name: "自定义",
                children: [],
                id: 2222,
                type: 2
            }]
            if(res.data.result['1']){
                userNationList[0].children.push(...res.data.result['1'])
            }
            if(res.data.result['2']){
                userNationList[1].children.push(...res.data.result['2'])
            }
            this.userNationList = userNationList
            this.emit('userNationListChange')
        })
    }
    //获取国家按洲分类列表
    async getCountryContinentList() {
        let continentList = await this.getContinentList()
        this.countryList=await this.getMapCountryList()
        continentList = continentList.data.result
        this.countryList = this.countryList.data.result
        continentList.forEach(continentItem => {
            continentItem.children = []
            this.countryList.forEach(countryItem => {
                if (countryItem.continents == continentItem.id) {
                    continentItem.children.push(countryItem)
                }
            })
        });
        this.countryContinentList = continentList
        this.emit('countryContinentListChange')
    }

}
export { countryManagement }