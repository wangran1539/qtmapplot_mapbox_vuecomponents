<template>
    <div class="containerMapWrapper" @dblclick="moveView" >
        <div class="containerMapLucencyBox" id="mini-map"></div>
    </div>
</template>

<script>
import svgConfig from "@p/svgConfig";

export default {
    props: ["http", "baseUrl", 'TB','eagleEyeMapStyle','mapStyle','E'],
    data () {
        return {
            disx:0,
            disy:0,
            userMapStyleRes: null,
            bigMapStyle:'',
            isDragging:false,
            startCoords:null,
            lngLat:null,
            center: [116,40],
            zoom:1,
            svgConfig,
            allMapStyleList:[]
        };
    },
    created(){
        this.loadUserMapStyle()
        this.E.on('minimapResize',e=>{
            if(this.miniMap){
                this.miniMap.resize()
            }
        })
        this.E.on('initMiniMap',e=>{
            // this.loadUserMapStyle()   大地图切换样式鹰眼不需要跟着切换 这里注释掉 后面有需要再放开
        })
         this.E.on('getMiniMapBounds',e=>{
            this.getMiniMapBounds(e)
        })
         this.TB.on('getUserMapSet',e=>{ 
            if(!e.defaultScope) return
            this.center = JSON.parse(e.defaultScope).center
            this.zoom = JSON.parse(e.defaultScope).zoom
        })
    },
    methods: { 
        async loadUserMapStyle(){
            this.userMapStyleRes = await this.TB.H.getMapStyleList()
            this.userMapStyleRes.data.result.forEach(element => {
                if(element.name === "暖简"){
                    this.bigMapStyle = JSON.parse(element.styles)
                    this.init()
                }
            });
        },
        init(){
            this.miniMap = new mapboxgl.Map({
                container:'mini-map',
                style:this.bigMapStyle,
                center:this.center,
                zoom:this.zoom,
            })
            this.mapAdd()
            this.miniMap.doubleClickZoom.disable()
        },
        moveView(){
            this.miniMap.resize()
            this.TB.M.jumpTo({
                center:this.lngLat,
            })
        },
        mapAdd(){
            let coordinate =  this.TB.M.getBounds()
            const initData = [
                [coordinate._sw.lng,coordinate._sw.lat],   //左下角
                [coordinate._ne.lng,coordinate._sw.lat],   //右下角
                [coordinate._ne.lng,coordinate._ne.lat],   //右上角
                [coordinate._sw.lng,coordinate._ne.lat],   //左上角
            ]
            this.miniMap.on("load",()=>{
                if(this.miniMap.getSource("rectangle")){
                    this.miniMap.removeLayer("rectangle")
                    this.miniMap.removeSource("rectangle")
                }
                this.miniMap.addSource("rectangle",{
                    type:"geojson",
                    data:{
                        "type":'Feature',
                        "geometry":{
                            "type":"Polygon",
                            "coordinates":[initData]
                        },                    
                    }
                });
                this.miniMap.addLayer({
                    id:'rectangle',
                    type:"fill",
                    source:"rectangle",
                    paint:{"fill-color":"#2ACDEA","fill-opacity":0.4,}
                })
            }) 
            this.TB.M.on('move',e=>{
                clearTimeout(this.timeout);
                this.timeout = setTimeout(() => {
                    this.getCoordinate()
                }, 100); //防抖0.1秒
            })
            this.TB.M.on('zoom',e=>{
                clearTimeout(this.timeout);
                this.timeout = setTimeout(() => {
                     this.getCoordinate()
                }, 100); //防抖0.1秒
            })
           
            // 鹰眼地图中的大地图视角的拖拽
            this.miniMap.on("mousedown",e=>{
                const clickLngLat = e.lngLat
                const coordinate =  this.TB.M.getBounds()
                //判断的点击范围是否在模态框坐标点内  
                let isLat = coordinate._sw.lat < clickLngLat.lat && clickLngLat.lat < coordinate._ne.lat
                let isLng = coordinate._sw.lng < clickLngLat.lng && clickLngLat.lng  < coordinate._ne.lng
                if(isLat && isLng){
                    this.isDragging = true
                    this.startCoords = e.lngLat
                    this.miniMap.dragPan.disable()
                }
            })

            this.miniMap.on("mousemove",e=>{
                if(this.isDragging){
                    const currentPoint = this.miniMap.project(e.lngLat)
                    const startPoint = this.miniMap.project(this.startCoords)
                    const offsetX =  currentPoint.x - startPoint.x
                    const offsetY =  currentPoint.y - startPoint.y
                    //更新数据
                    const source = this.miniMap.getSource('rectangle')
                    const data =  source._data
                    const newCoords = data.geometry.coordinates[0].map(coord =>{
                        const point = this.miniMap.project(coord)
                        const newPoint = [point.x + offsetX,point.y + offsetY]
                        const newLngLat =  this.miniMap.unproject(newPoint)
                        return [newLngLat.lng,newLngLat.lat]
                    })
                    source.setData({
                        "type":'Feature',
                        "geometry":{
                            "type":"Polygon",
                            "coordinates":[newCoords]
                        }, 
                    })
                    this.startCoords = e.lngLat
                    this.TB.M.fitBounds([newCoords[0],newCoords[2]],{
                        duration: 0,
                    })
                } 
            })
            this.miniMap.on("mouseup",e=>{
                this.isDragging = false 
                this.miniMap.dragPan.enable()
            })
            this.miniMap.on("click",e=>{
                this.lngLat = e.lngLat
            })
            // 移入鹰眼地图改变鼠标样式
            this.miniMap.on("mousemove",e=>{
                const clickLngLat = e.lngLat
                const coordinate =  this.TB.M.getBounds()
                //判断的点击范围是否在模态框坐标点内  
                let isLat = coordinate._sw.lat < clickLngLat.lat && clickLngLat.lat < coordinate._ne.lat
                let isLng = coordinate._sw.lng < clickLngLat.lng && clickLngLat.lng  < coordinate._ne.lng
                if(isLat && isLng){
                    this.miniMap.getCanvas().style.cursor = "move"
                }else{
                    this.miniMap.getCanvas().style.cursor = ""
                }
            })
        },
        
        //获取坐标并改变蓝色模态框
        getCoordinate(){
            let coordinate =  this.TB.M.getBounds()
            if(this.miniMap.getSource("rectangle")){
                this.miniMap.removeLayer("rectangle")
                this.miniMap.removeSource("rectangle")
            }
            this.miniMap.addSource("rectangle",{
                type:"geojson",
                data:{
                    "type":'Feature',
                    "geometry":{
                        "type":"Polygon",
                        "coordinates":[[
                            [coordinate._sw.lng,coordinate._sw.lat],   //左下角
                            [coordinate._ne.lng,coordinate._sw.lat],   //右下角
                            [coordinate._ne.lng,coordinate._ne.lat],   //右上角
                            [coordinate._sw.lng,coordinate._ne.lat],   //左上角
                        ]]
                    },                    
                }
            });
            this.miniMap.addLayer({
                id:'rectangle',
                type:"fill",
                source:"rectangle",
                paint:{"fill-color":"#2ACDEA","fill-opacity":0.4,}
            })
        },
        getMiniMapBounds(val){
            let defaultScope = {
                center:[],
                zoom:"",
            }
            defaultScope.center = Object.values(this.miniMap.getCenter())
            defaultScope.zoom = this.miniMap.getZoom()
            this.mapStyle.defaultScope =JSON.stringify(defaultScope)
            this.TB.mapSetChange(this.mapStyle,val)
        }
   },
};
</script>

<style lang="scss" scoped>
.containerMapWrapper{
    width: 100%;
    height: 100%;
    position: relative;
    .containerMapLucencyBox{
        width: 100%;
        height: 100%;
    }
}
</style>