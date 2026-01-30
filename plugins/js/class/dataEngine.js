export default class dataEngine {
    constructor({ directory, searchMethod }) {
        this.rtti = 'dataEngine'

        // 查询方法
        this.searchMethod = searchMethod
        // 目录
        this.directory = directory
        // 查询状态
        this.searchStatus = []
    }

    async get(id){
        let returnInfo = this.directory[id]
        if(!this.searchStatus.includes(id)){
            const res = this.searchMethod(id)
            this.directory[id] = {
                ...this.directory[id],
                ...res
            }
        }
        return returnInfo
    }

    clearSearchStatus(){
        this.searchStatus = []
    }
}

