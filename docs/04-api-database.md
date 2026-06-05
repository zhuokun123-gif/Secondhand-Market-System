# 接口与数据库设计

## API 设计原则

- 所有接口使用 HTTPS + JSON。
- 用户端接口前缀为 `/api`。
- 管理端接口前缀为 `/api/admin`。
- 认证使用 `Authorization: Bearer <token>`。
- 列表接口统一支持 `page`、`size`、`sort`。
- 状态变更接口必须由后端校验状态机。

## 用户与认证

| Method | Path | 说明 |
| --- | --- | --- |
| `POST` | `/api/auth/wechat-login` | 小程序登录，入参 `code` |
| `POST` | `/api/auth/refresh` | 刷新 token |
| `GET` | `/api/users/me` | 当前用户资料 |
| `PATCH` | `/api/users/me` | 更新个人资料 |
| `POST` | `/api/users/campus-verification` | 校园邮箱认证 |

## 商品

| Method | Path | 说明 |
| --- | --- | --- |
| `GET` | `/api/categories` | 分类列表 |
| `GET` | `/api/items` | 商品搜索 |
| `POST` | `/api/items` | 发布商品 |
| `GET` | `/api/items/{id}` | 商品详情 |
| `PATCH` | `/api/items/{id}` | 编辑商品 |
| `PATCH` | `/api/items/{id}/status` | 下架、预留、售出、交换完成 |
| `POST` | `/api/items/{id}/favorite` | 收藏 |
| `DELETE` | `/api/items/{id}/favorite` | 取消收藏 |

商品搜索参数：

| 参数 | 说明 |
| --- | --- |
| `keyword` | 标题和描述关键词 |
| `categoryId` | 分类 |
| `minPrice` / `maxPrice` | 价格区间 |
| `condition` | 成色 |
| `acceptsBarter` | 是否接受以物易物 |
| `sort` | `latest`、`price_asc`、`price_desc` |

## 媒体

| Method | Path | 说明 |
| --- | --- | --- |
| `POST` | `/api/media/upload-token` | 获取上传凭证 |
| `POST` | `/api/media` | 后端直传图片 |
| `DELETE` | `/api/media/{id}` | 删除未绑定图片 |

## 消息与 offer

| Method | Path | 说明 |
| --- | --- | --- |
| `POST` | `/api/conversations` | 创建或获取会话 |
| `GET` | `/api/conversations` | 会话列表 |
| `GET` | `/api/conversations/{id}/messages` | 消息列表 |
| `POST` | `/api/conversations/{id}/messages` | 发送消息 |
| `POST` | `/api/offers` | 发起购买/交换意向 |
| `GET` | `/api/offers` | 我的 offer |
| `PATCH` | `/api/offers/{id}/accept` | 接受 offer |
| `PATCH` | `/api/offers/{id}/reject` | 拒绝 offer |
| `PATCH` | `/api/offers/{id}/cancel` | 取消 offer |

`POST /api/offers` 示例：

```json
{
  "itemId": 1001,
  "type": "BARTER",
  "offeredItemId": 2002,
  "offeredPrice": null,
  "message": "可以用显示器交换吗？"
}
```

## 举报与后台

| Method | Path | 说明 |
| --- | --- | --- |
| `POST` | `/api/reports` | 举报商品、用户或消息 |
| `GET` | `/api/admin/items/pending` | 待审核商品 |
| `PATCH` | `/api/admin/items/{id}/review` | 审核通过/拒绝 |
| `GET` | `/api/admin/users` | 用户列表 |
| `PATCH` | `/api/admin/users/{id}/status` | 冻结/解冻用户 |
| `GET` | `/api/admin/reports` | 举报列表 |
| `PATCH` | `/api/admin/reports/{id}` | 处理举报 |
| `GET` | `/api/admin/audit-logs` | 审计日志 |
| `GET` | `/api/admin/health` | 系统健康 |

## 核心数据表

| 表 | 说明 |
| --- | --- |
| `users` | 用户和微信 openid |
| `categories` | 商品分类 |
| `items` | 商品主表 |
| `item_images` | 商品图片 |
| `favorites` | 收藏 |
| `conversations` | 会话 |
| `messages` | 消息 |
| `offers` | 购买/交换意向 |
| `reports` | 举报 |
| `audit_logs` | 审计日志 |
| `admin_users` | 后台管理员 |

完整初版 DDL 见 `database/schema.sql`。
