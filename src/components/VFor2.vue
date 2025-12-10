<template>
    <h4>对象【数组】渲染列表</h4>
    <div v-for="(item, index) in list" :key="item.id">
    索引是：{{ index }}，编号是：{{ item.id }}，名称是：{{ item.name }}
    </div>
</template>

<script setup>
import { reactive } from 'vue'
const list = reactive([
    {id:1,name:'HTML5'},
    {id:2,name:'CSS3'},
    {id:3,name:'JavaScript'},
    {id:4,name:'Vue.js'}
])
</script>

<style>
h4{
    color: red;
}
</style>
