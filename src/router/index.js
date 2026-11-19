import { createWebHistory, createRouter } from 'vue-router'

import Myproject from '../components/Myproject.vue'



const routes = [
{
    path: '/myprojects',
    name: 'AboutProjects',
    component: Myproject
},

]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})