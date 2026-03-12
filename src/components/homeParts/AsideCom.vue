<template>
  <aside class="aside">
    <el-menu
      :default-active="activeMenu"
      class="el-menu-vertical"
      router
    >
      <el-menu-item index="/">
        <span>首页</span>
      </el-menu-item>
      <el-menu-item index="/books">
        <span>书籍列表</span>
      </el-menu-item>
      <el-menu-item index="/chapters">
        <span>章节列表</span>
      </el-menu-item>
      <el-menu-item index="/reviews">
        <span>书籍审核</span>
      </el-menu-item>
      <el-menu-item index="/operator">
        <span>操作记录</span>
      </el-menu-item>
      <el-menu-item index="/posts">
        <span>帖子管理</span>
      </el-menu-item>
      <el-menu-item index="/sign">
        <span>签约列表</span>
      </el-menu-item>
      <el-menu-item index="/adaptation">
        <span>改编列表</span>
      </el-menu-item>
      <el-menu-item index="/user">
        <span>个人信息</span>
      </el-menu-item>
    </el-menu>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const activeMenu = computed(() => {
  return route.path
})
</script>

<style scoped>
.aside {
  width: 180px;
  background-color: #fff;
  border-right: 1px solid #e4e7ed;
  overflow-y: auto;
}

.el-menu-vertical {
  border-right: none;
}
</style>
