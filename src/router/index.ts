import Router, { Route } from 'vue-router'
import Vue from 'vue'
import Component from 'vue-class-component'
import { vxm } from '@/store'

Vue.use(Router)

Component.registerHooks(['beforeRouteUpdate'])

const router = new Router({
  mode: 'history',
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/default.vue'),
      children: [
        { path: '', redirect: '/home' },
        { path: 'home', component: () => import('@/pages/Home.vue') },
        { path: 'overview', component: () => import('@/pages/Overview.vue') },
        { path: 'aboutus', component: () => import('@/pages/AboutUs.vue') },
        { path: 'login', component: () => import('@/pages/Login.vue') },
        { path: 'signup', component: () => import('@/pages/SignUp.vue') },
        { path: 'genreselect', component: () => import('@/pages/GenreSelect.vue'), meta: { login: true } },
        { path: 'artistsselect', component: () => import('@/pages/artistsselect.vue'), meta: { login: true } },
        { path: 'albumsselect', component: () => import('@/pages/albumsselect.vue'), meta: { login: true } },
      ],
    },
    {
      // Pages with the sidebars and the player. They share one layout, so the
      // song keeps playing when you move between them.
      path: '/',
      component: () => import('@/layouts/contentarea.vue'),
      meta: { login: true },
      children: [
        { path: 'dashboard', component: () => import('@/pages/Dashboard.vue') },
        { path: 'searchboard', component: () => import('@/pages/searchboard.vue') },
        { path: 'userLibrary', component: () => import('@/pages/userLibrary.vue') },
        { path: 'userprofile', component: () => import('@/pages/userprofile/_userprofile.vue') },
        { path: 'albumdisplay/:albumid', component: () => import('@/pages/albumdisplay/_albumid.vue') },
        { path: 'artistdisplay/:artistdisplay', component: () => import('@/pages/artistdisplay/_artistdisplay.vue') },
        { path: 'playlistdisplay/:playlistdisplay', component: () => import('@/pages/playlistdisplay/_playlistdisplay.vue') },
      ],
    },
    { path: '*', redirect: '/home' },
  ],
})

router.beforeEach(async (to: Route, from: Route, next) => {
  if (!to.matched.some((record) => record.meta.login)) return next()
  if (await vxm.playerStore.loadUser()) return next()
  next({ path: '/login', query: { next: to.fullPath } })
})

export default router
