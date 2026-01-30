export default {
    methods: {
        //章节重命名 event 点击事件 dom 重命名项的dom item要修改数据项
        resetName(event, dom, item, type) {
            event.preventDefault();
            let that=this;
            //获取div的文本
            let oldHtml = dom.innerText;
            //创建input输入框并赋予属性值
            // dom.innerHTML = "";
            dom.childNodes[0].data = "";
            let newInput = document.createElement("input");
            newInput.type = "text";
            newInput.value = oldHtml
            newInput.style.fontSize = "16px";
            newInput.style.padding = "3px";
            newInput.style.outline="none"
            newInput.style.boxSizing="border-box"
            newInput.style.width="100%"
            //将input置入div中
            dom.appendChild(newInput);
            newInput.focus();
            document.addEventListener("keydown",keyDownMethod);
            //input失焦事件
            newInput.onblur = function () {
                document.removeEventListener("keydown",keyDownMethod);
                if(newInput.value !== ''){
                    dom.removeChild(newInput)
                    dom.childNodes[0].data = newInput.value
                    that[type+'NameSet'](newInput.value,item)     
                }else{
                    dom.innerHTML = oldHtml
                }
            };
            function keyDownMethod(event){
                if(event.code==='Enter'){
                    newInput.blur()   
                }else if(event.code==="Escape"){
                    newInput.blur()   
                }
            }
        },

        chapterNameSet(rename, item) {
            if(!item || !item.id ||!item.props) return
            let props = item.props;
            let data={
                infoId: props.infoId,
                scenarioId:props.scenarioId,
                name:rename,
                id:props.id
            }
            this.A.H.chapterSaveOrUpdate(data).then(res=>{
                if(res.data.code===200){
                    item.name = rename
                    props.name = rename
                }
            })
        },

        animationPlotNameSet(rename, item) {
            let targetObjectId = item.props.targetObjectId;
            let id = item.props.objId;
            if(!id ||!targetObjectId) return
            let data = { id, targetName:rename }
            let treeDataMap = this.A.DATAPASSAGE("plotManage:PMT",'treeDataMap');
            if (treeDataMap[item.props.qtPlotManageTreeId]?.style) {
              let style = JSON.parse(treeDataMap[item.props.qtPlotManageTreeId].style)
              style.properties.attributes.plotName = rename
              data.style = JSON.stringify(style)
              qtPluginsManager.plots[item.props.qtPlotManageTreeId].attributes = { ...qtPluginsManager.plots[item.props.qtPlotManageTreeId].attributes, plotName: rename }
            }
            this.A.H.resetAnimationName(data).then(res=>{
                if(res.data.code===200){
                    this.A.refreshChapter()
                    let postData = {id:item.props.qtPlotManageTreeId,name:rename};
                    if(data?.style) postData.style = data.style
                    this.A.METHODPASSAGE('plotManage:PMT', 'tdUpdate', [postData]) 
                }
            })
        },
    }
}