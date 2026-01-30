import * as colors from './colors'
import * as flowCurveLine from './flowCurveLine'
// import '../../../../../../public/mapSDK/c3dtile/qtmap.c3d.pr'
// import store from '@/store';
//点
class GeoPoint {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoPoint");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        return this.dataSource.entities.add({
            id: o.id || uuid(),
            position: Cesium.Cartesian3.fromDegrees(...o.position),
            point: {
                show: o.show ?? true,
                pixelSize: o.size || 1,
                color: Cesium.Color.fromCssColorString(o.color || "#000"),
                outlineColor: Cesium.Color.fromCssColorString(o.outlineColor || "#000"),
                outlineWidth: o.outlineWidth || 0,
            },
            description: o.description
        })
    }
    remove(id) {
        const entity = this.dataSource.entities.getById(id)
        this.dataSource.entities.remove(entity)
    }
}
//模型
class GeoModel {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoModel");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        if (!o.model) o.model = {}
        if (!o.label) o.label = {}
        if (!o.point) o.point = {}
        this.dataSource.entities.add({
            id: o.id || uuid(),
            position: Cesium.Cartesian3.fromDegrees(...o.position),
            model: {
                show: o.model.show || true,
                uri: o.model.url || '',
                scale: o.model.scale || 1,
                minimumPixelSize: o.model.scale || 64,
                runAnimations: false,
                clampAnimations: false,
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0.0, 3244253.141545821),
            },
            label: {
                show: o.label.show || false,
                text: o.label.text || "",
                font: o.label.font || 16,
                fillColor: Cesium.Color.fromCssColorString(o.label.color || "#000"),
                pixelOffset: new Cesium.Cartesian2(...o.label.textOffset),
                // disableDepthTestDistance: Number.POSITIVE_INFINITY
            },
            point: {
                show: o.point.show || true,
                pixelSize: o.point.size || 1,
                color: Cesium.Color.fromCssColorString(o.point.color || "#000"),
                outlineColor: Cesium.Color.fromCssColorString(o.point.outlineColor || "#000"),
                outlineWidth: o.point.outlineWidth || 0,
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(3244253.141545821),
            }
        })
    }
    remove(name) {

    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
    update(id, old) {

    }
}
//实时更新模型位置
class GeoModelSmooth {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "ModelSmooth");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
        this.hermiteSpline = new HermiteSpline()
    }
    addToMap(o) {
        const hpr = new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(-90 + o.orientation[0]), Cesium.Math.toRadians(o.orientation[1] + 0), Cesium.Math.toRadians(o.orientation[2]))
        const orientation = Cesium.Transforms.headingPitchRollQuaternion(o.position, hpr);
        const entity = this.dataSource.entities.add({
            id: o.id,
            position: o.position,
            orientation: orientation,
            model: {
                show: o.model.show ?? true,
                uri: o.model.url || '',
                scale: o.model.scale || 1,
                minimumPixelSize: o.model.scale || 128,
                runAnimations: false,
                clampAnimations: false,
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0.0, 3244253.141545821),
            },
            point: {
                show: o.point.show ?? true,
                pixelSize: o.point.size || 1,
                color: Cesium.Color.fromCssColorString(o.point.color || "#000"),
                outlineColor: Cesium.Color.fromCssColorString(o.point.outlineColor || "#000"),
                outlineWidth: o.point.outlineWidth || 2,
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(3244253.141545821),
            },
            description: o.description
        })
        this.hermiteSpline.plotCallBack[o.id] = {
            cartesin3: [],
            currentHpr: [-90, 0, 0],
            speed: 1,
            startTime: QTC3DEngine.engine._clock.currentTime,
            position: o.position
        }
        this.hermiteSpline.setPostion(entity, o.id)

        return entity
    }
    update(id, old_p, new_p, hpr) {
        if (old_p.toString() != new_p.toString()) {
            this.hermiteSpline.plotCallBack[id].currentHpr = hpr
            this.hermiteSpline.plotCallBack[id].cartesin3.push(...this.hermiteSpline.getSmooth([old_p, new_p], 100))
            this.hermiteSpline.plotCallBack[id].speed += 1
        }
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
    remove(id) {
        this.dataSource.entities.removeById(id)
    }
}
/**
 * 平滑插值
 * @param {*} list - 源数据
 * @param {*} count - 插值分段数
 * @returns 
 */
class HermiteSpline {
    constructor() {
        this.plotCallBack = {}
    }
    getSmooth(list, count) {
        let controlPoints = [], times = []
        controlPoints = list.map((item, index) => {
            return new Cesium.Cartesian3(...item)
        })
        for (let k = 0; k < list.length; k++) {
            times.push(k * (1 / (list.length - 1)))
        }
        // CatmullRomSpline ,LinearSpline
        let spline = new Cesium.CatmullRomSpline({
            times: times,
            points: controlPoints,
        });
        let positions = [];
        for (let i = 0; i < list.length * count; i++) {
            let cartesian3 = spline.evaluate(i / count / list.length);
            positions.push(cartesian3);
        }
        return positions
    }
    setPostion(entity, id) {
        let that = this;
        entity.position = new Cesium.CallbackProperty((time, b) => {
            // 动画处理逻辑，根据业务需要进行拓展
            var currentTime = QTC3DEngine.engine._clock.currentTime;
            var elapsedTime = Cesium.JulianDate.secondsDifference(currentTime, this.plotCallBack[id].startTime);
            let pointA = null
            let pointB = null
            var result = null
            if (elapsedTime >= this.plotCallBack[id].speed || !this.plotCallBack[id].cartesin3.length) {
                if (!this.plotCallBack[id].cartesin3.length) {
                    result = this.plotCallBack[id].position
                } else {
                    result = this.plotCallBack[id].cartesin3[parseInt(this.plotCallBack[id].cartesin3.length - 1)]
                    pointA = this.plotCallBack[id].cartesin3[parseInt(this.plotCallBack[id].cartesin3.length - 2)]
                    pointB = this.plotCallBack[id].cartesin3[parseInt(this.plotCallBack[id].cartesin3.length - 1)]
                    this.plotCallBack[id].position = result
                }
                this.plotCallBack[id].startTime = QTC3DEngine.engine._clock.currentTime;
                this.plotCallBack[id].speed = 1
                this.plotCallBack[id].cartesin3 = []

            } else {
                var sliceIndex = parseInt(Math.ceil(elapsedTime.toFixed(2) / this.plotCallBack[id].speed * this.plotCallBack[id].cartesin3.length) - 1)
                if (sliceIndex > this.plotCallBack[id].cartesin3.length) sliceIndex = parseInt(this.plotCallBack[id].cartesin3.length - 1)
                result = this.plotCallBack[id].cartesin3[sliceIndex]
                var sliceIndexA = parseInt(Math.ceil(elapsedTime.toFixed(2) / this.plotCallBack[id].speed * this.plotCallBack[id].cartesin3.length) - 2)
                if (sliceIndexA > this.plotCallBack[id].cartesin3.length) sliceIndexA = parseInt(this.plotCallBack[id].cartesin3.length - 2)
                pointA = this.plotCallBack[id].cartesin3[sliceIndexA]
                var sliceIndexB = parseInt(Math.ceil(elapsedTime.toFixed(2) / this.plotCallBack[id].speed * this.plotCallBack[id].cartesin3.length) - 1)
                if (sliceIndexB > this.plotCallBack[id].cartesin3.length) sliceIndexB = parseInt(this.plotCallBack[id].cartesin3.length - 1)
                pointB = this.plotCallBack[id].cartesin3[sliceIndexB]
            }
            //修改模型的姿态
            if (that.plotCallBack[id].currentHpr) {
                //     let changeHpr = new Cesium.HeadingPitchRoll(
                //         Cesium.Math.toRadians(that.plotCallBack[id].currentHpr[0]),
                //         Cesium.Math.toRadians(that.plotCallBack[id].currentHpr[1]),
                //         Cesium.Math.toRadians(that.plotCallBack[id].currentHpr[2])
                //     )
                //     const orientation = Cesium.Transforms.headingPitchRollQuaternion(result, changeHpr);
                //     entity.orientation.setValue(orientation)
                // }
                const hpr = new Cesium.HeadingPitchRoll(
                    Cesium.Math.toRadians(this.plotCallBack[id].currentHpr[0]),
                    Cesium.Math.toRadians(this.plotCallBack[id].currentHpr[0]),
                    Cesium.Math.toRadians(this.plotCallBack[id].currentHpr[0] + 180)
                );

                if (pointA && pointB && this.plotCallBack[id].cartesin3.length) {
                    //建立以点A为原点，X轴为east，Y轴为north，Z轴朝上的坐标
                    const transform = Cesium.Transforms.eastNorthUpToFixedFrame(pointA);
                    //向量A,B
                    const positionvector = Cesium.Cartesian3.subtract(pointB, pointA, new Cesium.Cartesian3());
                    const vector = Cesium.Matrix4.multiplyByPointAsVector(Cesium.Matrix4.inverse(transform, new Cesium.Matrix4()), positionvector, new Cesium.Cartesian3());
                    if (vector.x == 0.0 && vector.y == 0.0 && vector.z == 0.0) return result
                    const pitchVector = Cesium.Matrix4.multiplyByPointAsVector(Cesium.Matrix4.inverse(transform, transform), positionvector, positionvector);
                    //归一化
                    const direction = Cesium.Cartesian3.normalize(vector, new Cesium.Cartesian3());
                    // console.log(direction,'direction');
                    const pitchDirection = Cesium.Cartesian3.normalize(pitchVector, pitchVector);
                    //heading、pitch
                    const yaw = Math.atan2(direction.y, direction.x) - Cesium.Math.PI_OVER_TWO;
                    const heading = Cesium.Math.TWO_PI - Cesium.Math.zeroToTwoPi(yaw);
                    const pitch = Cesium.Math.PI_OVER_TWO - Cesium.Math.acosClamped(pitchVector.z)
                    entity.orientation = Cesium.Transforms.headingPitchRollQuaternion(pointA, {
                        heading: heading + hpr.heading,
                        pitch: pitch + hpr.pitch,
                        roll: 0 + hpr.roll
                    });
                }
            }
            return result;
        }, false)
    }
    getCarToCoor(car) {
        let cartographic = Cesium.Cartographic.fromCartesian(car)
        let point = [
            Cesium.Math.toDegrees(cartographic.longitude),
            Cesium.Math.toDegrees(cartographic.latitude),
            cartographic.height
        ]
        return point
    }
}
//标牌
class GeoBillboard {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoBillboard");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        if (!o.maker) o.maker = {}
        if (!o.point) o.point = {}
        return this.dataSource.entities.add({
            id: o.id || uuid(),
            position: o.position,
            billboard: {
                show: o.maker.show || true,
                image: o.maker.url || "",
                scale: o.maker.scale || 1,
                rotation: o.maker.rotation || 0,
                width: o.maker.width || 25,
                height: o.maker.height || 25,
                pixelOffset: new Cesium.Cartesian2(...(o.maker.offset || [0, -10])),
                eyeOffset: new Cesium.Cartesian3(0, 0, -999),
                // disableDepthTestDistance: Number.POSITIVE_INFINITY
            },
            point: {
                show: o.point.show || false,
                pixelSize: o.point.pixelSize || 1,
                color: Cesium.Color.fromCssColorString(o.point.color || "#000"),
                outlineColor: Cesium.Color.fromCssColorString(o.point.outlineColor || "#000"),
                outlineWidth: o.point.outlineWidth || 1,
                disableDepthTestDistance: Number.POSITIVE_INFINITY
                // distanceDisplayCondition: new Cesium.DistanceDisplayCondition(209477.853328867),
            },
            description: o.properties
        })
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
}
//波束
class GeoBeam {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoBeam");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        var entity = this.dataSource.entities.add({
            // id: 'temp11111', //o.id || uuid(),
            id: o.id || uuid(),
            position: o.position,
            orientation: o.orientation,
            show: o.show !== undefined ? o.show : true,
            cylinder: {
                length: o.length,
                topRadius: 0,
                bottomRadius: o.bottomRadius,
                topSurface: false,    //新增参数，控制顶部是否渲染
                bottomSurface: false,    //新增参数，控制底部是否渲染
                material: o.material || Cesium.Color.fromCssColorString(o.color || "red"), //new GradientShadermaterial({ color: Cesium.Color.fromCssColorString('red') })
            }
        });
        return entity
    }
    remove(id) {
        this.dataSource.entities.removeById(id)
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
    update() {

    }
}
// 渐变色
class GradientShadermaterial {
    constructor() {
        this.definitionChanged = new Cesium.Event();
        this.myArg1Copy = null;
        Cesium.Material._materialCache.addMaterial('GradientShadermaterial', {
            fabric: {
                type: 'GradientShadermaterial',
                uniforms: {
                    // color: new Cesium.Cartesian4(_params.red, _params.green, _params.blue, _params.alpha),
                    color: new Cesium.Cartesian4(0.0784313725490196, 0.6431372549019608, 1, 0.2)
                },
                source: `
                    uniform vec4 color;
                    czm_material czm_getMaterial(czm_materialInput materialInput)
                    {
                        czm_material material = czm_getDefaultMaterial(materialInput);
                        vec2 st = materialInput.st;
                            float d ;
                            vec4 Vcolor =color ;

                            d = distance(st, vec2(0.5, 0.5));
                            if(d > 0.1) {
                              Vcolor.w*=(1.0-smoothstep(0.1,0.5,d));
                            }
                        material.emission = Vcolor.rgb;
                        material.alpha = Vcolor.w;
                        return material;
                    }
                `
            }
        })
    }
    eventhandle(arg1) {
        this.myArg1Copy = arg1;
    }
    getType() {
        return 'GradientShadermaterial'
    }
    getValue(time, result) {
        return result;
    }
}
// 渐变色
class GradientShadermaterialGreen {
    constructor() {
        this.definitionChanged = new Cesium.Event();
        this.myArg1Copy = null;
        Cesium.Material._materialCache.addMaterial('GradientShadermaterialGreen', {
            fabric: {
                type: 'GradientShadermaterialGreen',
                uniforms: {
                    color: new Cesium.Cartesian4(0, 1, 0, 0.2)
                },
                source: `
                    uniform vec4 color;
                    czm_material czm_getMaterial(czm_materialInput materialInput)
                    {
                        czm_material material = czm_getDefaultMaterial(materialInput);
                        vec2 st = materialInput.st;
                            float d ;
                            vec4 Vcolor =color ;

                            d = distance(st, vec2(0.5, 0.5));
                            if(d > 0.1) {
                              Vcolor.w*=(1.0-smoothstep(0.1,0.5,d));
                            }
                        material.emission = Vcolor.rgb;
                        material.alpha = Vcolor.w;
                        return material;
                    }
                `
            }
        })
    }
    eventhandle(arg1) {
        this.myArg1Copy = arg1;
    }
    getType() {
        return 'GradientShadermaterialGreen'
    }
    getValue(time, result) {
        return result;
    }
}
//圆圈
class GeoCircle {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoCircle");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        return this.dataSource.entities.add({
            id: o.id || uuid(),
            position: o.position,
            show: o.show !== undefined ? o.show : true,
            ellipse: {
                height: o.height,
                semiMinorAxis: o.semiMinorAxis,
                semiMajorAxis: o.semiMajorAxis,
                fill: o.fill,
                outline: o.outline,
                outlineColor: o.outlineColor,
                outlineWidth: o.outlineWidth,
                material: o.material || o.color.withAlpha(0),
            }
        });
    }
    remove(id) {
        this.dataSource.entities.removeById(id)
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
    update() {

    }
}
//波束阵位贴图
class GeoZWimg {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoZWimg");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        return this.dataSource.entities.add({
            id: o.id || uuid(),
            polygon: {
                hierarchy: o.position,
                height: -0.001,
                fill: o.fill !== undefined ? o.fill : true,
                material: o.material,
                zIndex: -1,
                // outline: true,
                // outlineWidth: 1,
                // outlineColor: o.color || Cesium.Color.fromCssColorString(o.color || "red"),
            },
        });
    }
    remove(id) {
        this.dataSource.entities.removeById(id)
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
    update() {

    }
}
//billboards图片
class BillboardsImgAdd {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "BillboardsImgAdd");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        return this.dataSource.entities.add({
            id: o.id || uuid(),
            position: o.position,
            billboard: o.billboard || {}
        });
    }
    remove(id) {
        this.dataSource.entities.removeById(id)
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
    update() {
    }
}
//通讯线
class GeoLine {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoLine");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        return this.dataSource.entities.add({
            id: o.id || uuid(),
            show: true,
            polyline: {
                positions: new Cesium.CallbackProperty((a, b) => {
                    if (!o.startPosition.getValue(QTC3DEngine.engine._clock.currentTime) || !o.endPosition.getValue(QTC3DEngine.engine._clock.currentTime))
                        return []
                    return [o.startPosition.getValue(QTC3DEngine.engine._clock.currentTime), o.endPosition.getValue(QTC3DEngine.engine._clock.currentTime)]
                }, false),
                width: o.width || 1,
                material: new PolylineAntialiasingMaterialProperty({
                    color: 'rgba(255, 0, 0, 0)',
                    speed: o.speed || 0.1
                }),
                // material: material,
                arcType: Cesium.ArcType.NONE
            },
        });
    }
    remove(id) {
        const entity = this.dataSource.entities.getById(id)
        this.dataSource.entities.remove(entity)
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
    update(id, o) {
        const e = this.dataSource.entities.getById(id)
        e.polyline.positions = new Cesium.CallbackProperty((a, b) => {
            if (!o.startPosition.getValue(QTC3DEngine.engine._clock.currentTime) || !o.endPosition.getValue(QTC3DEngine.engine._clock.currentTime))
                return []
            return [o.startPosition.getValue(QTC3DEngine.engine._clock.currentTime), o.endPosition.getValue(QTC3DEngine.engine._clock.currentTime)]
        }, false)
    }
}
//轨道
class GeoTrack {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoTrack");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        let list = []
        if (!o.model) o.model = {}
        if (!o.point) o.point = {}
        if (!o.path) o.path = {}
        if (!o.polyline) o.polyline = {}
        return this.dataSource.entities.add({
            id: o.id || uuid(),
            position: o.position,
            orientation: o.orientation,
            // availability: new Cesium.TimeIntervalCollection([
            //     new Cesium.TimeInterval({
            //         start: o.start,
            //         stop: o.stop,
            //     }),
            // ]),
            model: {
                show: o.model.show || true,
                uri: o.model.url || '',
                scale: o.model.scale || 1,
                minimumPixelSize: o.model.scale || 128,
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0.0, 2987873.7848291355),
            },
            point: {
                show: o.point.show || true,
                pixelSize: o.point.size || 1,
                // color: Cesium.Color.fromCssColorString(o.point.color || "#000"),
                color: Cesium.Color.fromCssColorString(o.point.color || "#000"),
                outlineColor: Cesium.Color.fromCssColorString(o.point.outlineColor || "#000"),
                outlineWidth: o.point.outlineWidth || 2,
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(2987873.7848291355),
            },
            // path: {
            //     show: o.path.show,
            //     width: o.path.width || 1,
            //     // material: new Cesium.PolylineGlowMaterialProperty({
            //     //     glowPower: 0.1,
            //     //     color: Cesium.Color.fromCssColorString(o.path.color || "red"),
            //     // }),
            //     material: Cesium.Color.fromCssColorString(o.path.color || "red"),
            // },
            polyline: {
                show: o.polyline.show ?? false,
                positions: o.polyline.positions,
                width: o.polyline.width || 1,
                // material: new Cesium.PolylineGlowMaterialProperty({
                //     glowPower: 0.5,
                //     taperPower: 1,
                //     color: Cesium.Color.fromCssColorString(o.polyline.color || "red"),
                // })
                material: Cesium.Color.fromCssColorString(o.polyline.color || "red"),
            }
        })
    }
    remove() {

    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
    update() {

    }
}
//CZML
class GeoCZML {
    constructor(layerName) {
        this.dataSource = new Cesium.CzmlDataSource(layerName || "GeoCZML");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(url, callback) {
        const promise = this.dataSource.load(url)
        promise.then(res => {
            res.entities.values.forEach(item => {
                item.billboard.show = false
                item.model.show = false
                item.label.show = false
                // item.path.material = new Cesium.PolylineGlowMaterialProperty({
                //     glowPower: 0.1,
                //     color: Cesium.Color.fromCssColorString("#FFC435"),
                // })
                item.path.width = 1
                // item.path.resolution = 1
                item.path.material = new Cesium.Color.fromCssColorString(colors.szColor.pathColor)
            })
        })
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            QTC3DEngine.engine.dataSources.remove(element)
        });
    }
}
//包络
// class GeoEnvelope {
//     constructor(layerName) {
//         this.dataSource = new Cesium.CustomDataSource(layerName || "GeoEnvelope");
//         QTC3DEngine.engine.dataSources.add(this.dataSource);
//         this.dataSource.show = false
//     }
//     addToMap(options) {
//         // 半径
//         this._radius = options.radius;
//         // 扫描扇形颜色
//         this._color = options.color;
//         //扇形边线
//         this._outlineColor = options.outlineColor
//         // 扫描速度
//         this._speed = options.speed;
//         this.entities = []
//         // 中心点坐标经纬度
//         this._cenLon = options.position[0],
//             this._cenLat = options.position[1],
//             this.heading = 0;
//         this.positionArr = this.calculatePane(
//             options.position[0],
//             options.position[1],
//             options.radius,
//             0
//         )
//         // 先建立椭球体
//         const ellpisoid = this.dataSource.entities.add({
//             id: options.id + "_envelope",
//             show: options.show ?? false,
//             position: new Cesium.Cartesian3.fromDegrees(this._cenLon, this._cenLat),
//             name: "立体雷达扫描",
//             ellipsoid: {
//                 radii: new Cesium.Cartesian3(this._radius, this._radius, this._radius),
//                 // innerRadii: new Cesium.Cartesian3(1, 1, 1),
//                 material: Cesium.Color.fromCssColorString(this._color),
//                 outline: true,
//                 outlineColor: Cesium.Color.fromCssColorString(this._outlineColor),
//                 outlineWidth: 1,
//                 slicePartitions: 25,
//                 stackPartitions: 25,
//                 // minimumCone: Cesium.Math.toRadians(10.0),
//                 minimumCone: Cesium.Math.toRadians(20),
//                 // minimumClock: Cesium.Math.toRadians(10),
//                 // maximumClock: Cesium.Math.toRadians(90),
//                 // maximumCone: Cesium.Math.toRadians(90),
//                 subdivisions: 50,
//                 maximumCone: Cesium.Math.PI_OVER_TWO,
//                 // 保证是半个球体
//                 // maximumCone: Cesium.Math.PI / 2
//             }
//         })
//         const radii1 = this._radius * 0.8
//         const radii2 = this._radius * 0.7
//         const radii3 = this._radius * 0.6
//         const radii4 = this._radius * 0.4
//         const radii5 = this._radius * 0.15
//         const e1 = this.dataSource.entities.add({
//             id: options.id + "_envelope1",
//             show: options.show ?? false,
//             position: new Cesium.Cartesian3.fromDegrees(this._cenLon, this._cenLat),
//             name: "立体雷达扫描",
//             ellipsoid: {
//                 radii: new Cesium.Cartesian3(this._radius, this._radius, this._radius),
//                 innerRadii: new Cesium.Cartesian3(radii1, radii1, (this._radius * 0.99)),
//                 material: Cesium.Color.fromCssColorString(this._color).withAlpha(0.1),
//                 outline: true,
//                 outlineColor: Cesium.Color.fromCssColorString(this._outlineColor).withAlpha(0.1),
//                 outlineWidth: 1,
//                 slicePartitions: 25,
//                 stackPartitions: 25,
//                 minimumCone: Cesium.Math.toRadians(20.0),
//                 maximumCone: Cesium.Math.toRadians(20),
//                 subdivisions: 50,
//             }
//         })
//         const e2 = this.dataSource.entities.add({
//             id: options.id + "_envelope2",
//             show: options.show ?? false,
//             position: new Cesium.Cartesian3.fromDegrees(this._cenLon, this._cenLat),
//             name: "立体雷达扫描",
//             ellipsoid: {
//                 radii: new Cesium.Cartesian3(radii1, radii1, (this._radius * 0.99)),
//                 innerRadii: new Cesium.Cartesian3(radii2, radii2, (this._radius * 0.99) * 0.98),
//                 material: Cesium.Color.fromCssColorString(this._color).withAlpha(0.1),
//                 outline: true,
//                 outlineColor: Cesium.Color.fromCssColorString(this._outlineColor).withAlpha(0.1),
//                 outlineWidth: 1,
//                 slicePartitions: 25,
//                 stackPartitions: 25,
//                 minimumCone: Cesium.Math.toRadians(20.0),
//                 maximumCone: Cesium.Math.toRadians(20),
//                 subdivisions: 50,
//             }
//         })
//         const e3 = this.dataSource.entities.add({
//             id: options.id + "_envelope3",
//             show: options.show ?? false,
//             position: new Cesium.Cartesian3.fromDegrees(this._cenLon, this._cenLat),
//             name: "立体雷达扫描",
//             ellipsoid: {
//                 radii: new Cesium.Cartesian3(radii2, radii2, (this._radius * 0.99) * 0.98),
//                 innerRadii: new Cesium.Cartesian3(radii3, radii3, (this._radius * 0.99) * 0.98 * 0.97),
//                 material: Cesium.Color.fromCssColorString(this._color).withAlpha(0.1),
//                 outline: true,
//                 outlineColor: Cesium.Color.fromCssColorString(this._outlineColor).withAlpha(0.1),
//                 outlineWidth: 1,
//                 slicePartitions: 25,
//                 stackPartitions: 25,
//                 minimumCone: Cesium.Math.toRadians(20.0),
//                 maximumCone: Cesium.Math.toRadians(20),
//                 subdivisions: 50,
//             }
//         })
//         const e4 = this.dataSource.entities.add({
//             id: options.id + "_envelope4",
//             show: options.show ?? false,
//             position: new Cesium.Cartesian3.fromDegrees(this._cenLon, this._cenLat),
//             name: "立体雷达扫描",
//             ellipsoid: {
//                 radii: new Cesium.Cartesian3(radii3, radii3, (this._radius * 0.99) * 0.98 * 0.97),
//                 innerRadii: new Cesium.Cartesian3(radii4, radii4, (this._radius * 0.99) * 0.98 * 0.97 * 0.8),
//                 material: Cesium.Color.fromCssColorString(this._color).withAlpha(0.1),
//                 outline: true,
//                 outlineColor: Cesium.Color.fromCssColorString(this._outlineColor).withAlpha(0.1),
//                 outlineWidth: 1,
//                 slicePartitions: 25,
//                 stackPartitions: 25,
//                 minimumCone: Cesium.Math.toRadians(20.0),
//                 maximumCone: Cesium.Math.toRadians(20),
//                 subdivisions: 50,
//             }
//         })
//         const e5 = this.dataSource.entities.add({
//             id: options.id + "_envelope5",
//             show: options.show ?? false,
//             position: new Cesium.Cartesian3.fromDegrees(this._cenLon, this._cenLat),
//             name: "立体雷达扫描",
//             ellipsoid: {
//                 radii: new Cesium.Cartesian3(radii4, radii4, (this._radius * 0.99) * 0.98 * 0.97 * 0.8),
//                 innerRadii: new Cesium.Cartesian3(radii5, radii5, (this._radius * 0.99) * 0.98 * 0.97 * 0.8 * 0.4),
//                 material: Cesium.Color.fromCssColorString(this._color).withAlpha(0.1),
//                 outline: true,
//                 outlineColor: Cesium.Color.fromCssColorString(this._outlineColor).withAlpha(0.1),
//                 outlineWidth: 1,
//                 slicePartitions: 25,
//                 stackPartitions: 25,
//                 minimumCone: Cesium.Math.toRadians(20.0),
//                 maximumCone: Cesium.Math.toRadians(20),
//                 subdivisions: 50,
//             }
//         })
//         const e6 = this.dataSource.entities.add({
//             id: options.id + "_envelope6",
//             show: options.show ?? false,
//             position: new Cesium.Cartesian3.fromDegrees(this._cenLon, this._cenLat),
//             name: "立体雷达扫描",
//             ellipsoid: {
//                 radii: new Cesium.Cartesian3(radii5, radii5, (this._radius * 0.99) * 0.98 * 0.97 * 0.8 * 0.4),
//                 innerRadii: new Cesium.Cartesian3(10, 10, 10),
//                 material: Cesium.Color.fromCssColorString(this._color).withAlpha(0.1),
//                 outline: true,
//                 outlineColor: Cesium.Color.fromCssColorString(this._outlineColor).withAlpha(0.1),
//                 outlineWidth: 1,
//                 slicePartitions: 25,
//                 stackPartitions: 25,
//                 minimumCone: Cesium.Math.toRadians(20.0),
//                 maximumCone: Cesium.Math.toRadians(20),
//                 subdivisions: 50,
//             }
//         })
//         // 创建1/4圆形立体墙
//         // const wall = this.dataSource.entities.add({
//         //     wall: {
//         //         positions: new Cesium.CallbackProperty(() => {
//         //             return Cesium.Cartesian3.fromDegreesArrayHeights(this.positionArr);
//         //         }, false),
//         //         material: Cesium.Color.fromCssColorString(this._color),
//         //     }
//         // })
//         // this.entities.push(wall, ellpisoid)
//         // this.entities.push(wall, ellpisoid, e1, e2, e3, e4, e5, e6)
//         // this.addPostRender()
//     }
//     addPostRender() {
//         QTC3DEngine.engine._clock.onTick.addEventListener(() => {
//             this.heading += 1;//可调节转动速度
//             this.positionArr = this.calculatePane(
//                 this._cenLon,
//                 this._cenLat,
//                 this._radius,
//                 this.heading
//             );
//         });
//     }
//     // 计算平面扫描范围
//     calculatePane(x1, y1, radius, heading) {
//         var m = Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Cartesian3.fromDegrees(x1, y1));
//         var rx = radius * Math.cos(heading * Math.PI / 180.0);
//         var ry = radius * Math.sin(heading * Math.PI / 180.0);
//         var translation = Cesium.Cartesian3.fromElements(rx, ry, 0);
//         var d = Cesium.Matrix4.multiplyByPoint(m, translation, new Cesium.Cartesian3());
//         var c = Cesium.Cartographic.fromCartesian(d);
//         var x2 = Cesium.Math.toDegrees(c.longitude);
//         var y2 = Cesium.Math.toDegrees(c.latitude);
//         return this.calculateSector(x1, y1, x2, y2);
//     }
//     // 计算竖直扇形
//     calculateSector(x1, y1, x2, y2) {
//         let positionArr = [];
//         positionArr.push(x1);
//         positionArr.push(y1);
//         positionArr.push(0);
//         var radius = Cesium.Cartesian3.distance(Cesium.Cartesian3.fromDegrees(x1, y1), Cesium.Cartesian3.fromDegrees(x2, y2));
//         // 扇形是1/4圆，因此角度设置为0-90
//         for (let i = 0; i <= 90; i++) {
//             let h = radius * Math.sin(i * Math.PI / 180.0);
//             let r = Math.cos(i * Math.PI / 180.0);
//             let x = (x2 - x1) * r + x1;
//             let y = (y2 - y1) * r + y1;
//             positionArr.push(x);
//             positionArr.push(y);
//             positionArr.push(h);
//         }
//         return positionArr;
//     }
//     remove() {

//     }
//     update() {

//     }
// }
class GeoEnvelope {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoEnvelope");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
        // this.dataSource.show = store.state.navStore.navData['包络'].status
    }
    addToMap(option) {
        let l = Cesium.Cartesian3.fromDegrees(...option.position);
        let sensorEntity = this.dataSource.entities.add({
            id: option.id,
            show: option.show,
            position: l,
            rectangularSensor: new Cesium.RectangularSensorGraphics({
                radius: option.radius,
                xHalfAngle: Cesium.Math.toRadians(75),
                yHalfAngle: Cesium.Math.toRadians(75),
                material: new Cesium.Color.fromCssColorString(option.color),
                lineColor: new Cesium.Color.fromCssColorString(option.outlineColor),
                showScanPlane: false,
                scanPlaneColor: new Cesium.Color(1.0, 0.0, 1.0, 1.0),
                scanPlaneMode: "vertical",
                scanPlaneRate: 3,
                showThroughEllipsoid: !1
            })
        })
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
}

//文字标牌
class GeoLabel {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoLabel");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
        this.hermiteSpline = new HermiteSpline()
        this.canvasObj = {}
    }
    addToMap(option) {
        let wid = 0
        // if (option.statusColor) {
        //     wid = 7
        // }
        const canvas = document.createElement("canvas")
        // const canvas = document.getElementById("canvas-a")
        const ctx = canvas.getContext("2d")
        ctx.font = 12 + "px Microsoft YaHei";
        const textWidth = ctx.measureText(option.text).width + wid
        const width = textWidth + 10
        canvas.width = width
        canvas.height = 20
        ctx.fillStyle = option.textFillColor || "rgba(29,80,142,0.6)"
        ctx.lineWidth = 2
        ctx.strokeStyle = option.textStrokeColor || "rgba(95,172,253,0.68)"
        ctx.shadowBlur = 2
        ctx.shadowOffsetX = 1
        ctx.shadowOffsetY = 1
        ctx.shadowColor = "rgba(0,0,0,0.4)"
        if (option.fill) {
            ctx.roundRect(2, 2, width - 4, 16, 4)
            ctx.fill()
            ctx.stroke()
        }
        ctx.font = 12 + "px Microsoft YaHei";
        ctx.textAlign = 'center';
        ctx.strokeStyle = option.textOutlineColor || "rgba(0, 0, 0, 0)";
        if (!option.fill)
            ctx.strokeText(option.text, width / 2 + wid, 14);
        ctx.fillStyle = option.textColor
        ctx.fillText(option.text, width / 2 + wid, 14);
        // let image = new Image()
        // image.src = require("../images/1.png")
        // image.onload = function () {
        //     ctx.drawImage(image, 0, 0, 12, 12)
        // }
        //状态点
        // if (option.statusColor) {
        //     if (option.statusColor == 'red' || option.statusColor == 'green') {
        //         // ctx.fillStyle = option.statusColor
        //         // ctx.beginPath()
        //         // ctx.arc(11, 12, 4, 0, 2 * Math.PI)
        //         // ctx.closePath()
        //         // ctx.fill()
        //     }
        //     else {
        //         // let image = new Image()
        //         // image.src = require("../../public/images/1.png")
        //         // let wid = image.width
        //         // let hei = image.height
        //         // let com = 1
        //         // image.onload = function () {
        //         //     ctx.drawImage(image, cwidth / 2, cheight / 2, wid * com, hei * com)
        //         // }
        //     }
        // }
        this.canvasObj[option.id] = canvas.toDataURL();
        let heightReference = option.ground ? Cesium.HeightReference.CLAMP_TO_GROUND : Cesium.HeightReference.NONE
        this.entity = null
        const entity = this.dataSource.entities.add({
            // show: option.show ?? true,
            id: option.id,
            position: option.position,
            billboard: {
                scale: 1,
                image: this.canvasObj[option.id],
                width: width,
                height: 20,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(...(option.offset || [0, -5])),
                eyeOffset: new Cesium.Cartesian3(0, 0, -999),
                heightReference: heightReference,
                show: option.show !== undefined ? option.show : true,
                // disableDepthTestDistance: Number.POSITIVE_INFINITY
            },
            description: option.description
        })
        if (option.smooth) {
            this.hermiteSpline.plotCallBack[option.id] = {
                cartesin3: [],
                speed: 1,
                startTime: QTC3DEngine.engine._clock.currentTime,
                position: option.position
            }
            this.hermiteSpline.setPostion(entity, option.id)
        }
        return entity
    }
    update(id, old_p, new_p) {
        if (old_p.toString() != new_p.toString()) {
            this.hermiteSpline.plotCallBack[id].cartesin3.push(...this.hermiteSpline.getSmooth([old_p, new_p], 100))
            this.hermiteSpline.plotCallBack[id].speed += 1
        }
    }
    remove(id) {
        const entity = this.dataSource.entities.getById(id)
        this.dataSource.entities.remove(entity)
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
}
//呼吸灯
class GeoPoint2 {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoPoint");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        let x = 1
        let flog = true
        const canvas = document.createElement("canvas")
        // const canvas = document.getElementById("cnm")
        canvas.width = 200
        canvas.height = 200
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = "white"
        ctx.beginPath()
        ctx.arc(50, 50, 10, 0, 2 * Math.PI)
        ctx.closePath()
        ctx.fill()
        this.dataSource.entities.add({
            position: o.position,
            billboard: {
                image: canvas,
                width: 100,
                height: 100,
                pixelOffset: new Cesium.Cartesian2(-35, 46),
                color: new Cesium.CallbackProperty((a, b) => {
                    if (o.color == 'red') {
                        if (flog) {
                            x = x - 0.05
                            if (x <= 0) flog = false
                        } else {
                            x = x + 0.5
                            if (x >= 1) flog = true
                        }
                        return Cesium.Color.fromCssColorString(o.color || "red").withAlpha(x)
                    }
                    else {
                        return Cesium.Color.fromCssColorString(o.color || "green")
                    }
                }, false),
            }
        })
    }
    removeAll(name) {
        const dataSources = QTC3DEngine.engine.dataSources.getByName(name)
        dataSources.forEach(element => {
            element.entities.removeAll();
        });
    }
}
//面
class GeoPolygon {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoPolygon");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        this.dataSource.entities.add({
            polygon: {
                hierarchy: Cesium.Cartesian3.fromDegreesArray(o.coor),
                height: 1,
                fill: true,
                material: o.color || Cesium.Color.fromCssColorString(o.color || "red"),
                outline: true,
                outlineWidth: 1,
                outlineColor: o.color || Cesium.Color.fromCssColorString(o.color || "red"),
            },
        })
    }
    removeAll() {
        this.dataSource.entities.removeAll();
    }
}
//线
class GeoPolyline {
    constructor(layerName) {
        this.dataSource = new Cesium.CustomDataSource(layerName || "GeoPolyline");
        QTC3DEngine.engine.dataSources.add(this.dataSource);
    }
    addToMap(o) {
        return this.dataSource.entities.add({
            id: o.id || uuid(),
            show: o.show ?? true,
            polyline: {
                positions: o.positions,
                width: o.width || 1,
                material: Cesium.Color.fromCssColorString(o.color || "red")
            },
            position: o.position || null,
            label: o.label || null
        })
    }
    removeAll() {
        this.dataSource.entities.removeAll();
    }
}
function uuid() {
    var s = [];
    var hexDigits = "0123456789abcdef";
    for (var i = 0; i < 36; i++) {
        s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
    }
    s[14] = "4"; // bits 12-15 of the time_hi_and_version field to 0010
    s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1); // bits 6-7 of the clock_seq_hi_and_reserved to 01
    s[8] = s[13] = s[18] = s[23] = "-";

    var uuid = s.join("");
    return uuid;
}
export class PolylineTrailMaterialProperty {
    constructor(options) {
        options = Cesium.defaultValue(options, Cesium.defaultValue.EMPTY_OBJECT);
        this._definitionChanged = new Cesium.Event();
        this._color = undefined;
        this._colorSubscription = undefined;
        this.color = options.color;
        this.duration = options.duration;
        this.trailImage = options.trailImage;
        this._time = performance.now();
    }
}
class PolylineAntialiasingMaterialProperty {
    constructor(o) {
        Cesium.Material._materialCache.addMaterial('CustomMatrialLineMaterial', {
            fabric: {
                type: 'CustomMatrialLineMaterial',
                uniforms: {
                    fadeDirection: { x: true, y: false },
                    fadeInColor: Cesium.Color.fromCssColorString(o.color || "red"),
                    fadeOutColor: Cesium.Color.WHITE,
                    maximumDistance: o.speed || 1,
                    repeat: true,
                    time: new Cesium.Cartesian2(0, 0)
                },
                source: `
            uniform vec4 fadeInColor;
uniform vec4 fadeOutColor;
uniform float maximumDistance;
uniform bool repeat;
uniform vec2 fadeDirection;
uniform vec2 time;

float getTime(float t, float coord)
{
    float scalar = 1.0 / maximumDistance;
    float q  = distance(t, coord) * scalar;
    if (repeat)
    {
        float r = distance(t, coord + 1.0) * scalar;
        float s = distance(t, coord - 1.0) * scalar;
        q = min(min(r, s), q);
    }
    return clamp(q, 0.0, 1.0);
}

czm_material czm_getMaterial(czm_materialInput materialInput)
{
    czm_material material = czm_getDefaultMaterial(materialInput);

    vec2 st = materialInput.st;
    float s = getTime(time.x, st.s) * fadeDirection.s;
    float t = getTime(time.y, st.t) * fadeDirection.t;

    float u = length(vec2(s, t));
    vec4 color = mix(fadeInColor, fadeOutColor, u);

    color = czm_gammaCorrect(color);
    material.emission = color.rgb;
    material.alpha = color.a;

    return material;
}


            `
            }
        })
    }
    getType() {
        return 'CustomMatrialLineMaterial'
    }
    getValue(time, result) {
        result.time.x += 0.03;
        if (result.time.x >= 1) {
            result.time.x = 0;
        }
    }
}
//地面承载网
class GroundCarryingNets {
    constructor(layerName) {
        this.visible = false;
        this.init(layerName);
    }
    init(layerName) {
        this.line = new Cesium.CustomDataSource(layerName || "GroundCarryingNets");
        QTC3DEngine.engine.dataSources.add(this.line);
        this.geoLabel = new GeoLabel("GroundCarryingNets")
        this.geoPoint = new GeoPoint("GeoPoint")
        //获取地面站信息
        this.getShinsekiStation();
        //获取运控中心信息
        this.getControlCenter();
        //绘制运控中心
        this.drawCenter();
        //绘制通讯网
        this.drawLine();
        //隐藏通讯网
        // this.visibleChange();
    }
    getShinsekiStation() {
        let station = [
            { name: "佳木斯", longitude: 130.403, latitude: 46.772 },
            { name: "库尔勒", longitude: 86.232, latitude: 41.552 },
            { name: "雄安", longitude: 116.007, latitude: 39.073 },
            { name: "铜川", longitude: 108.898, latitude: 34.932 },
            { name: "海南文昌", longitude: 110.796, latitude: 19.599 },
            // { name: "海南澄迈", longitude: 110.147, latitude: 19.938 }
        ];
        this.station = station;
    }
    getControlCenter() {
        let center = [
            { name: "雄安运控中心", longitude: 115.91959, latitude: 39.053944 },
            { name: "重庆运控中心", longitude: 106.520493, latitude: 29.584576 },
        ];
        this.center = center;
    }
    drawCenter() {
        this.center.forEach((centerItem, centerIndex) => {
            let position = Cesium.Cartesian3.fromDegrees(centerItem.longitude, centerItem.latitude);
            this.geoLabel.addToMap({
                textColor: "#fff",
                fill: true,
                text: centerItem.name,
                id: centerItem.name || uuid(),
                position: position,
                offset: [50, 10],
                show: this.visible,
            })
            this.geoPoint.addToMap({
                show: this.visible,
                id: centerItem.name || uuid(),
                position: [centerItem.longitude, centerItem.latitude],
                size: 5,
                color: "#FFB010"
            })
        })
    }
    drawLine() {

        let colorArr = [['#148f60', "#b97d30"], ['#3fbe8d', "#dbb349"]];
        this.station.forEach((item, index) => {
            this.center.forEach((centerItem, centerIndex) => {
                let startPosition = Cesium.Cartesian3.fromDegrees(centerItem.longitude, centerItem.latitude, 0);
                let endPosition = Cesium.Cartesian3.fromDegrees(item.longitude, item.latitude, 0);
                let options = {
                    id: uuid(),
                    polyline: {
                        positions: flowCurveLine.curveLine(startPosition, endPosition),
                        width: 2,
                        material: new Cesium.PolylineTrailMaterialProperty({
                            color: Cesium.Color.fromCssColorString(colorArr[0][centerIndex]),
                            duration: 3000
                        }),
                        arcType: Cesium.ArcType.NONE
                    },
                    show: this.visible
                };

                let entity = new Cesium.Entity(options);
                this.line.entities.add(entity);
                this.line.entities.add(new Cesium.Entity({
                    id: uuid(),
                    polyline: {
                        positions: flowCurveLine.curveLine(startPosition, endPosition),
                        width: 2,
                        material: Cesium.Color.fromCssColorString(colorArr[1][centerIndex]).withAlpha(0.4),
                        arcType: Cesium.ArcType.NONE
                    },
                    show: this.visible
                }));
            })
        })
    }
    visibleChange() {
        this.visible = !this.visible;
        this.line.entities.values.forEach(item => {
            item.show = this.visible;
        });
        this.geoLabel.dataSource.entities.values.forEach(item => {
            item.show = this.visible
        })
        this.geoPoint.dataSource.entities.values.forEach(item => {
            item.show = this.visible
        })
    }
    destory() {
        QTC3DEngine.engine.dataSources.remove(this.line, true);
    }
}
export { uuid, GeoLine, GeoModel, GeoCircle, GradientShadermaterial, GradientShadermaterialGreen, GeoZWimg, GeoBeam, GeoEnvelope, GeoTrack, GeoLabel, GeoBillboard, GeoPoint, GeoCZML, GeoModelSmooth, GroundCarryingNets, GeoPolygon, GeoPolyline, PolylineAntialiasingMaterialProperty, BillboardsImgAdd }
