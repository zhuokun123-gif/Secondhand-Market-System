# 开发、部署与维护设计

## 开发阶段

| 阶段 | 目标 | 交付物 |
| --- | --- | --- |
| P0 | 项目骨架 | 小程序、后端、数据库、后台目录和基础配置 |
| P1 | 商品浏览 | 首页、搜索、分类、商品详情、商品 API |
| P2 | 发布商品 | 发布页、图片上传、商品审核状态 |
| P3 | 站内沟通 | 会话、消息、举报入口 |
| P4 | 购买与交换 | 购买意向、以物易物 offer、状态流转 |
| P5 | 后台管理 | 商品审核、举报处理、用户管理、分类管理 |
| P6 | 上线准备 | 隐私指引、用户协议、备案、域名、日志、备份 |

## 小程序部署

1. 注册非个人主体小程序。
2. 完成小程序备案、服务类目和隐私保护指引配置。
3. 配置合法域名：`request`、`uploadFile`、`downloadFile`。
4. 使用微信开发者工具上传体验版。
5. 体验成员完成回归：登录、发布、搜索、咨询、购买意向、交换、举报。
6. 提交审核时附测试账号、服务说明、用户协议和禁售规则。
7. 审核通过后发布正式版。

## 后端部署

推荐 MVP 部署：

| 组件 | 建议 |
| --- | --- |
| Runtime | Java 17 |
| Framework | Spring Boot 3 |
| Database | MySQL 8 |
| Cache | Redis 7 |
| Reverse Proxy | Nginx + TLS |
| Storage | S3-compatible object storage |
| Deployment | Docker Compose |
| Migration | Flyway 或 Liquibase |

核心环境变量：

```text
APP_ENV=prod
SERVER_PORT=8080
MYSQL_URL=jdbc:mysql://...
MYSQL_USERNAME=...
MYSQL_PASSWORD=...
REDIS_HOST=...
JWT_SECRET=...
WECHAT_APP_ID=...
WECHAT_APP_SECRET=...
OBJECT_STORAGE_BUCKET=...
OBJECT_STORAGE_REGION=...
```

部署步骤：

1. 准备 API 域名和 HTTPS 证书。
2. 启动 MySQL、Redis 和对象存储。
3. 执行数据库迁移。
4. 部署 Spring Boot 服务。
5. Nginx 反向代理到后端。
6. 将 API 域名配置到微信后台合法域名。
7. 配置日志、监控、备份和告警。

## 后台部署

运营后台和维护后台建议共用 `admin-web`，通过角色权限区分菜单。

| 模块 | 部署方式 |
| --- | --- |
| 前端静态资源 | Vite/Vue 构建后由 Nginx 托管 |
| 后台 API | 复用 Spring Boot `/api/admin` |
| 登录认证 | 管理员账号 + JWT + 强密码 |
| 权限 | `REVIEWER`、`OPERATOR`、`ADMIN`、`OPS` |

## 维护策略

| 项目 | 建议 |
| --- | --- |
| 数据库备份 | 每日自动备份，至少保留 7-30 天 |
| 日志 | API 日志、错误日志、管理员审计日志分开保存 |
| 监控 | API health、MySQL、Redis、磁盘、对象存储 |
| 风控 | 发布频率、消息频率、举报次数、敏感词命中 |
| 数据保留 | 聊天和举报数据设置保留期限，支持用户删除请求 |
| 版本发布 | 体验版验证后再正式发布 |
| 应急处理 | 支持快速下架商品、封禁用户、关闭发布入口 |

## MVP 验收标准

1. 买家可以浏览、搜索、收藏、咨询、发起购买或交换意向。
2. 卖家可以发布、编辑、下架、标记售出或交换完成。
3. 管理员可以审核商品、处理举报、冻结用户。
4. 小程序体验版可以跑通核心流程。
5. 后端具备健康检查、日志、备份和基础监控。
6. 用户协议、隐私保护指引、禁售清单和举报入口可访问。
