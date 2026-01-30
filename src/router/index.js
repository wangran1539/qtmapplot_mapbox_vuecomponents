import Vue from 'vue'
import VueRouter from 'vue-router'
import Home from '../views/Home.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/About.vue')
  },
  {
    path: '/tspage',
    name: 'tspage',
    component: () => import(/* webpackChunkName: "about" */ '../views/tspage.vue')
  },
  {
    path: '/svg',
    name: 'svg',
    component: () => import(/* webpackChunkName: "about" */ '../views/svg.vue')
  },
  {
    path: '/qt',
    name: 'qt',
    component: () => import(/* webpackChunkName: "about" */ '../views/qt.vue')
  },
  {
    path: '/lh',
    name: 'lh',
    component: () => import(/* webpackChunkName: "about" */ '../views/lh.vue')
  },
  {
    path: '/bym',
    name: 'bym',
    component: () => import(/* webpackChunkName: "about" */ '../views/bym.vue')
  },
  {
    path: '/qtabout',
    name: 'qtabout',
    component: () => import(/* webpackChunkName: "about" */ '../views/qtabout.vue')
  },
  {
    path: '/audio',
    name: 'audio',
    component: () => import('../views/audio.vue')
  },
  {
    path: '/qtsb',
    name: 'qtsb',
    component: () => import(/* webpackChunkName: "about" */ '../views/qtsb.vue')
  },
  {
    path: '/richText',
    name: 'richText',
    component: () => import('../views/richText.vue')
  },
  {
    path: '/zzsj',
    name: 'zzsj',
    component: () => import(/* webpackChunkName: "about" */ '../views/zzsj.vue')
  },
  {
    path: '/txcj',
    name: 'txcj',
    component: () => import(/* webpackChunkName: "about" */ '../views/txcj.vue')
  },
  {
    path: '/gj',
    name: 'gj',
    component: () => import(/* webpackChunkName: "about" */ '../views/qtSeniorPlotView.vue')
  },
]

const router = new VueRouter({
  routes
})

export default router
