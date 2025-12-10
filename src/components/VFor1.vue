<template>
<h4>一维数组渲染列表</h4>
    <div v-for="(item, index) in list" :key="index">
    索引是：{{ index }}，内容是：{{ item }}
    </div>
</template>

<script setup>
import { reactive } from 'vue'
const list = reactive(['HTML5', 'CSS3', 'JavaScript', 'Vue.js'])
</script>

<style>
h4{
    color: red;
}
</style>