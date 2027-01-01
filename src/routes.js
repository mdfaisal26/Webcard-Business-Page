// routes.js

import AboutUs from './components/AboutUs.vue'
import ContentPage from './components/ContentPage.vue'
import FAQ from './components/FAQ.vue'
import Portfolio from './components/Portfolio.vue'

const routes = [
    { path: '/', component: ContentPage, meta: { title: 'Web Card | Digital Wedding Invitations' } },
    { path: '/about', component: AboutUs, meta: { title: 'About Us | Web Card' } },
    { path: '/portfolio', component: Portfolio, meta: { title: 'Our Work | Web Card Digital Wedding Invitations' } },
    { path: '/FAQ', component: FAQ, meta: { title: 'FAQ | Web Card Digital Wedding Invitations' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
];

export default routes;
