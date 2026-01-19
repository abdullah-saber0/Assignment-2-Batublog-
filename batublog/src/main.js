import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './Firebase/config';

let app;

onAuthStateChanged(auth, () => {
  if (!app) {
    app = createApp(App)

    app.use(createPinia())
    app.use(router)

    app.mount('#app')
  }
});
