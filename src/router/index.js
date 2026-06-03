import { createRouter, createWebHistory } from "vue-router";
import Home from "@/pages/Home.vue";

export const routers = createRouter({
    history: createWebHistory(),
    routes: [
        {path: '/', name: "Home", component: Home},
        // {path: '/movies', name: "movies", component: () => import('@/pages/Films.vue')},
        // {path: '/series', name: "series", component: () => import('@/pages/Series.vue')},
        // {path: '/search', name: "search", component: () => import('@/pages/Search.vue')},
    ]
})