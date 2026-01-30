// 政治外交配置类
const ZZWJConfig = {
    objGFYZList: [], // 各方援助
    objNBNJList: [], // 内部凝聚
    objJSZCList: [], // 军事支持
    //#region 各方援助
    initGFYZData: function (data) {
        data.forEach(o => {
            let dom = document.createElement("div")
            dom.style.display = "flex"
            dom.style.backgroundColor = o.color
            dom.style.border = "1px solid white"
            dom.style.padding = "1px"
            let cimg = document.createElement("img")
            cimg.src = o.icon
            cimg.height = 16
            cimg.style.padding = "2px"
            dom.appendChild(cimg)
            o.data.forEach(d => {
                if (d.icon) {
                    let img = document.createElement("img")
                    img.src = d.icon
                    img.width = 16
                    img.height = 16
                    img.style.padding = "2px"
                    dom.appendChild(img)
                }
            })
            let pdom = document.createElement("div")
            pdom.appendChild(dom)
            let ptObj = new qtmap.QTMapObject(window.mapSDK, {
                "id": QTMap.QTMapUtils.createUUID(),
                "plotType": "point",
                "styles": [{
                    "rtti": "QTDomStyle",
                    "options": {
                        "element": pdom.innerHTML,
                    }
                }],
                "controlPoints": o.coordinates
            });
            ptObj.addToMap()
            this.objGFYZList.push(ptObj)
        })
    },
    clearGFYZ: function () {
        this.objGFYZList.forEach(o => {
            o.remove()
        })
    },
    //#endregion

    //#region 内部凝聚
    initNBNJData: function (data) {
        data.forEach(o => {
            let ptObj = new qtmap.QTMapObject(window.mapSDK, {
                "id": QTMap.QTMapUtils.createUUID(),
                "plotType": "point",
                "styles": [{
                    "rtti": "QTEchartsStyle",
                    "options": {
                        "style": o.style,
                        "option": o.option
                    }
                }],
                "controlPoints": o.coordinates
            })
        
            ptObj.addToMap()
            this.objNBNJList.push(ptObj)
        })
    },
    clearNBNJ: function () {
        this.objNBNJList.forEach(o => {
            o.remove()
        })
    },
    //#endregion

    //#region 军事支持
    initJSZCData: function (data) {
        data.forEach(o => {
            let ptObj = new qtmap.QTMapObject(window.mapSDK, {
                "id": QTMap.QTMapUtils.createUUID(),
                "plotType": "point",
                "styles": [{
                    "rtti": "QTEchartsStyle",
                    "options": {
                        "style": o.style,
                        "option": o.option
                    }
                },
                {
                    "rtti": "QTCanvasLineStyle",//线单元
                    "options": {
                        "line-color": "#000",//线颜色-建议16进制或者rgb格式
                        "line-width": 1,//线宽度
                        "line-rotation": 0,
                        "line-length": 0
                    }
                }],   
                "controlPoints": o.coordinates
            })
            ptObj.addToMap()
            this.objJSZCList.push(ptObj)
        })
    },
    clearJSZC: function () {
        this.objJSZCList.forEach(o => {
            o.remove()
        })
    },
    //#endregion
}

export default ZZWJConfig