<template>
  <div class="content">
    <div class="content-header">
      <h2>欢迎使用小说管理系统</h2>
    </div>
    <div class="content-body">
      <div class="stats">
        <el-card shadow="hover" class="stat-card">
          <template #header>
            <div class="card-header">
              <span>书籍总数</span>
            </div>
          </template>
          <div class="stat-value">{{ bookCount }}</div>
        </el-card>
        <el-card shadow="hover" class="stat-card">
          <template #header>
            <div class="card-header">
              <span>章节总数</span>
            </div>
          </template>
          <div class="stat-value">{{ chapterCount }}</div>
        </el-card>
        <el-card shadow="hover" class="stat-card">
          <template #header>
            <div class="card-header">
              <span>待审核</span>
            </div>
          </template>
          <div class="stat-value">{{ pendingReview }}</div>
        </el-card>
        <el-card shadow="hover" class="stat-card">
          <template #header>
            <div class="card-header">
              <span>今日操作</span>
            </div>
          </template>
          <div class="stat-value">{{ todayOperations }}</div>
        </el-card>
      </div>
      <div class="recent-activities">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>最近操作</span>
            </div>
          </template>
          <el-table :data="recentActivities" style="width: 100%">
            <el-table-column prop="time" label="时间" width="180"></el-table-column>
            <el-table-column prop="action" label="操作"></el-table-column>
            <el-table-column prop="user" label="操作人" width="120"></el-table-column>
          </el-table>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

// 统计数据
const bookCount = ref(128)
const chapterCount = ref(2560)
const pendingReview = ref(24)
const todayOperations = ref(156)

// 最近操作数据
interface Activity {
  time: string
  action: string
  user: string
}

const recentActivities = ref<Activity[]>([
  { time: '2026-03-12 14:30', action: '审核通过书籍《三体》', user: '管理员' },
  { time: '2026-03-12 13:45', action: '添加章节《三体》第10章', user: '编辑' },
  { time: '2026-03-12 12:20', action: '创建新书籍《流浪地球》', user: '作者' },
  { time: '2026-03-12 11:10', action: '修改书籍信息《三体》', user: '编辑' },
  { time: '2026-03-12 10:05', action: '审核通过章节《三体》第9章', user: '管理员' }
])

onMounted(() => {
  // 可以从API获取真实数据
  console.log('首页加载完成')
})
</script>

<style scoped>
.content {
  flex: 1;
  padding: 20px;
  background-color: #f0f2f5;
  min-height: 100%;
}

.content-header {
  margin-bottom: 20px;
}

.content-header h2 {
  margin: 0;
  font-size: 24px;
  color: #303133;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #409EFF;
  text-align: center;
  margin-top: 10px;
}

.recent-activities {
  margin-top: 20px;
}
</style>
