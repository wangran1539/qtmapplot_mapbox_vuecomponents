import { uiBase } from "../../../ui/ui";


class customerEventApi extends uiBase{
    constructor({ QP, parent }) {
        super({ QP })
        this.P = parent
        this.rtti = 'customerEventApi'
    }

    // 查询自定义事件列表
    listCustomerEvent(params){
        return this.R.post(this.UC.replayUrl + `public_event_customer_s`, params)
    }

    // 新增自定义事件
    addCustomerEvent(params){
        return this.R.post(this.UC.replayUrl + `public_event_customer_i`, params)
    }

    // 修改自定义事件
    updateCustomerEvent(params){
        return this.R.post(this.UC.replayUrl + `public_event_customer_u`, params)
    }

    // 删除自定义事件
    deleteCustomerEvent(params){
        return this.R.post(this.UC.replayUrl + `public_event_customer_d`, params)
    }

    //请求方别数据
    getCountyCategory(){
        return this.R.post(this.UC.replayUrl + `event_dict.json`)
    }

    // 修改推送事件坐标
    updateEventLocation(params){
        return this.R.post(this.UC.replayUrl + `public_event_location_iu`, params)
    }

    // 查询推送事件坐标
    queryEventLocation(params){
        return this.R.post(this.UC.replayUrl + `public_event_location_q`, params)
    }

    // 查询推送事件坐标列表
    listEventLocation(params){
        return this.R.post(this.UC.replayUrl + `public_event_location_s`, params)
    }
}

export {customerEventApi}