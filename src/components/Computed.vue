<template>
    <h4>计算属性</h4>
    <p>初始message: {{ message }}</p>
    <p>计算属性reversedMessage: {{ reversedMessage }}</p>
    <button @click="changeMessage">改变message</button>
</template>

<script setup>
import { ref, computed } from 'vue'
const message = ref('hello world')
const reversedMessage = computed(() => {
    return message.value.split('').reverse().join('')
})
const changeMessage = () => {
    message.value = 'hello vue computed'
}
</script>
