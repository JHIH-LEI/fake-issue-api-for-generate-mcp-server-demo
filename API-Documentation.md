# 硬體 Issue 管理系統 API 文件

## 基礎資訊

- **Base URL**: `http://localhost:3000`
- **Content-Type**: `application/json`
- **資料格式**: JSON

## API 端點

### 1. Issues 管理

#### 1.1 取得所有 Issues

```http
GET /api/issues
```

**回應範例**:

```json
[
  {
    "id": 1,
    "title": "電源模組過熱問題",
    "description": "在長時間運行時，電源模組溫度超過規格限制，可能導致系統不穩定",
    "priority": "high",
    "status": "open",
    "assignee": "張工程師",
    "assigneeId": 1,
    "createdAt": "2024-01-15T00:00:00.000Z",
    "updatedAt": "2024-01-15T00:00:00.000Z",
    "category": "電源設計",
    "hardwareVersion": "v1.2"
  }
]
```

#### 1.2 取得特定 Issue

```http
GET /api/issues/{id}
```

**參數**:

- `id` (path): Issue ID

**回應範例**:

```json
{
  "id": 1,
  "title": "電源模組過熱問題",
  "description": "在長時間運行時，電源模組溫度超過規格限制，可能導致系統不穩定",
  "priority": "high",
  "status": "open",
  "assignee": "張工程師",
  "assigneeId": 1,
  "createdAt": "2024-01-15T00:00:00.000Z",
  "updatedAt": "2024-01-15T00:00:00.000Z",
  "category": "電源設計",
  "hardwareVersion": "v1.2"
}
```

**錯誤回應**:

```json
{
  "error": "Issue 不存在"
}
```

#### 1.3 新增 Issue

```http
POST /api/issues
```

**請求 Body**:

```json
{
  "title": "新的硬體問題",
  "description": "這是一個測試用的 issue 描述",
  "priority": "medium",
  "assigneeId": 1,
  "category": "電源設計",
  "hardwareVersion": "v1.0"
}
```

**必填欄位**:

- `title`: 標題
- `description`: 描述
- `assigneeId`: 指派人員 ID

**可選欄位**:

- `priority`: 優先級 (low, medium, high)，預設為 medium
- `category`: 類別，預設為 "其他"
- `hardwareVersion`: 硬體版本，預設為 "v1.0"

**回應範例**:

```json
{
  "id": 4,
  "title": "新的硬體問題",
  "description": "這是一個測試用的 issue 描述",
  "priority": "medium",
  "status": "open",
  "assignee": "張工程師",
  "assigneeId": 1,
  "createdAt": "2024-01-20T10:00:00.000Z",
  "updatedAt": "2024-01-20T10:00:00.000Z",
  "category": "電源設計",
  "hardwareVersion": "v1.0"
}
```

**錯誤回應**:

```json
{
  "error": "標題、描述和指派人員為必填欄位"
}
```

#### 1.4 更新 Issue

```http
PUT /api/issues/{id}
```

**參數**:

- `id` (path): Issue ID

**請求 Body**:

```json
{
  "status": "in_progress",
  "assigneeId": 2
}
```

**可更新欄位**:

- `status`: 狀態 (open, in_progress, resolved)
- `assigneeId`: 指派人員 ID

**回應範例**:

```json
{
  "id": 1,
  "title": "電源模組過熱問題",
  "description": "在長時間運行時，電源模組溫度超過規格限制，可能導致系統不穩定",
  "priority": "high",
  "status": "in_progress",
  "assignee": "李工程師",
  "assigneeId": 2,
  "createdAt": "2024-01-15T00:00:00.000Z",
  "updatedAt": "2024-01-20T10:30:00.000Z",
  "category": "電源設計",
  "hardwareVersion": "v1.2"
}
```

#### 1.5 解決 Issue

```http
PUT /api/issues/{id}/resolve
```

**參數**:

- `id` (path): Issue ID

**回應範例**:

```json
{
  "id": 1,
  "title": "電源模組過熱問題",
  "description": "在長時間運行時，電源模組溫度超過規格限制，可能導致系統不穩定",
  "priority": "high",
  "status": "resolved",
  "assignee": "張工程師",
  "assigneeId": 1,
  "createdAt": "2024-01-15T00:00:00.000Z",
  "updatedAt": "2024-01-20T11:00:00.000Z",
  "category": "電源設計",
  "hardwareVersion": "v1.2"
}
```

### 2. 團隊成員

#### 2.1 取得團隊成員

```http
GET /api/team
```

**回應範例**:

```json
[
  {
    "id": 1,
    "name": "張工程師",
    "role": "硬體設計"
  },
  {
    "id": 2,
    "name": "李工程師",
    "role": "PCB 設計"
  },
  {
    "id": 3,
    "name": "王工程師",
    "role": "韌體開發"
  },
  {
    "id": 4,
    "name": "陳工程師",
    "role": "測試驗證"
  },
  {
    "id": 5,
    "name": "劉工程師",
    "role": "系統整合"
  }
]
```

## 資料結構

### Issue 物件

| 欄位            | 類型   | 說明                               |
| --------------- | ------ | ---------------------------------- |
| id              | number | Issue 唯一識別碼                   |
| title           | string | 標題                               |
| description     | string | 描述                               |
| priority        | string | 優先級 (low, medium, high)         |
| status          | string | 狀態 (open, in_progress, resolved) |
| assignee        | string | 指派人員姓名                       |
| assigneeId      | number | 指派人員 ID                        |
| createdAt       | string | 建立時間 (ISO 8601)                |
| updatedAt       | string | 更新時間 (ISO 8601)                |
| category        | string | 類別                               |
| hardwareVersion | string | 硬體版本                           |

### 團隊成員物件

| 欄位 | 類型   | 說明           |
| ---- | ------ | -------------- |
| id   | number | 成員唯一識別碼 |
| name | string | 姓名           |
| role | string | 職務           |

## 狀態碼

| 狀態碼 | 說明       |
| ------ | ---------- |
| 200    | 成功       |
| 201    | 建立成功   |
| 400    | 請求錯誤   |
| 404    | 資源不存在 |

## 如何在 Postman 中使用

1. **匯入 Collection**:

   - 開啟 Postman
   - 點擊 "Import" 按鈕
   - 選擇 `Hardware-Issue-Tracker.postman_collection.json` 檔案

2. **匯入 Environment**:

   - 點擊 "Import" 按鈕
   - 選擇 `Hardware-Issue-Tracker-Environment.postman_environment.json` 檔案
   - 在右上角選擇匯入的環境

3. **開始測試**:
   - 確保伺服器正在運行 (`npm start`)
   - 選擇 "硬體 Issue 管理系統 - 開發環境"
   - 開始測試各個 API 端點

## 測試流程建議

1. 先取得團隊成員列表
2. 新增一個測試 Issue
3. 查看所有 Issues
4. 更新 Issue 狀態
5. 解決 Issue
6. 再次查看所有 Issues 確認狀態更新
