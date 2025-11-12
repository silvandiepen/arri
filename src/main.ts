import { createApp } from 'vue';
import App from './App.vue';
import './assets/styles/index.scss';
import { colorVars } from './plugins/colorVars'
import { router } from './router'
import { createPinia } from 'pinia';

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
app.use(colorVars())
app.use(router)
app.mount('#app');
