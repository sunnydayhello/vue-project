<!-- src/views/Login.vue -->
<template>
  <div class="login-container">
    <el-card class="login-card">
      <template #header>
        <div class="card-header">
          <h2 class="system-title">统一FHIR接口服务网关</h2>
          <p class="system-subtitle">请登录管理系统</p>
        </div>
      </template>
      
      <el-form :model="loginForm" :rules="loginRules" ref="loginFormRef">
        <el-form-item label="用户名" prop="username">
          <el-input 
            v-model="loginForm.username" 
            placeholder="请输入用户名"
            prefix-icon="User"
            clearable
          />
        </el-form-item>
        
        <el-form-item label="密码" prop="password">
          <el-input 
            v-model="loginForm.password" 
            type="password" 
            placeholder="请输入密码"
            prefix-icon="Lock"
            show-password
            @keyup.enter="handleLogin"
          />
        </el-form-item>
        
        <el-form-item>
          <el-button 
            type="primary" 
            :loading="loading"
            style="width: 100%; height: 40px;" 
            @click="handleLogin"
          >
            {{ loading ? '登录中...' : '登录' }}
          </el-button>
        </el-form-item>
      </el-form>
      
      <!-- 测试账号提示 -->
      <div class="test-account-hint">
        <p>测试账号：admin / admin123</p>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const loginFormRef = ref()
const loading = ref(false)

// 硬编码的登录凭据
const validCredentials = {
  username: 'admin',
  password: 'admin123'
}

// 登录表单数据
const loginForm = reactive({
  username: '',
  password: ''
})

// 表单验证规则
const loginRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ]
}

// 登录处理
const handleLogin = async () => {
  // 表单验证
  if (!loginFormRef.value) return
  const valid = await loginFormRef.value.validate()
  if (!valid) return
  
  loading.value = true
  
  // 模拟API请求延迟
  await new Promise(resolve => setTimeout(resolve, 800))
  
  // 验证硬编码的凭据
  if (loginForm.username === validCredentials.username && loginForm.password === validCredentials.password) {
    ElMessage.success('登录成功')
    
    // 模拟获取用户信息
    const userInfo = {
      username: loginForm.username,
      role: '管理员',
      loginTime: new Date().toLocaleString()
    }
    
    // 保存用户信息到本地存储
    localStorage.setItem('userInfo', JSON.stringify(userInfo))
    localStorage.setItem('isAuthenticated', 'true')
    
    // 跳转到仪表盘
    router.push('/main/dashboard')
  } else {
    ElMessage.error('用户名或密码错误')
  }
  
  loading.value = false
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  padding: 20px;
}

.login-card {
  width: 400px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  border: none;
  overflow: hidden;
}

.card-header {
  text-align: center;
  padding: 5px 0;
}

.system-title {
  color: #1e3c72;
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
}

.system-subtitle {
  color: #6c757d;
  font-size: 14px;
  margin: 0;
  font-weight: 400;
}

/* 表单样式优化 */
:deep(.el-form-item__label) {
  color: #4a5568;
  font-weight: 500;
}

:deep(.el-input__wrapper) {
  border-radius: 6px;
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover) {
  border-color: #4a90e2;
  box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.1);
}

:deep(.el-input__wrapper.is-focus) {
  border-color: #1e3c72;
  box-shadow: 0 0 0 2px rgba(30, 60, 114, 0.2);
}

/* 登录按钮样式优化 */
:deep(.el-button--primary) {
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  border: none;
  border-radius: 6px;
  font-weight: 500;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
}

:deep(.el-button--primary:hover) {
  background: linear-gradient(135deg, #2a5298 0%, #1e3c72 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(30, 60, 114, 0.3);
}

:deep(.el-button--primary:active) {
  transform: translateY(0);
}

/* 测试账号提示 */
.test-account-hint {
  margin-top: 20px;
  padding: 12px;
  background-color: #f0f7ff;
  border-radius: 6px;
  border-left: 4px solid #4a90e2;
  text-align: center;
  font-size: 13px;
  color: #2a5298;
}

.test-account-hint p {
  margin: 0;
  font-weight: 500;
}

/* 响应式设计 */
@media (max-width: 480px) {
  .login-card {
    width: 100%;
    max-width: 320px;
  }
  
  .system-title {
    font-size: 18px;
  }
}
</style>