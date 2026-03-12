<template>
  <div class="book-list">
    <div class="book-list-header">
      <h2>书籍列表</h2>
      <el-button type="primary" @click="addBook">添加书籍</el-button>
    </div>
    <div class="book-list-toolbar">
      <el-input
        v-model="searchQuery"
        placeholder="搜索书籍名称"
        prefix-icon="el-icon-search"
        style="width: 300px; margin-right: 10px"
      />
      <el-select v-model="statusFilter" placeholder="状态" style="width: 120px; margin-right: 10px">
        <el-option label="全部" value="" />
        <el-option label="连载中" value="serializing" />
        <el-option label="已完结" value="completed" />
        <el-option label="暂停更新" value="paused" />
      </el-select>
      <el-button type="primary" @click="handleSearch">搜索</el-button>
    </div>
    <el-table :data="books" style="width: 100%">
      <el-table-column prop="id" label="ID" width="80"></el-table-column>
      <el-table-column prop="title" label="书名" width="200"></el-table-column>
      <el-table-column prop="author" label="作者" width="120"></el-table-column>
      <el-table-column prop="category" label="分类" width="100"></el-table-column>
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="wordCount" label="字数" width="100"></el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="180"></el-table-column>
      <el-table-column label="操作" width="150">
        <template #default="{ row }">
          <el-button size="small" type="primary" @click="editBook(row.id)">编辑</el-button>
          <el-button size="small" type="danger" @click="deleteBook(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import http from '../../interceptors/http'
import { ElMessageBox } from 'element-plus'

const router = useRouter()

// 搜索和过滤
const searchQuery = ref('')
const statusFilter = ref('')

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

// 书籍数据
interface Book {
  id: number
  title: string
  author: string
  category: string
  status: string
  wordCount: number
  createTime: string
}

const books = ref<Book[]>([])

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

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  fetchBooks()
}

// 分页
const handleSizeChange = (size: number) => {
  pageSize.value = size
  fetchBooks()
}

const handleCurrentChange = (current: number) => {
  currentPage.value = current
  fetchBooks()
}

// 添加书籍
const addBook = () => {
  router.push('/books/new')
}

// 编辑书籍
const editBook = (id: number) => {
  router.push(`/books/${id}`)
}

// 删除书籍
const deleteBook = (id: number) => {
  ElMessageBox.confirm('确定要删除这本书吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    // 调用API删除书籍
    console.log('删除书籍:', id)
  }).catch(() => {
    // 取消删除
  })
}

// 获取书籍列表
const fetchBooks = async () => {
  try {
    const response = await http.get('/api/books', {
      params: {
        page: currentPage.value,
        pageSize: pageSize.value,
        keyword: searchQuery.value,
        status: statusFilter.value
      }
    })
    books.value = response.data.data
    total.value = response.data.total
  } catch (error) {
    console.error('获取书籍列表失败:', error)
  }
}

onMounted(() => {
  fetchBooks()
})
</script>

<style scoped>
.book-list {
  padding: 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.book-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.book-list-header h2 {
  margin: 0;
  font-size: 20px;
  color: #303133;
}

.book-list-toolbar {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
