import { utilsBase } from '../utils'

class dataUtil extends utilsBase{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'dataUtil'
    }

    listToTree({ list, pid, pidKey='pid', idKey='id', orderKey, indexs=[] }){
        if(!list.length)return []
        let arr = []
        let exisitingIds = []
        list.forEach(item=>{
            if(item[pidKey] === pid){
                arr.push(item)
                exisitingIds.push(item.id)
            }
        })
        const newList = list.filter(v=>!exisitingIds.includes(v.id))
        arr.forEach(item=>{
            const children = this.listToTree({ list:newList, pid:item[idKey], pidKey, idKey, orderKey, indexs:[...indexs, arr.length-1] })
            item.children = children
        })
        if(orderKey){
            arr = arr.sort((a,b)=>{  return a[orderKey] - b[orderKey] })
        }
        return arr.map((v,i)=>{ return{ ...v, DUTreeIndexs:[...indexs, i] } })
    }
}

export {
    dataUtil
}