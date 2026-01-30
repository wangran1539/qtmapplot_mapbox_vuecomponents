import { uiBase } from '@p/js/class/ui/ui.js'
import { applyAdminApi } from './api'
class regionManage extends uiBase {
    constructor({ QP }) {
        super({ QP })
        this.rtti = 'regionManage'
        this.emitConfig = {
            reNameObjChange: 'reNameObj',
            listTreeAreaChange: "listTreeArea",
            listAreaChange:"listArea",
            clickInforChange:"scope", //区域范围点击打开关闭红色的区域范围
        }
        this.H = new applyAdminApi({ QP, parent: this })
        this.reNameObj = { id: "", name: "" }
        this.listTreeArea = []
        this.listCategory = []
        this.listArea = []
        this.refreshTree()
        this.scope = null
        this.clickInfor = {
            item:null
        }
    }
    changeData(type, val) {
        this[type] = val
        this.emit(`${type}Change`)
    }
    refreshTree() {
        this.H.getlistTreeArea().then(res => {
            this.listTreeArea = res.data.data
            this.emit("listTreeAreaChange")
        })
        this.H.listAreaCategory().then(res => {
            this.listCategory = res.data.data.map(item => {
                return { label: item.name, value: item.id }
            })
        })
        this.H.listArea().then(res => {
            this.listArea = res.data.data
            this.emit('listAreaChange')
        })
    }
    //这里拿到当前选中的区域信息  后面要在弹框中打开
    getNowNodeClick(e,item){
        this.clickInfor.item = item
    }
    //点击区域范围打开关闭当前区域
    changeShowStatus(){
        this.scope = this.clickInfor
        this.emit('clickInforChange')
    }
}
export { regionManage }