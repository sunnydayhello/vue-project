<!-- src/layout/DefaultLayout.vue -->
<template>
  <el-container class="layout-container">
    <!-- 侧边栏 -->
    <el-aside width="200px">
      <div class="logo">
        <h2>🏥 FHIR网关</h2>
      </div>
      <el-menu
        router
        :default-active="$route.path"
        class="side-menu"
      >
        <el-menu-item index="/dashboard">
          <el-icon><House /></el-icon>
          <span>仪表盘</span>
        </el-menu-item>
        <el-menu-item index="/mapping">
          <el-icon><SetUp /></el-icon>
          <span>数据映射配置</span>
        </el-menu-item>
        <el-menu-item index="/api-test">
          <el-icon><Connection /></el-icon>
          <span>API接口测试</span>
        </el-menu-item>
        <el-menu-item index="/patient">
          <el-icon><User /></el-icon>
          <span>患者视图</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 主内容区 -->
    <el-container>
      <el-header>
        <div class="header-left">
          <span>统一FHIR接口服务网关 - 管理控制台</span>
        </div>
        <div class="header-right">
          <el-button type="text">admin</el-button>
          <el-button type="text" @click="handleLogout">退出</el-button>
        </div>
      </el-header>
      <el-main>
        <!-- 页面内容将在这里显示 -->
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useRouter } from 'vue-router'
import {
  House,
  SetUp,
  Connection,
  User
} from '@element-plus/icons-vue'

const router = useRouter()

const handleLogout = () => {
  // 模拟退出登录
  router.push('/login')
}
</script>

<style scoped>
.layout-container {
  height: 100vh;
}
.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #eee;
}
.side-menu {
  border-right: none;
}
.el-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
}
.el-aside {
  background-color: #fff;
  border-right: 1px solid #eee;
}
</style>