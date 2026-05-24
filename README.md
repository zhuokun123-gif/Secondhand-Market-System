# Secondhand-Market-System

# Reading Second-hand Market System

## 项目描述
Secondhand-Market-System 是一个面向雷丁大学校园用户（主要为中国留学生及华人群体）**的二手交易平台，支持 Web 端与微信小程序双端访问，致力于提供一个安全、便捷的本地化闲置物品交易环境。

系统主要包含以下功能模块：

用户注册与登录（账号体系 / 会话管理）
商品发布（图片、描述、价格、分类）
商品搜索（关键词 / 分类筛选）
卖家联系（站内沟通 / 联系方式展示）
商品分类管理
微信小程序端支持
Web 平台访问

## 系统架构
Secondhand-Market-System
│
├── frontend-web        # Web 前端（HTML / CSS / JavaScript）
├── mini-program        # 微信小程序端
├── backend             # 后端服务（Spring Boot / REST APIs）
├── database            # 数据库设计与脚本（MySQL）
└── docs                # 项目文档

##  技术栈
##  前端（Frontend）
HTML5
CSS3
JavaScript (ES6+)
Vue.js（可扩展/部分模块）
CMS 页面结构设计经验
##  后端（Backend）
Java / Spring Boot
RESTful API 设计
Redis（缓存 / 会话管理）
MySQL（关系型数据库）
JSON 数据交互
🗄 数据库（Database）
MySQL
表设计：用户表 / 商品表 / 分类表 / 消息表
## 小程序端
微信小程序原生开发
接口对接 REST API

##  核心模块设计
1️⃣ 用户系统
用户注册 / 登录
Token 或 Session 鉴权
用户信息管理
2️⃣ 商品系统
商品发布（标题 / 描述 / 图片 / 价格）
商品编辑与删除
分类管理
3️⃣ 搜索系统
关键词搜索
分类筛选
基于 MySQL 查询优化
4️⃣ 通信模块（基础）
卖家联系方式展示
后续可扩展站内聊天系统

##  设计亮点
📌 双端系统（Web + 小程序）
📌 RESTful API 解耦前后端
📌 适合校园/本地化交易场景
📌 可扩展 CMS 后台管理系统
📌 支持 Redis 提升性能（缓存/登录态）
