import { createWebHistory, createRouter } from 'vue-router'

import Myproject from '../components/Myproject.vue'
import Blog from '../pages/blog.vue'



const routes = [
  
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