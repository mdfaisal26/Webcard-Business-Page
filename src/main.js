// main.js

import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router';
import routes from './routes';

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition;
        if (to.hash) return { el: to.hash, behavior: 'smooth' };
        return { top: 0 };
    }
});

router.afterEach((to) => {
    document.title = (to.meta && to.meta.title) || 'Web Card | Digital Wedding Invitations';
});

createApp(App).use(router).mount('#app');
