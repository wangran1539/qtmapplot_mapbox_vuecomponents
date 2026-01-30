class baseClass{
    constructor({ QP }){
        this.rtti = 'baseClass'
        this.QP = QP
        
        this.emitConfig = {}
        
        this.MS = this.QP.MS
        this.C3D = this.QP.C3D
        this.CM = this.QP.CM
        this.M = this.QP.M
        this.R = this.QP.R
        this.UC = this.QP.UC
        this.E = this.QP.E

        this.U = this.QP.U
        this.MU = this.QP.MU
        this.IU = this.QP.IU
        this.DU = this.QP.DU
        this.JU = this.QP.JU
        this.CCU = this.QP.CCU

        // 是否初始化完成
        this.initOver = false
        // 未初始化完成时调用此类的函数
        this.initCbList = []
    }

    // 想在初始化完成之后执行逻辑的函数
    initCompleted () { 
        return new Promise(resolve => {
            if (this.initOver) {
                resolve()
            } else {
                this.initCbList.push(resolve)
            }
        })
    }

    // 初始化完成后调用此函数
    initComplete () { 
        this.initOver = true
        this.initCbList.forEach(cb => { cb() })
        this.initCbList = []
    }
    
    on(type, cb){
        if(this.emitConfig[type]){
            this.E.on(type,cb)
        }else{
            console.error(`${this.rtti}的emitConfig中没有类型${type},请添加`)
        }
    }
    off(type, cb){
        if(this.emitConfig[type]){
            this.E.off(type,cb)
        }else{
            console.error(`${this.rtti}的emitConfig中没有类型${type},请添加`)
        }
    }
    emit(type){
        if(this.emitConfig[type]){
            const [ key, childClass ] = this.emitConfig[type].split(':')
            if(childClass){
                this.E.emit(type,this[childClass][key])
            }else{
                this.E.emit(type,this[key])
            }
        }else{
            console.error(`${this.rtti}的emitConfig中没有类型${type},请添加`)
        }
    }
    getInstancesByClassName(className){
        const [ parentCN, childCN ] = className.split(':')
        if(!this.QP.uiInstancesMap[parentCN])console.error(`${parentCN}实例不存在plugins/js/class/ui/ui.js`)
        if(childCN){
            if(!this.QP.uiInstancesMap[parentCN][childCN])console.error(`${parentCN}实例不存在子类${childCN}plugins/js/class/ui/ui.js`)
            return this.QP.uiInstancesMap[parentCN][childCN]
        }else{
            return this.QP.uiInstancesMap[parentCN]
        }
    }
    // 在需要调用其他类中的方法时使用此方法调用
    METHODPASSAGE(className,methodName,...param){
        const instances = this.getInstancesByClassName(className)
        if(!instances[methodName])console.error(`${className}实例中方法${methodName}不存在plugins/js/class/ui/ui.js`)
        return instances[methodName](...param)
    }
    // 在需要获取其他类中的变量时使用此方法调用
    DATAPASSAGE(className,dataKey){
        const instances = this.getInstancesByClassName(className)
        return instances[dataKey]
    }
}

export {
    baseClass
}