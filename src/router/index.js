
import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import AddPet from '../pages/AddPet.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/add', component: AddPet },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
