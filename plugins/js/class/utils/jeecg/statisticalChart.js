// 统计图表
import { utilsBase } from '../utils'

class statisticalChartChildrenUtil extends utilsBase{
    constructor({ QP, parent }){
        super({ QP })
        this.rtti = 'statisticalChartChildrenUtil'
        this.P=parent
    }

    chartSave(d) {
        d.create_time=Date.now()
        let data = {
            url: "online/cgform/api/form/82fe6c3d253d49bd8078b6498bc551ea?tabletype=1",
            requestMethod: "post",
            data: d
        }
        return this.P.postData(data)
    }

    chartUpdate(d) {
        let data = {
            url: "online/cgform/api/form/82fe6c3d253d49bd8078b6498bc551ea?tabletype=1",
            requestMethod: "put",
            data: d
        }
        return this.P.postData(data)
    }

    chartDelete(id) {
        let data = {
            url: `online/cgform/api/form/82fe6c3d253d49bd8078b6498bc551ea/${id}`,
            requestMethod: "delete",
        }
        return this.P.postData(data)
    }




    chartList() {
        let data = {
            url: "online/cgform/api/getData/82fe6c3d253d49bd8078b6498bc551ea?hasQuery=true&column=id&order=asc&pageSize=-521",
            requestMethod: "get",
        }
        return this.P.postData(data)
    }  
    
    themeSave(d) {
        let data = {
            url: "online/cgform/api/form/f092144aa42c481ca2cbfefab9b279a2?tabletype=1",
            requestMethod: "post",
            data: d
        }
        return this.P.postData(data)
    }

    themeUpdate(d) {
        let data = {
            url: "online/cgform/api/form/f092144aa42c481ca2cbfefab9b279a2?tabletype=1",
            requestMethod: "put",
            data: d
        }
        return this.P.postData(data)
    }

    themeDelete(id) {
        let data = {
            url: `online/cgform/api/form/f092144aa42c481ca2cbfefab9b279a2/${id}`,
            requestMethod: "delete",
        }
        return this.P.postData(data)
    }

    themeList() {
        let data = {
            url: "online/cgform/api/getData/f092144aa42c481ca2cbfefab9b279a2?hasQuery=true&column=id&order=asc&pageSize=-521",
            requestMethod: "get",
        }
        return this.P.postData(data)
    }

    dataSheetSave(d) {
        let data = {
            url: "online/cgform/api/form/c1d5cbd736d04078a1ec09d91554c7ec?tabletype=1",
            requestMethod: "post",
            data: d
        }
        return this.P.postData(data)
    }

    dataSheetList() {
        let data = {
            url: "online/cgform/api/getData/c1d5cbd736d04078a1ec09d91554c7ec?hasQuery=true&column=id&order=asc&pageSize=-521",
            requestMethod: "get",
        }
        return this.P.postData(data)
    }

    dataSheetListById(data_id) {
        let data = {
            url: `online/cgform/api/detail/c1d5cbd736d04078a1ec09d91554c7ec/${data_id}`,
            requestMethod: "get",
        }
        return this.P.postData(data)
    }

    sheetDataItemSave(d) {
        let data = {
            url: "online/cgform/api/form/b92ceba53ec44deab4e10b38b51f5feb?tabletype=1",
            requestMethod: "post",
            data: d
        }
        return this.P.postData(data)
    }

    sheetDataItemUpdate(d) {
        let data = {
            url: "online/cgform/api/form/b92ceba53ec44deab4e10b38b51f5feb?tabletype=1",
            requestMethod: "put",
            data: d
        }
        return this.P.postData(data)
    }

    sheetDataItemListById(data_id) {
        let data = {
            url: `online/cgform/api/getData/b92ceba53ec44deab4e10b38b51f5feb?hasQuery=true&data_id=${data_id}&column=id&order=asc&pageSize=-521`,
            requestMethod: "get",
        }
        return this.P.postData(data)
    }


}

export { statisticalChartChildrenUtil }