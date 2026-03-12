<template>
  <div id="app">
    <HeaderCom v-if="showLayout" />
    <div class="main-container" v-if="showLayout">
      <AsideCom />
      <div class="main-content">
        <router-view></router-view>
      </div>
    </div>
    <router-view v-if="!showLayout"></router-view>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import HeaderCom from './components/homeParts/HeaderCom.vue'
import AsideCom from './components/homeParts/AsideCom.vue'

const route = useRoute()

const showLayout = computed(() => {
  const token = localStorage.getItem('token')
  const path = route.path
  return token && path !== '/login'
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #app {
  height: 100%;
}

#app {
  display: flex;
  flex-direction: column;
}

.main-container {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  background-color: #f0f2f5;
}
</style>
