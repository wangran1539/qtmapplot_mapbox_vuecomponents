import { uiBase } from '@p/js/class/ui/ui.js'

class eventPlayManager extends uiBase{
    constructor({ QP, parent }) {
        super({ QP })
        this.rtti = 'eventPlayManager'
        this.P = parent
        this.eventList = []
        this.playEvents = []
    }

    init(list) {
        this.playEvents = []
        this.removeAll()
        this.eventList = list ? list : []
    }

    show(data) {
        this.METHODPASSAGE("eventTopic", "loadSnapShoot", data)
    }

    remove(id) {
        const item = this.eventList.find(e => e.id === id)
        item && this.METHODPASSAGE("eventTopic", "clearFlashMapData", item.info)
    }

    removeAll() {
        this.METHODPASSAGE("eventTopic", "removePopup")
    }

    setTime(e) {
        // 清除时间范围外的标牌
        for (let i = this.playEvents.length - 1; i >= 0; i--) {
            const item = this.playEvents[i];
            if (e < item.startTime || e > item.endTime) {
                this.remove(item.id)
                this.playEvents.splice(i, 1)
            }
        }
        // 加载显示新的标牌
        for (let i = 0; i < this.eventList.length; i++) {
            const item = this.eventList[i];
            if (this.playEvents.find(e => e.id === item.id)) continue
            if (item.startTime < e && e < item.endTime) {
                this.show(item.info)
                this.playEvents.push(item)
            }
        }
    }

    // filterItem(item){
    //     const list = item.children
    //     // 复盘数据默认满行展示
    //     if(item.props.plotType === "review" && (!list||!list.length)){
    //         return [{ left:0, right:"100%", children:[] }] 
    //     }
    //     if(!(list && list.length))return []
    //     // 返回的数据
    //     let returnList = []
    //     // 返回数据的每一项
    //     let returnListItem = []
    //     // 是否向returnList中添加
    //     let isPush = false
    //     const itemChildren = JSON.parse(JSON.stringify(list)).sort((a,b)=>{return a.startTime-b.startTime})
    //     const filterItemChildren = itemChildren.map(v=>{
    //         return getItemType(v.props)
    //     }).filter(v=>{
    //         return ['A_in','A_out','A_in_out'].includes(v)
    //     })
    //     const firstAnimationType = filterItemChildren[0]
    //     // 如果第一个显示隐藏的类型是消失，则push
    //     if(['A_out'].includes(firstAnimationType))isPush = true

    //     itemChildren.forEach(v=>{
    //         const itemType = getItemType(v.props)
    //         // 如果是显示动画则push
    //         if(['A_in','A_in_out'].includes(itemType))isPush = true
    //         if(isPush)returnListItem.push(v)
    //         // 如果是消失则重置
    //         if(isPush && ['A_out','A_in_out'].includes(itemType)){
    //             returnList.push(returnListItem)
    //             returnListItem = []
    //             isPush = false
    //         }
    //     })
    //     if(returnListItem.length)returnList.push(returnListItem)
    //     if(returnList.length === 0)returnList = [[itemChildren[0],itemChildren[itemChildren.length-1]]]
    //     if(returnList.length){
    //         returnList = returnList.map((v,i)=>{
    //             const lastV = v[v.length-1]
    //             let left = v[0].startTime 
    //             let right = lastV.startTime + lastV.props.lapsedTime + lastV.props.delay
    //             if(i === 0){
    //                 if(!['A_in','A_in_out'].includes(getItemType(v[0].props))){
    //                     left = '0'
    //                 }
    //             }
    //             if(i === returnList.length-1){
    //                 if(!['A_out','A_in_out'].includes(getItemType(lastV.props))){
    //                     right = '100%'
    //                 }
    //             }
                
    //             return { left, right, children:v }
    //         })
    //     }
    //     return returnList
    //     function getItemType(item){
    //         return item.fadeInLastTimeChecked && item.fadeOutLastTimeChecked ? "A_in_out" : item.fadeInLastTimeChecked ? "A_in" : item.fadeOutLastTimeChecked ? "A_out" : actionGroupType[item.type]
    //     }
    // }
}

export {
    eventPlayManager
}