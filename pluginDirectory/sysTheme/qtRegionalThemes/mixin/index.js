import {getRegionalThemesClassifyList,getRegionalThemesAreaList,addOrUpdateRegionalThemes} from "@p/http/qtRegionalThemes.js"
export default {
    methods: {
        getRegionalThemesAreaList(){
            getRegionalThemesAreaList(this.http,this.baseUrl).then(res=>{
              if(res.data.code===200){
                 this.regionalThemesAreaList=res.data.data.map(item=>{
                  item.label=item.name
                  item.value=item.id
                  return item
                 })
              }
            })
          },
        getRegionalThemesClassifyList(){
            getRegionalThemesClassifyList(this.http,this.baseUrl).then(res=>{
              if(res.data.code===200){
                 this.regionalThemesClassifyList=res.data.data.map(item=>{
                  item.label=item.name
                  item.value=item.id
                  return item
                 })
              } 
            })
        },
    }
}