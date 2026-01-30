import * as m from "./gl-matrix-min.js";


const muE = 3.98600e5

function deg2Rad(deg) {
    return (deg * Math.PI) / 180
}

function oeToSv(OE, useDegree = true) {
    let a = OE.semiajor_axis
    let e = OE.eccentric
    let i = OE.inclination
    let Omega = OE.longitudeAccendingNode
    let w = OE.argumentOfPericenter
    let Theta = OE.meanAnomaly
    let h = 0

    let vec3 = m.vec3;
    let mat3 = m.mat3;

    try {
        if (e < 1) {
            h = Math.sqrt(a * muE * (1 - Math.pow(e, 2)))
        } else if (e > 1) {
            h = Math.sqrt(-a * muE * (Math.pow(e, 2) - 1))
        }
        if (useDegree) {
            i = deg2Rad(i)
            Omega = deg2Rad(Omega)
            w = deg2Rad(w)
            Theta = deg2Rad(Theta)
        }
        let rP = vec3.fromValues(
            Math.pow(h, 2) / (muE * (1 + e * Math.cos(Theta))) * Math.cos(Theta),
            Math.pow(h, 2) / (muE * (1 + e * Math.cos(Theta))) * Math.sin(Theta),
            0
        )
        let QXx = mat3.create()
        let QXx1 = mat3.fromValues(
            Math.cos(w), Math.sin(w), 0,
            -Math.sin(w), Math.cos(w), 0,
            0, 0, 1
        )
        let QXx2 = mat3.fromValues(
            1, 0, 0,
            0, Math.cos(i), Math.sin(i),
            0, -Math.sin(i), Math.cos(i)
        )
        let QXx3 = mat3.fromValues(
            Math.cos(Omega), Math.sin(Omega), 0,
            -Math.sin(Omega), Math.cos(Omega), 0,
            0, 0, 1
        )
        mat3.multiply(QXx, QXx2, QXx1)
        mat3.multiply(QXx, QXx3, QXx)

        let RG = vec3.create()
        // mat3.multiply(RG, mat3.transpose(QXx, QXx), rP)
        mat3.multiply(RG, QXx, rP)
        return RG
    } catch (error) {
        console.error(error)
        return vec3.create()
    }
}

export default class Orbit6 {
    constructor(engineApi) {
        this.engineApi = engineApi
    }
    /**
    * 解析6根数
    * @param {number} semiMajorAxis 轨道半长轴
    * @param {number} eccentricity 轨道离心率
    * @param {number} inclination 轨道倾角
    * @param {number} rightAscensionOfAscendingNode 右上升角
    * @param {number} argumentOfPeriapsis 近地点角距
    * @param {number} trueAnomaly 平近点角
    */
    analysis(semiMajorAxis, eccentricity, inclination, rightAscensionOfAscendingNode, argumentOfPeriapsis, trueAnomaly) {
        let position = oeToSv({
            semiajor_axis: semiMajorAxis,
            eccentric: eccentricity,
            inclination: inclination,
            longitudeAccendingNode: rightAscensionOfAscendingNode,
            argumentOfPericenter: argumentOfPeriapsis,
            meanAnomaly: trueAnomaly,
        });
        position = new this.engineApi.Cartesian3(
            position[0],
            position[1],
            position[2]
        );
        const cartographic = this.engineApi.Cartographic.fromCartesian(position)
        const lon = this.engineApi.Math.toDegrees(cartographic.longitude)
        const lat = this.engineApi.Math.toDegrees(cartographic.latitude)
        const height = cartographic.height
        return {
            lon,
            lat,
            height
        }
    }
}