import { createWebHistory, createRouter } from 'vue-router'

import Myproject from '../components/Myproject.vue'
import Blog from '../pages/blog.vue'
import Home from '../pages/index.vue'



const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
  },
  
{
    path: '/myprojects',
    name: 'AboutProjects',
    component: Myproject
},

{
    path: '/blogs',
    name: 'blog',
    component: Blog
},


]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})