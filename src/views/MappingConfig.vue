<!-- src/views/MappingConfig.vue -->
<template>
  <div>
    <div class="page-header">
      <h2>📊 数据映射规则配置</h2>
      <p>将HIS、LIS等异构数据动态转换为标准FHIR资源格式</p>
    </div>

    <el-card class="box-card">
      <template #header>
        <div class="card-header">
          <span>映射规则列表</span>
          <el-button type="primary" @click="handleAddRule">新增规则</el-button>
        </div>
      </template>

      <el-table :data="mappingRules" style="width: 100%">
        <el-table-column prop="sourceSystem" label="源系统" width="120" />
        <el-table-column prop="sourceField" label="源字段" width="150" />
        <el-table-column prop="fhirResource" label="FHIR资源类型" width="150" />
        <el-table-column prop="fhirPath" label="FHIR路径" />
        <el-table-column prop="dataType" label="数据类型" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '启用' ? 'success' : 'info'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加/编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px">
      <el-form :model="form" label-width="120px">
        <el-form-item label="源系统">
          <el-select v-model="form.sourceSystem" placeholder="请选择">
            <el-option label="HIS" value="HIS" />
            <el-option label="LIS" value="LIS" />
            <el-option label="PACS" value="PACS" />
          </el-select>
        </el-form-item>
        <el-form-item label="源字段">
          <el-input v-model="form.sourceField" />
        </el-form-item>
        <el-form-item label="FHIR资源">
          <el-input v-model="form.fhirResource" placeholder="如：Patient, Observation" />
        </el-form-item>
        <el-form-item label="FHIR路径">
          <el-input v-model="form.fhirPath" placeholder="如：Patient.name.given" />
        </el-form-item>
        <el-form-item label="数据类型">
          <el-select v-model="form.dataType">
            <el-option label="string" value="string" />
            <el-option label="number" value="number" />
            <el-option label="date" value="date" />
            <el-option label="boolean" value="boolean" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-switch v-model="form.status" active-text="启用" inactive-text="停用" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSave">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

// 模拟数据
const mappingRules = ref