
import * as THREE from './three.module.js'
import { GLTFLoader } from './GLTFLoader.js'
import { OrbitControls } from './OrbitControls.js'
export default class ThreeClass {
  /**
   * 
   * @param {*} params {
   * 
   * camera
   * 
   * 
   * 
   * 
   * }
   */
  constructor(params = {
    camera: {
      fov: 75,
      aspect: window.innerWidth / window.innerHeight,
      near: 0.1,
      far: 1000,
      position: { x: 0, y: 0, z: 0 }
    },
    renderer: {
      antialias: true,
      outputEncoding: "sRGBEncoding",
      shadowMap: true,
      backgroundColor: 0x000000,
      size: {
        width: window.innerWidth,
        height: window.innerHeight
      },
      dom: document.body
    },
    orbit: true
  }) {
    this.scene = undefined;
    this.THREE = THREE;
    this._options = Object.assign({}, params)
    this.initScene()
  }
  initScene () {
    this.scene = new THREE.Scene();
    const { fov, aspect, near, far, position, rotation } = this._options.camera
    this.camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
    
    this.camera.position.set(position.x, position.y, position.z)
    if (rotation) {
      var euler = new THREE.Euler(rotation.x, rotation.y, rotation.z, 'XYZ')
      this.camera.rotation.set(euler.x, euler.y, euler.z)
    }

    // 默认加载环境光  防止场景看不清楚
    this.ambientLight = new THREE.AmbientLight(0x404040, 1)
    this.scene.add(this.camera, this.ambientLight);

    // 加载渲染器
    const { antialias, outputEncoding, shadowMap, backgroundColor, size, dom } = this._options.renderer
    this.renderer = new THREE.WebGLRenderer({ antialias });
    this.renderer.outputEncoding = THREE.sRGBEncoding // THREE[outputEncoding];
    this.renderer.shadowMap.enabled = shadowMap;
    this.renderer.setClearColor(backgroundColor, 1)
    this.renderer.setSize(size.width, size.height);
    dom.appendChild(this.renderer.domElement)
    // 加载场景交互事件
    if (this._options.orbit) {
      this.OrbitConteol = new OrbitControls(this.camera, this.renderer.domElement)
      this.OrbitConteol.zoomSpeed = 2
      // this.OrbitConteol.maxPolarAngle = Math.PI / 4
    }
    // 加载gltf加载器
    this.gltfLoader = new GLTFLoader();
    this._render()
  }
  /**
   * 批量加载gltf模型
   * @param {*} urlList 
   * @param {*} callBack 
   * @returns 
   */
  loadModels (urlList, callBack) {
    if (!Array.isArray(urlList) || urlList.length == 0) {
      throw new Error('传入的模型地址存在问题')
      return
    }
    urlList.map((v, index) => {
      this.gltfLoader.load(v, gltf => {
        if (callBack) {
          callBack(gltf)
        }
      })
    })

  }
  getSelf () {
    return this
  }
  _render () {
    var that = this
    function render () {
      that.OrbitConteol.update()
      that.renderer.render(that.scene, that.camera);
      // that.OrbitConteol.maxPolarAngle = (45 / 180) * Math.PI
    //   that.OrbitConteol.addEventListener('change', e => {
        // console.log(that.camera, '相机参数')

        //  0.27246159112295537
        // if (that.camera.rotation.y > 0.27246159112295537) {
        //   console.log('函数执行了')
        //   that.OrbitConteol.reset()
        // } else {
        //   that.OrbitConteol.saveState()
        // }
    //   })
      requestAnimationFrame(render)
    }
    requestAnimationFrame(render)
  }
}