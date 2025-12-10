<template>
    <h4>事件对象</h4>
    <div>count的值为:{{count}}</div>
    <button @click="addCount">count + 1</button>
    <br>
    <button @click="addCountN(3,$event)">count + 3</button>
</template>

<script setup>
import { ref } from 'vue'
const count = ref(1)

const addCount = (event) => {
    count.value++
    console.log(count.value)
    if (count.value % 2 === 0) {
        event.target.style.backgroundColor ='red'
    } else {
        event.target.style.backgroundColor = 'green'
    }
}

const addCountN = (num, event) => {
    count.value += num
    console.log(event)
    if (count.value % 2 === 0) {
        event.target.style.backgroundColor ='red'
    } else {
        event.target.style.backgroundColor = 'green'
    }
}
</script>

