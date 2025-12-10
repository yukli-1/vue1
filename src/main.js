import { createApp } from 'vue'
// import './style.css'
import App from './App.vue'
import VFor1 from './components/VFor1.vue'
import VFor2 from './components/VFor2.vue'
import EventObject from './components/EventObject.vue'
import Computed from './components/Computed.vue'

createApp(Computed).mount('#Computed')
createApp(EventObject).mount('#EventObject')
createApp(VFor2).mount('#vFor2')
createApp(VFor1).mount('#vFor1')
createApp(App).mount('#app')
