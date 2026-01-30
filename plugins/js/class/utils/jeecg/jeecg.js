import { utilsBase } from '../utils'
import { sceneChildrenUtil } from './scene'
import { statisticalChartChildrenUtil } from './statisticalChart'
import { dataSystemUtil } from './dataSystem'
import { clusterChildrenUtil } from './cluster'
import { warDataChildrenUtil } from './warData'
import { battlefieldEnvironmentChildrenUtil } from './battlefieldEnvironment'
import { toolBarChildrenUtil } from './toolbar'


// Create Read Update Delete
class jeecgUtil extends utilsBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'jeecgUtil'
        // 场景
        this.scene = new sceneChildrenUtil({ QP, parent: this });
        // 统计图表
        this.statisticalChart = new statisticalChartChildrenUtil({ QP, parent: this });
        // 数据体系
        this.dataSystem = new dataSystemUtil({ QP, parent: this });
        // 聚合
        this.cluster = new clusterChildrenUtil({ QP, parent: this })
        // 作战数据
        this.warData = new warDataChildrenUtil({ QP, parent: this });
        // 战场环境
        this.battlefieldEnvironment = new battlefieldEnvironmentChildrenUtil({ QP, parent: this });
        // 工具栏
        this.toolbar = new toolBarChildrenUtil({ QP, parent: this });

        // 用户信息
        this.userInfo = {}
        // 系统用户信息
        this.systemUserInfo = {}

        this.initUserInfo()

        this.emitConfig = {
        }
        
    }

    async initUserInfo(){
        const userInfoRes = await this.userGetInfo()
        this.userInfo = userInfoRes.data.user

        const system_user_infoRes = await this.system_user_info_Read(this.userInfo.userId)

        if(system_user_infoRes.data.result.total){
            this.systemUserInfo = system_user_infoRes.data.result.records[0]
        }else{
            const createRes = await this.system_user_info_Create()
            const newSystem_user_infoRes = await this.system_user_info_Read(this.userInfo.userId)
            this.systemUserInfo = newSystem_user_infoRes.data.result.records[0]
        }
        this.initComplete()
    }

    userGetInfo(){
        return this.R.get(this.UC.userUrl + `user/getInfo` )
    }

    postData(data) {
        return this.R.post(this.UC.baseUrl + `businessData/dealBusinessData`,data)
    }

    system_user_info_Update (param) { 
        this.systemUserInfo = { ...this.systemUserInfo, ...param }
        let data = {
            url: `online/cgform/api/form/9271933460c447a7892d4fbb2a226886?tabletype=1`,
            requestMethod: "put",
            data:this.systemUserInfo
        }
        return this.postData(data)
    }

    system_user_info_Read(id){
        let data = {
            url: `online/cgform/api/getData/9271933460c447a7892d4fbb2a226886?hasQuery=true&user_id=${id}&column=id&order=asc`,
            requestMethod: "get",
        }
        return this.postData(data)
    }

    system_user_info_Create(param){
        const defaultParam = {
            user_id:this.userInfo.userId,
            draw_country: '',
            day_night_line_flag:0
        }
        let data = {
            url: `online/cgform/api/form/9271933460c447a7892d4fbb2a226886?tabletype=1`,
            requestMethod: "post",
            data:{ ...defaultParam, ...param }
        }
        return this.postData(data)
    }

    async getAllDataByTableId(tableId){
        let data = {
            url: `online/cgform/api/getTreeData/${tableId}?column=id&order=asc&pageSize=-521`,
            requestMethod: "get",
        }
        const res = await this.postData(data);
        return res.data.result.records || []
    }

}

export { jeecgUtil }