import { baseClass } from '../base'

class utilsBase extends baseClass{
    constructor({ QP }){
        super({ QP })
        this.rtti = 'utilsBase'
    }
}

class utils {
    constructor(){
        this.rtti = 'utils'
    }

    // 度转度分秒
    dToDms(param){
        const d = Math.floor(param);
        const m = Math.floor((param - d) * 60);
        const s = Math.floor((param - d - m / 60) * 3600)
        const dms = `${d}°${m}′${s}″`;
        return dms
    }

    // 度分秒转度
    dmsToD(param){
        const d = param.split("°")[0];
        const m = param.split("°")[1].split("′")[0];
        const s = param.split("′")[1].split("″")[0];
        return Number(d) + m / 60 + s / 3600
    }

    deepSetValue(obj,key,value){
        const copyKey = this.jps(key)
        if(key.length === 1){
            obj[key[0]] = value
        }else{
            const itemKey = copyKey.shift()
            this.deepSetValue(obj[itemKey],copyKey,value)
        }
    }

    // {
    //     a:{
    //         b:{
    //             c:1
    //         }
    //     }
    // }
    // ['a','b','c']
    deepKey(obj,key){
        const copyKey = this.jps(key)
        if(key.length === 1){
            return obj[key[0]]
        }else{
            const itemKey = copyKey.shift()
            return this.deepKey(obj[itemKey],copyKey)
        }
    }

    // 深拷贝
    jps(val){
        return JSON.parse(JSON.stringify(val))
    }

    getType(value) {
        if (value === undefined) {
            return "Undefined";
        }
        return String(Object.prototype.toString.call(value)).slice(8, -1);
    }

    // 递归循环树结构并对每一项进行操作
    eachTreeDataAndSet(list, callback, indexs = [], zoomInfo = { baseZoom: '', maxZoom: '', minZoom: '' }, groupObject, parentItem) {
        list.forEach((item, index) => {
            let copyZoomInfo = JSON.parse(JSON.stringify(zoomInfo))
            if (item){
                if (item.baseZoom !== '' && item.baseZoom !== undefined && item.baseZoom !== null) copyZoomInfo.baseZoom = item.baseZoom
                if (item.maxZoom !== '' && item.maxZoom !== undefined && item.maxZoom !== null) copyZoomInfo.maxZoom = item.maxZoom
                if (item.minZoom !== '' && item.minZoom !== undefined && item.minZoom !== null) copyZoomInfo.minZoom = item.minZoom
                callback(item, index, [...indexs, index], copyZoomInfo, groupObject, parentItem)
                if (item.children && item.children.length) {
                    this.eachTreeDataAndSet(item.children, callback, [...indexs, index], copyZoomInfo, item.groupObject, item)
                }
            }
        })
    }

    onceListenerEvent(type, cb) {
        window.addEventListener(type, cb, { once: true })
    }

    lastItem(list) {
        return list[list.length - 1];
    }

    uuid() {
        var d = new Date().getTime();
        var uuid = 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            var r = (d + Math.random() * 16) % 16 | 0;
            d = Math.floor(d / 16);
            return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
        });
        return uuid;
    }

    getRandomInt(min, max) {  
        min = Math.ceil(min);  
        max = Math.floor(max);  
        return Math.floor(Math.random() * (max - min + 1)) + min;  
    }

    findObjectByProperty(arr, propertyName, targetValue) {  
        for (let i = 0; i < arr.length; i++) {  
            // 检查当前对象是否满足条件  
            if (arr[i][propertyName] === targetValue) {  
                return arr[i]; // 如果找到，立即返回该对象  
            }  
            
            // 如果当前对象还有其他嵌套的对象数组或属性，递归检查它们  
            if (Array.isArray(arr[i].children) || typeof arr[i] === 'object' && arr[i] !== null) {  
                // 假设对象可能有一个名为'children'的数组属性，其中包含其他对象  
                let result = null;  
                if (Array.isArray(arr[i].children)) {  
                    result = this.findObjectByProperty(arr[i].children, propertyName, targetValue);  
                } else if (typeof arr[i] === 'object' && arr[i] !== null) {  
                // 对于其他对象属性，也递归查找  
                    for (let key in arr[i]) {  
                        if (arr[i].hasOwnProperty(key) && typeof arr[i][key] === 'object' && arr[i][key] !== null) {  
                        result = this.findObjectByProperty(arr[i][key], propertyName, targetValue);  
                        if (result) break; // 如果找到，立即返回  
                        }  
                    }  
                }  
                
                if (result) {  
                    return result; // 如果在子数组或子对象中找到，返回结果  
                }  
            }  
        }  
          
        return null; // 如果没有找到，返回null  
    } 

    // 日期格式化
    parseTime(time, pattern) {
        if (arguments.length === 0 || !time) {
            return null
        }
        const format = pattern || '{y}-{m}-{d} {h}:{i}:{s}'
        let date
        if (typeof time === 'object') {
            date = time
        } else {
            if ((typeof time === 'string') && (/^[0-9]+$/.test(time))) {
                time = parseInt(time)
            } else if (typeof time === 'string') {
                time = time.replace(new RegExp(/-/gm), '/').replace('T', ' ').replace(new RegExp(/\.[\d]{3}/gm), '');
            }
            if ((typeof time === 'number') && (time.toString().length === 10)) {
                time = time * 1000
            }
            date = new Date(time)
        }
        const formatObj = {
            y: date.getFullYear(),
            m: date.getMonth() + 1,
            d: date.getDate(),
            h: date.getHours(),
            i: date.getMinutes(),
            s: date.getSeconds(),
            a: date.getDay()
        }
        const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
            let value = formatObj[key]
            // Note: getDay() returns 0 on Sunday
            if (key === 'a') { return ['日', '一', '二', '三', '四', '五', '六'][value] }
            if (result.length > 0 && value < 10) {
                value = '0' + value
            }
            return value || 0
        })
        return time_str
    }
    //判断颜色是rgp还是hex
    colorType(color){
    const colorData = color.split(',').map(item =>parseInt(item.trim(),10))
    // 符合的话转化
    if(!/^#[0-9A-F]{6}$/i.test(color)){
        return this.rgbToHex(colorData)
    }
    return color
    }
    //hex转化成rgb颜色
    hexToRgb(hex){
        hex = hex.replace("#","")
        const bigint = parseInt(hex,16)
        const r = (bigint >> 16) & 225
        const g = (bigint >> 8) & 225
        const b = bigint  & 225
        return `rgb(${r},${g},${b},)`
    }
    // hex 转换为 rgba 颜色，带透明度参数
    hexToRgba(hex, alpha = 1.0) {
        hex = hex.replace("#", "");
        const bigint = parseInt(hex, 16);
        const r = (bigint >> 16) & 255;
        const g = (bigint >> 8) & 255;
        const b = bigint & 255;
        return `rgba(${r},${g},${b},${alpha})`;
    }
    //rgb转化成hex颜色
    rgbToHex([r, g, b]){
        const hex = "#" + ((1<<24) + (r<<16) + (g<<8) + b).toString(16).slice(1)
        return hex.toUpperCase()
    }
    
    // rgb转hsl
    rgbToHsl([r, g, b]) {
        r /= 255;
        g /= 255;
        b /= 255;
        let max = Math.max(r, g, b),
          min = Math.min(r, g, b);
        let h,
          s,
          l = (max + min) / 2;
        if (max == min) {
          h = s = 0;
        } else {
          let d = max - min;
          s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
          switch (max) {
            case r:
              h = (g - b) / d + (g < b ? 6 : 0);
              break;
            case g:
              h = (b - r) / d + 2;
              break;
            case b:
              h = (r - g) / d + 4;
              break;
  
            default:
              break;
          }
          h /= 6;
        }
        return [(h * 360).toFixed(2), s*100, l*100];
    }

    hslToRgb(hsl) {
        const hslItem = extractHslNumbers(hsl);
        if (!hsl) return;
        let { h, s, l } = hslItem
        let r, g, b;
        function hue2Rgb(p, q, t) {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
            if (t < 1 / 6) return p + (q - p) * 6 * t;
            if (t < 1 / 2) return q;
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
            return p
            
        }
        function extractHslNumbers(hslString) {
            const regex = /hsl\((\d+(\.\d+)?)deg(\s)(\d+(\.\d+)?)%(\s)(\d+(\.\d+)?)%\)/
            const match = hslString.match(regex)
            if (match) {
                return {
                    h: parseInt(match[1], 10)/360,
                    s: parseInt(match[4], 10)/100,
                    l:parseInt(match[7],10)/100
                }
            }
            return null;
        }
        let q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        let p = 2 * l - q;
        r = hue2Rgb(p, q, h + 1 / 3);
        g = hue2Rgb(p, q, h)
        b = hue2Rgb(p, q, h - 1 / 3);
        return `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`
    }

    hslToHex(hsl) {
        const hslItem = extractHslNumbers(hsl);
        if (!hsl) return;
        let { h, s, l } = hslItem
        let r, g, b;
        function hue2Rgb(p, q, t) {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
            if (t < 1 / 6) return p + (q - p) * 6 * t;
            if (t < 1 / 2) return q;
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
            return p
            
        }
        function extractHslNumbers(hslString) {
            const regex = /hsl\((\d+(\.\d+)?)deg(\s)(\d+(\.\d+)?)%(\s)(\d+(\.\d+)?)%\)/
            const match = hslString.match(regex)
            if (match) {
                return {
                    h: parseInt(match[1], 10)/360,
                    s: parseInt(match[4], 10)/100,
                    l:parseInt(match[7],10)/100
                }
            }
            return null;
        }
        let q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        let p = 2 * l - q;
        r = hue2Rgb(p, q, h + 1 / 3);
        g = hue2Rgb(p, q, h)
        b = hue2Rgb(p, q, h - 1 / 3);
        const toHex = (col) => {
            const hex = Math.round(col*255).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }
        const red = toHex(r)
        const green = toHex(g)
        const blue = toHex(b)
        return `#${red}${green}${blue}`
    }

    // 根据颜色自动生成5个衍生色
    // 入参：[h,s,l]
    getColorList([h, s, l]) {
        let sa = s - 0;
        let la = l - 0;
        let lb = 100 - l;
        // 调整饱和度和亮度，使其稍微淡一些
        sa *= 0.7; // 减少饱和度
        la *= 0.7; // 减少亮度
        lb *= 0.9; // 减少亮度（如果需要）
        let data = [
          [h, s - sa * 0.65, l + lb * 0.9],
          [h, s - sa * 0.45, l + lb * 0.6],
          [h, s - sa * 0.1, l + lb * 0.4],
          [h, s, l - la * 0.15],
          [h, s, l - la * 0.45],
        ];
        data.forEach((item, index) => {
          let hsl =  "hsl(" + item[0] + "deg " + (item[1]).toFixed(2) + "% " + (item[2]).toFixed(2) + "%)";
          data[index] = hsl;
        });
        // 返回数组 包含五个hsl格式的颜色值
        return data;
    }
    mouseDown(mouseMoveCallBack, mouseUpCallBack){
        function _mousemove(e){
            mouseMoveCallBack(e)
        }
        function _mouseup(){
            document.removeEventListener('mousemove',_mousemove)
            document.removeEventListener('mouseup',_mouseup)
            mouseUpCallBack()
        }
        document.addEventListener('mousemove',_mousemove)
        document.addEventListener('mouseup',_mouseup)
    }

    eachTreeData({ tree, key = 'children', callback,indexs = [], parent = {}, parentList = [] }){
        tree.forEach((item,index)=>{
            callback(item, [...indexs,index], parent, parentList)
            if(item[key] && item[key].length){
                this.eachTreeData({ tree:item[key], key, callback,indexs:[...indexs,index], parent:item, parentList:[...parentList,item] })
            }
        })
    }

    eachControlPoints(controlPoints,cb){
        if(Array.isArray(controlPoints[0])){
            controlPoints.forEach(v=>{
                this.eachControlPoints(v,cb)
            })
        }else{
            if(controlPoints.length)cb(controlPoints)
        }
    }

    reverseControlPoints(controlPoints){
        if(Array.isArray(controlPoints[0])){
            controlPoints.reverse()
            controlPoints.forEach(v=>{
                this.reverseControlPoints(v)
            })
        }
    }

    filterObjectNull(obj){
        let returnObj = {}
        for(let i in obj){
            if(obj[i] !== null)returnObj[i] = obj[i]
        }
        return returnObj
    }

    findTreeDataItemByIndex(list, indexList, recursionIndex, callback) {
        if (recursionIndex === (indexList.length - 1)) {
            return callback(list, indexList[recursionIndex])
        } else {
            return this.findTreeDataItemByIndex(list[indexList[recursionIndex]].children, indexList, recursionIndex + 1, callback)
        }
    }

    isJsonArrayString(str){
        try{
            const parsed = JSON.parse(str)
            return Array.isArray(parsed)
        }catch(e){
            return false
        }
    }
    importFile(callback,acceptType) {
         let fileInput = document.createElement("input");
         fileInput.type = "file";
         if(acceptType)fileInput.accept = acceptType;
         fileInput.addEventListener("change", callback);
         fileInput.click();
    }

    parsePlotHtml(plot) {
        let html = plot.html.replace(/<color>/g, "red").replace(new RegExp("{text}", 'g'), "").replace(/<text-fill>/g, "#000000").replace(/<inner-lining-color>/g, "#00000000").replace(/<outer-lining-color>/g, "#00000000")
        var reg = new RegExp("(?<=stroke-width:).*?(?=<stroke-width>)", "g")
        var swArr = html.match(reg)
        if (swArr && swArr.length) {
            for (var i = 0; i < swArr.length; i++) {
                var sw = swArr[i].replace("*", "")
                html = html.replace(sw + "*<stroke-width>", Number(sw) * 1);
            }
        }
        return { ...plot, html:html }
        
    }
    //数组去重合并简单版
    mergeArray(...arrays){
        return [...new Set([].concat(...arrays))]
    }


    

   
}

export {
    utilsBase,
    utils
}