export default {
    methods: {
        dealDefaultValue(data, method = "edit") {
            // console.log(111111111111,data)
            let plotSelectItem = this.plotSelectItem || window.QTMap.mapSDK._selectSet.objectArray[0];//通过id 获取图上选择的编辑时
            let options={}
            if(plotSelectItem&&plotSelectItem._options&&plotSelectItem._options.attributes&&plotSelectItem._options.attributes.plotVerCode&&window.PlotDict&&window.mapSDK.getDataFromPlotDict(plotSelectItem._options.attributes.plotVerCode)&& window.mapSDK.getDataFromPlotDict(plotSelectItem._options.attributes.plotVerCode).animation) {
                let plotVerCode=plotSelectItem._options.attributes.plotVerCode
                let animation=window.mapSDK.getDataFromPlotDict(plotVerCode).animation
                if (typeof (animation) == "string") {
                  animation=JSON.parse(animation)
                }
                if (!animation&&(window.mapSDK.getDataFromPlotDict(plotVerCode).plotType=="point"|| window.mapSDK.getDataFromPlotDict(plotVerCode).geomType == "点")&&window.animationDefaultConfig) {//点标号太多了，直接用统一默认配置
                  animation=window.animationDefaultConfig.default
                }
                if(animation[this.defaultConfig.type]){
                  options = animation[this.defaultConfig.type][0].options
                }
            } 
            // console.log(22222222222,options)
            for (let i = 0; i < this.defaultConfig.options.length; i++) {
                let type=this.defaultConfig.options[i].type
                let key = this.defaultConfig.options[i].key
                let dataValue = data[key]
                let optionValue = options[key]
                let defaultValue = this.defaultConfig.options[i].defaultValue
                let key1 = this.defaultConfig.options[i].key1
                // console.log(33333333333,key,dataValue,optionValue,defaultValue)
                if (key1) {
                    if (data[key1] !== undefined && data[key1] !== null) {
                        this.$set(data, key1, data[key1])
                    } else if (options[key1] !== undefined && options[key1] !== null) {
                        this.$set(data, key1, options[key1])
                    } else {
                        this.$set(data, key1, this.defaultConfig.options[i].defaultValue1)
                    }
                }

                if (this.defaultConfig.options[i].list) {
                    this.defaultConfig.options[i].list.forEach(item => {
                        if (data[item.key] !== undefined && data[item.key] !== null) {
                            this.$set(data, item.key, data[item.key])
                        } else if (options[item.key] !== undefined && options[item.key] !== null) {
                            this.$set(data, item.key, options[item.key])
                        } else {
                            this.$set(data, item.key, item.defaultValue)
                        }
                    });
                }
                if (type === 'timeInput') {
                    if (dataValue) {
                        dataValue = new Date(Number(dataValue) + 57600000);
                    } else if (optionValue) {
                        dataValue = new Date(Number(optionValue) + 57600000);
                    } else if(defaultValue){
                        dataValue = new Date(Number(defaultValue)); 
                    } else {
                        dataValue = new Date(57600000); 
                    }
                }else if (type === 'checkTimeInput') {
                    if (dataValue) {
                        this.defaultConfig.options[i].checked = true;
                        dataValue = new Date(Number(dataValue) + 57600000);
                    } else if (optionValue && method!=='edit') { 
                        this.defaultConfig.options[i].checked = true;
                        dataValue = new Date(Number(optionValue) + 57600000);
                    }else{
                        this.defaultConfig.options[i].checked = false;
                        dataValue = new Date(57600000);
                    }
                } else if (type=== 'checkNumberInput' || type === "checkTextInput") {
                    if (this.defaultConfig.options[i].relationControl) {
                        this.relationControl[this.defaultConfig.options[i].relationControlKey] = dataValue ? true : optionValue && method!=='edit' ? true : false;
                    } else {
                        this.defaultConfig.options[i].checked = dataValue ? true : optionValue && method!=='edit' ? true : false;
                    }
                } else if (type === 'checkPlaceInput') {
                    if (dataValue && dataValue !== "[]") {
                        if (this.defaultConfig.options[i].relationControl) {
                            this.relationControl[this.defaultConfig.options[i].relationControlKey] = true
                        } else {
                            this.defaultConfig.options[i].checked = true;
                        }
                        dataValue = JSON.parse(dataValue);
                  }else if (optionValue && optionValue !== "[]" && method!=='edit') {
                    if (this.defaultConfig.options[i].relationControl) {
                        this.relationControl[this.defaultConfig.options[i].relationControlKey] = true
                    } else {
                        this.defaultConfig.options[i].checked = true;
                    }
                    dataValue = JSON.parse(optionValue);
                  }else {
                    if (this.defaultConfig.options[i].relationControl) {
                      this.relationControl[this.defaultConfig.options[i].relationControlKey] = false
                    } else {
                      this.defaultConfig.options[i].checked = false;
                    }
                    dataValue = [0, 0]
                  }
                } else if (type==='singleCheckbox') {//叠加淡入
                    this.defaultConfig.options[i].checked = dataValue ? true : optionValue && method!=='edit' ? true : defaultValue && method!=='edit'? true:false;
                }
                if(method==='edit'){//编辑时路径 变形 动作 范围 攻击回显，添加时使用默认值
                  if(key === 'line'){
                    let controlPoints=JSON.parse(dataValue);
                    this.linePlotObject= this.lineAddToMap(controlPoints);
                  }else if(key === 'endPos'){
                    var obj = window.mapSDK.getObjFromMapById(data.targetObjectId) 
                    let controlPoints=JSON.parse(dataValue);
                    if(obj&&dataValue){
                      var center= this.getObjCenter(obj)
                      this.linePlotObject= this.lineAddToMap([center,controlPoints]);
                    }
                  }else if (key === 'deformControls') {
                    dataValue=JSON.parse(dataValue) ? JSON.parse(dataValue) : [];
                }
                    
                }
                if (dataValue !== undefined && dataValue !== null) {
                    this.$set(data, key, dataValue)
                } else if (optionValue !== undefined && optionValue !== null) {
                    this.$set(data, key, optionValue)
                } else if (defaultValue !== undefined && defaultValue !== null) {
                    this.$set(data, key, defaultValue)
                } 
            }
          }
    }
  }