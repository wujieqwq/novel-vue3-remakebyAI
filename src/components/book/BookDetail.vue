<template>
  <div class="book-detail">
    <div class="book-detail-header">
      <h2>{{ isEdit ? '编辑书籍' : '书籍详情' }}</h2>
      <el-button type="primary" @click="saveBook" v-if="isEdit">保存</el-button>
      <el-button @click="goBack">返回</el-button>
    </div>
    <el-form :model="bookForm" label-width="120px" v-if="isEdit">
      <el-form-item label="书名">
        <el-input v-model="bookForm.title" placeholder="请输入书名" />
      </el-form-item>
      <el-form-item label="作者">
        <el-input v-model="bookForm.author" placeholder="请输入作者" />
      </el-form-item>
      <el-form-item label="分类">
        <el-select v-model="bookForm.category" placeholder="请选择分类">
          <el-option label="玄幻" value="xuanhuan" />
          <el-option label="都市" value="dushi" />
          <el-option label="历史" value="lishi" />
          <el-option label="科幻" value="kehuan" />
          <el-option label="仙侠" value="xianxia" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="bookForm.status" placeholder="请选择状态">
          <el-option label="连载中" value="serializing" />
          <el-option label="已完结" value="completed" />
          <el-option label="暂停更新" value="paused" />
        </el-select>
      </el-form-item>
      <el-form-item label="字数">
        <el-input-number v-model="bookForm.wordCount" :min="0" placeholder="请输入字数" />
      </el-form-item>
      <el-form-item label="简介">
        <el-input type="textarea" v-model="bookForm.description" placeholder="请输入书籍简介" rows="5" />
      </el-form-item>
    </el-form>
    <el-card v-else shadow="hover">
      <template #header>
        <div class="card-header">
          <span>{{ bookDetail.title }}</span>
          <el-button type="primary" @click="switchToEdit">编辑</el-button>
        </div>
      </template>
      <div class="book-info">
        <div class="info-item">
          <span class="label">作者：</span>
          <span class="value">{{ bookDetail.author }}</span>
        </div>
        <div class="info-item">
          <span class="label">分类：</span>
          <span class="value">{{ bookDetail.category }}</span>
        </div>
        <div class="info-item">
          <span class="label">状态：</span>
          <el-tag :type="getStatusType(bookDetail.status)">{{ getStatusText(bookDetail.status) }}</el-tag>
        </div>
        <div class="info-item">
          <span class="label">字数：</span>
          <span class="value">{{ bookDetail.wordCount }} 字</span>
        </div>
        <div class="info-item">
          <span class="label">创建时间：</span>
          <span class="value">{{ bookDetail.createTime }}</span>
        </div>
        <div class="info-item">
          <span class="label">简介：</span>
          <div class="value description">{{ bookDetail.description }}</div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import http from '../../interceptors/http'

const router = useRouter()
const route = useRoute()

const bookId = computed(() => route.params.id)
const isEdit = computed(() => bookId.value === 'new' || route.query.edit === 'true')

// 书籍表单
interface BookForm {
  title: string
  author: string
  category: string
  status: string
  wordCount: number
  description: string
}

const bookForm = ref<BookForm>({
  title: '',
  author: '',
  category: '',
  status: 'serializing',
  wordCount: 0,
  description: ''
})

// 书籍详情
const bookDetail = ref<any>({
  id: 0,
  title: '',
  author: '',
  category: '',
  status: '',
  wordCount: 0,
  createTime: '',
  description: ''
})

// 状态映射
const statusMap = {
  serializing: { text: '连载中', type: 'primary' },
  completed: { text: '已完结', type: 'success' },
  paused: { text: '暂停更新', type: 'warning' }
}

const getStatusText = (status: string) => {
  return statusMap[status as keyof typeof statusMap]?.text || status
}

const getStatusType = (status: string) => {
  return statusMap[status as keyof typeof statusMap]?.type || ''
}

// 切换到编辑模式
const switchToEdit = () => {
  router.push({ path: `/books/${bookId.value}`, query: { edit: 'true' } })
}

// 保存书籍
const saveBook = async () => {
  try {
    if (bookId.value === 'new') {
      // 新增书籍
      const response = await http.post('/api/books', bookForm.value)
      console.log('新增书籍成功:', response.data)
    } else {
      // 更新书籍
      const response = await http.put(`/api/books/${bookId.value}`, bookForm.value)
      console.log('更新书籍成功:', response.data)
    }
    router.push('/books')
  } catch (error) {
    console.error('保存书籍失败:', error)
  }
}

// 返回列表
const goBack = () => {
  router.push('/books')
}

// 获取书籍详情
const fetchBookDetail = async () => {
  if (bookId.value === 'new') return
  
  try {
    const response = await http.get(`/api/books/${bookId.value}`)
    bookDetail.value = response.data
    if (isEdit.value) {
      bookForm.value = {
        title: response.data.title,
        author: response.data.author,
        category: response.data.category,
        status: response.data.status,
        wordCount: response.data.wordCount,
        description: response.data.description
      }
    }
  } catch (error) {
    console.error('获取书籍详情失败:', error)
  }
}

onMounted(() => {
  fetchBookDetail()
})
</script>

<style scoped>
.book-detail {
  padding: 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.book-detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.book-detail-header h2 {
  margin: 0;
  font-size: 20px;
  color: #303133;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.book-info {
  margin-top: 20px;
}

.info-item {
  margin-bottom: 15px;
  display: flex;
  align-items: flex-start;
}

.label {
  font-weight: bold;
  width: 80px;
  flex-shrink: 0;
}

.value {
  flex: 1;
}

.description {
  line-height: 1.5;
  white-space: pre-wrap;
}
</style>
