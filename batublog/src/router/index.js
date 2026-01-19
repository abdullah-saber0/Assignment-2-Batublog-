import LoginView from '@/views/LoginView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import SignUpView from '@/views/SignUp.vue'
import HomeView from '@/views/HomeView.vue'
import { auth } from '../Firebase/config';
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
{
  path : '/login',
  name : 'login',
  component : LoginView,
  meta : { requiresAuth : false}
},
{
name : 'sing up',
path : '/sign-up',
component : SignUpView,
meta : { requiresAuth : false}

},
{
name : 'home',
path : '/home',
component : HomeView,
meta : { requiresAuth : true}




},

  ],
})

router.beforeEach((to, from, next) => {
  console.log(auth.currentUser);
  const requiresAuth = to.meta.requiresAuth;
  const isLoggedIn = !!auth.currentUser;

  if (requiresAuth && !isLoggedIn) {
    next('/login');
  } else if (!requiresAuth && isLoggedIn && to.name === 'login') {
    next('/home');
  } else {
    next();
  }
});

export default router
