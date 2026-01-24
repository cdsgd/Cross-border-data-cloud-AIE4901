import axios from 'axios';

// 配置基础请求
const apiClient = axios.create({
  baseURL: 'https://api.hkedge.v2-6.example.com', // 对应文档中的 HKEdge API [cite: 82, 90]
  timeout: 5000,
});

// 定义保单验证函数 [cite: 76, 123]
export const verifyPolicy = async (policyData) => {
  try {
    const response = await apiClient.post('/v2.6/validate-policy', policyData); // RESTful API [cite: 90]
    return response.data;
  } catch (error) {
    // 错误处理逻辑 (Student D 职责) [cite: 177]
    console.error('API Verification Error:', error);
    throw error;
  }
};