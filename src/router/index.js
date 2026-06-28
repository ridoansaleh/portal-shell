import { createRouter, createWebHistory } from "vue-router";

const Home = () => import("../pages/Home.vue");
const About = () => import("../pages/About.vue");
const RemoteContainer = () => import("../pages/RemoteContainer.vue");

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Home,
    },
    {
      path: "/about",
      name: "About",
      component: About,
    },
    {
      path: "/remote/:pathMatch(.*)*",
      name: "RemoteApp",
      component: RemoteContainer,
    },
  ],
});

export default router;
