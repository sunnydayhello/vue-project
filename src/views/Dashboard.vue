<!-- src/views/Dashboard.vue -->
<template>
  <div class="dashboard-simple">
    <div class="dashboard-header">
      <h2><el-icon><Monitor /></el-icon> FHIR数据中台 - 仪表盘</h2>
      <p>实时监控系统运行状态与数据流转情况</p>
    </div>
    
    <div class="dashboard-stats">
      <el-row :gutter="20">
        <el-col :span="6" v-for="stat in stats" :key="stat.title">
          <el-card shadow="hover">
            <div class="stat-simple">
              <div class="stat-icon" :style="{ backgroundColor: stat.color }">
                <el-icon><component :is="stat.icon" /></el-icon>
              </div>
              <div class="stat-details">
                <div class="stat-value">{{ stat.value }}</div>
                <div class="stat-title">{{ stat.title }}</div>
                <div class="stat-desc">{{ stat.desc }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    
    <div class="dashboard-quick-links">
      <h3>快速入口</h3>
      <el-row :gutter="20">
        <el-col :span="6" v-for="link in quickLinks" :key="link.title">
          <el-card shadow="hover" class="link-card" @click="router.push(link.path)">
            <div class="link-content">
              <div class="link-icon" :style="{ color: link.color }">
                <el-icon :size="32"><component :is="link.icon" /></el-icon>
              </div>
              <div class="link-title">{{ link.title }}</div>
              <div class="link-desc">{{ link.desc }}</div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    
    <div class="dashboard-recent">
      <el-card shadow="hover">
        <template #header>
          <div class="card-header">
            <span>最近数据转换记录</span>
          </div>
        </template>
        <el-table :data="recentConversions" size="small">
          <el-table-column prop="time" label="时间" width="150" />
          <el-table-column prop="source" label="源系统" width="100">
            <template #default="scope">
              <el-tag :type="scope.row.source === 'HIS' ? '' : 
                      scope.row.source === 'LIS' ? 'success' : 'warning'">
                {{ scope.row.source }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="resource" label="FHIR资源" width="120" />
          <el-table-column prop="records" label="记录数" width="100" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="scope">
              <el-tag :type="scope.row.status === '成功' ? 'success' : 'danger'" size="small">
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="duration" label="耗时" width="100">
            <template #default="scope">{{ scope.row.duration }}ms</template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  Monitor,
  Document,
  Connection,
  TrendCharts,
  Check,
  Setting,
  Promotion,
  User,
  DataAnalysis
} from '@element-plus/icons-vue'

const router = useRouter()

const stats = ref([
  {
    icon: Document,
    title: 'FHIR资源类型',
    value: '12',
    desc: '患者/就诊/检验/检查',
    color: '#409eff'
  },
  {
    icon: Connection,
    title: '映射规则数',
    value: '156',
    desc: '覆盖3大系统',
    color: '#67c23a'
  },
  {
    icon: TrendCharts,
    title: '今日API调用',
    value: '2,345',
    desc: '同比↑12.5%',
    color: '#e6a23c'
  },
  {
    icon: Check,
    title: '系统状态',
    value: '正常',
    desc: '所有服务在线',
    color: '#f56c6c'
  }
])

const quickLinks = ref([
  {
    icon: Setting,
    title: '数据映射配置',
    desc: '配置异构数据转换规则',
    path: '/main/mapping',
    color: '#409eff'
  },
  {
    icon: Promotion,
    title: 'API接口测试',
    desc: '测试FHIR API接口',
    path: '/main/api-test',
    color: '#67c23a'
  },
  {
    icon: User,
    title: '患者视图',
    desc: '查看患者完整病历',
    path: '/main/patient',
    color: '#e6a23c'
  },
  {
    icon: DataAnalysis,
    title: '系统监控',
    desc: '查看系统运行详情',
    path: '#',
    color: '#f56c6c'
  }
])

const recentConversions = ref([
  { time: '15:30:22', source: 'HIS', resource: 'Patient', records: 45, status: '成功', duration: 120 },
  { time: '15:28:15', source: 'LIS', resource: 'Observation', records: 128, status: '成功', duration: 85 },
  { time: '15:25:43', source: 'PACS', resource: 'DiagnosticReport', records: 12, status: '成功', duration: 210 },
  { time: '15:22:10', source: 'HIS', resource: 'Encounter', records: 67, status: '成功', duration: 95 },
  { time: '15:20:05', source: 'LIS', resource: 'Observation', records: 89, status: '失败', duration: 320 }
])
</script>

<style scoped>
.dashboard-simple {
  padding: 20px;
}

.dashboard-header {
  margin-bottom: 30px;
}

.dashboard-header h2 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  color: #303133;
}

.dashboard-header p {
  color: #909399;
  font-size: 14px;
}

.dashboard-stats {
  margin-bottom: 30px;
}

.stat-simple {
  display: flex;
  align-items: center;
  padding: 10px 0;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
}

.stat-icon .el-icon {
  font-size: 24px;
  color: white;
}

.stat-details {
  flex: 1;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #303133;
  line-height: 1;
  margin-bottom: 4px;
}

.stat-title {
  font-size: 14px;
  color: #606266;
  margin-bottom: 2px;
}

.stat-desc {
  font-size: 12px;
  color: #909399;
}

.dashboard-quick-links {
  margin-bottom: 30px;
}

.dashboard-quick-links h3 {
  margin-bottom: 16px;
  color: #303133;
}

.link-card {
  cursor: pointer;
  transition: transform 0.3s;
  height: 140px;
}

.link-card:hover {
  transform: translateY(-5px);
}

.link-content {
  text-align: center;
  padding: 20px 10px;
}

.link-icon {
  margin-bottom: 12px;
}

.link-title {
  font-size: 16px;
  font-weight: bold;
  color: #303133;
  margin-bottom: 8px;
}

.link-desc {
  font-size: 12px;
  color: #909399;
  line-height: 1.4;
}

.dashboard-recent {
  margin-top: 20px;
}
</style>