const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 中介軟體
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 假資料 - 硬體工程師團隊成員
const teamMembers = [
  { id: 1, name: '張工程師', role: '硬體設計' },
  { id: 2, name: '李工程師', role: 'PCB 設計' },
  { id: 3, name: '王工程師', role: '韌體開發' },
  { id: 4, name: '陳工程師', role: '測試驗證' },
  { id: 5, name: '劉工程師', role: '系統整合' },
];

// Issue 資料模型
let issues = [
  {
    id: 1,
    title: '電源模組過熱問題',
    description: '在長時間運行時，電源模組溫度超過規格限制，可能導致系統不穩定',
    priority: 'high',
    status: 'open',
    assignee: '張工程師',
    assigneeId: 1,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    category: '電源設計',
    hardwareVersion: 'v1.2',
  },
  {
    id: 2,
    title: 'USB 連接埠接觸不良',
    description: '部分 USB 連接埠在插拔時出現接觸不良現象',
    priority: 'medium',
    status: 'in_progress',
    assignee: '李工程師',
    assigneeId: 2,
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-17'),
    category: '機械設計',
    hardwareVersion: 'v1.1',
  },
  {
    id: 3,
    title: '韌體更新失敗',
    description: '韌體更新過程中偶爾會出現更新失敗，需要重新刷寫',
    priority: 'low',
    status: 'resolved',
    assignee: '王工程師',
    assigneeId: 3,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-20'),
    category: '韌體',
    hardwareVersion: 'v1.0',
  },
];

let nextId = 4;

// API 路由

// 取得所有 issues
app.get('/api/issues', (req, res) => {
  res.json(issues);
});

// 取得特定 issue
app.get('/api/issues/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const issue = issues.find((i) => i.id === id);

  if (!issue) {
    return res.status(404).json({ error: 'Issue 不存在' });
  }

  res.json(issue);
});

// 新增 issue
app.post('/api/issues', (req, res) => {
  const {
    title,
    description,
    priority,
    assigneeId,
    category,
    hardwareVersion,
  } = req.body;

  if (!title || !description || !assigneeId) {
    return res.status(400).json({ error: '標題、描述和指派人員為必填欄位' });
  }

  const assignee = teamMembers.find((member) => member.id === assigneeId);
  if (!assignee) {
    return res.status(400).json({ error: '指派的工程師不存在' });
  }

  const newIssue = {
    id: nextId++,
    title,
    description,
    priority: priority || 'medium',
    status: 'open',
    assignee: assignee.name,
    assigneeId: assignee.id,
    createdAt: new Date(),
    updatedAt: new Date(),
    category: category || '其他',
    hardwareVersion: hardwareVersion || 'v1.0',
  };

  issues.push(newIssue);
  res.status(201).json(newIssue);
});

// 更新 issue 狀態
app.put('/api/issues/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { status, assigneeId } = req.body;

  const issue = issues.find((i) => i.id === id);
  if (!issue) {
    return res.status(404).json({ error: 'Issue 不存在' });
  }

  if (status) {
    issue.status = status;
  }

  if (assigneeId) {
    const assignee = teamMembers.find((member) => member.id === assigneeId);
    if (!assignee) {
      return res.status(400).json({ error: '指派的工程師不存在' });
    }
    issue.assignee = assignee.name;
    issue.assigneeId = assignee.id;
  }

  issue.updatedAt = new Date();
  res.json(issue);
});

// 解決 issue
app.put('/api/issues/:id/resolve', (req, res) => {
  const id = parseInt(req.params.id);
  const issue = issues.find((i) => i.id === id);

  if (!issue) {
    return res.status(404).json({ error: 'Issue 不存在' });
  }

  issue.status = 'resolved';
  issue.updatedAt = new Date();
  res.json(issue);
});

// 取得團隊成員
app.get('/api/team', (req, res) => {
  res.json(teamMembers);
});

// 首頁路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`🚀 Issue 管理系統已啟動在 http://localhost:${PORT}`);
  console.log(`📋 目前有 ${issues.length} 個 issues`);
  console.log(`👥 團隊成員: ${teamMembers.map((m) => m.name).join(', ')}`);
});
