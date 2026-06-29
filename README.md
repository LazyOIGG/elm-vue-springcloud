# 饿了么外卖系统 - 前端项目

基于 Vue 3 + Element Plus + Vite 构建的外卖点餐系统前端，配合 Spring Cloud 微服务后端使用。

## 🚀 技术栈

- **前端框架：** Vue 3 (Composition API)
- **UI 组件库：** Element Plus
- **路由管理：** Vue Router 4
- **HTTP 请求：** Axios
- **构建工具：** Vite
- **CSS 框架：** UnoCSS
- **图标库：** @element-plus/icons-vue

## 📁 项目结构

```
elm-vue-springcloud/
├── public/                    # 静态资源
├── src/
│   ├── api/                   # API 接口模块
│   │   ├── index.js          # 统一导出
│   │   ├── business.js       # 商家相关接口
│   │   ├── cart.js           # 购物车接口
│   │   ├── order.js          # 订单接口
│   │   ├── address.js        # 地址接口
│   │   └── user.js           # 用户接口
│   ├── assets/               # 静态资源（图片等）
│   │   └── img/              # 图片资源
│   ├── components/           # 公共组件
│   │   └── Footer.vue        # 底部导航栏
│   ├── composables/          # 组合式函数
│   │   ├── useCart.js        # 购物车逻辑
│   │   ├── useUser.js        # 用户逻辑
│   │   └── useOrder.js       # 订单逻辑
│   ├── router/               # 路由配置
│   │   └── index.js
│   ├── utils/                # 工具函数
│   │   ├── request.js        # Axios 封装
│   │   ├── storage.js        # 本地存储工具
│   │   └── format.js         # 格式化工具
│   ├── views/                # 页面组件
│   │   ├── Index.vue         # 首页
│   │   ├── Discover.vue      # 发现页
│   │   ├── BusinessList.vue  # 商家列表
│   │   ├── BusinessInfo.vue  # 商家详情
│   │   ├── Orders.vue        # 确认订单
│   │   ├── OrderList.vue     # 订单列表
│   │   ├── Payment.vue       # 支付页面
│   │   ├── Profile.vue       # 个人中心
│   │   ├── Login.vue         # 登录页面
│   │   ├── Register.vue      # 注册页面
│   │   ├── UserAddress.vue   # 地址管理
│   │   ├── AddUserAddress.vue    # 新增地址
│   │   ├── EditUserAddress.vue   # 编辑地址
│   │   └── FallBack.vue      # 降级页面
│   ├── App.vue               # 根组件
│   └── main.js               # 入口文件
├── .vscode/                  # VS Code 配置
├── index.html                # HTML 入口
├── package.json              # 项目配置
├── vite.config.js            # Vite 配置
└── README.md                 # 项目说明
```

## 🛠️ 快速开始

### 环境要求

- Node.js >= 20.19.0 或 >= 22.12.0
- npm 或 yarn 或 pnpm

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:8086

> 当前端口由 `vite.config.js` 中的 `server.port = 8086` 指定；如果端口被占用，可在该文件中修改。

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 🔧 配置说明

### API 配置

编辑 `src/utils/request.js` 修改后端服务地址：

```javascript
const request = axios.create({
  baseURL: 'http://localhost:9000',  // Spring Cloud 网关地址
  timeout: 10000
})
```

### 后端服务端口说明

| 服务               | 端口    | 说明     |
|------------------|-------|--------|
| Gateway          | 9000 | API 网关 |
| Service_Business | 11000-11002 | 商家服务集群   |
| Service_Cart     | 12000-12002 | 购物车服务集群  |
| Service_Order    | 13000-13002 | 订单服务集群   |
| Service_User     | 14000-14002 | 用户服务集群   |

## 📱 功能模块

### 1. 首页
- 定位显示
- 搜索功能
- 分类导航（10个分类）
- 品质套餐横幅
- 超级会员横幅
- 附近商家列表

### 2. 发现页
- 全部商家展示
- 商家搜索（支持关键词搜索、热门搜索标签）

### 3. 商家详情
- 商家信息展示
- 菜品列表
- 购物车功能（添加/删除/修改数量）
- 实时价格计算
- 去结算功能

### 4. 订单功能
- 确认订单页面
- 选择收货地址
- 订单列表（待支付/已完成）
- 订单明细查看
- 支付功能

### 5. 个人中心
- 用户信息展示
- 订单统计
- 订单列表入口
- 地址管理入口
- 退出登录

### 6. 地址管理
- 地址列表
- 新增地址
- 编辑地址
- 删除地址
- 从确认订单页选择收货地址

### 7. 用户认证
- 用户登录
- 用户注册
- Token 管理

## 🔌 API 接口

### 商家相关
- `POST /BusinessController/listBusinessByOrderTypeId` - 按分类查商家
- `POST /BusinessController/getBusinessById` - 查商家详情
- `POST /FoodController/listFoodByBusinessId` - 查商家食品列表
- `POST /FoodController/getFoodById` - 查食品详情

### 购物车相关
- `POST /CartController/listCart` - 查询购物车
- `POST /CartController/saveCart` - 添加购物车
- `PUT /CartController/updateCart` - 更新购物车
- `DELETE /CartController/removeCart` - 删除购物车项
- `POST /CartController/clearCart` - 清空指定商家的购物车

### 订单相关
- `POST /OrdersController/createOrders` - 创建订单
- `POST /OrdersController/createBatchOrders` - 批量创建订单
- `POST /OrdersController/getOrdersById` - 订单详情（含明细）
- `POST /OrdersController/getOrdersByIdSimple` - 查询基础订单信息
- `POST /OrdersController/listOrdersByUserId` - 用户订单列表
- `POST /OrdersController/findOrdersByUserAndState` - 按状态查询订单
- `POST /OrdersController/findOrderHistory` - 查询历史订单
- `POST /OrdersController/payOrders` - 支付订单

### 地址相关
- `POST /DeliveryAddressController/saveDeliveryAddress` - 新增地址
- `POST /DeliveryAddressController/getDeliveryAddressById` - 地址详情
- `POST /DeliveryAddressController/listDeliveryAddressByUserId` - 用户地址列表
- `PUT /DeliveryAddressController/updateDeliveryAddress` - 更新地址
- `DELETE /DeliveryAddressController/removeDeliveryAddress` - 删除地址

### 用户相关
- `POST /UserController/getUserByIdByPass` - 用户登录
- `POST /UserController/saveUser` - 用户注册
- `POST /UserController/getUserById` - 检查用户是否存在

## 🎨 页面路由

| 路径                 | 页面              | 说明      |
|--------------------|-----------------|---------|
| `/`                | Index           | 首页（重定向） |
| `/index`           | Index           | 首页      |
| `/discover`        | Discover        | 发现页     |
| `/cart`            | CartList        | 购物车列表   |
| `/businessList`    | BusinessList    | 商家列表    |
| `/businessInfo`    | BusinessInfo    | 商家详情    |
| `/orders`          | Orders          | 确认订单    |
| `/orderList`       | OrderList       | 订单列表    |
| `/payment`         | Payment         | 支付页面    |
| `/profile`         | Profile         | 个人中心    |
| `/login`           | Login           | 登录页面    |
| `/register`        | Register        | 注册页面    |
| `/userAddress`     | UserAddress     | 地址管理    |
| `/addUserAddress`  | AddUserAddress  | 新增地址    |
| `/editUserAddress` | EditUserAddress | 编辑地址    |
| `/fallback`        | FallBack        | 降级页面    |

## 📦 依赖说明

### 生产依赖
- `vue` - Vue 3 核心
- `vue-router` - 路由管理
- `element-plus` - UI 组件库
- `@element-plus/icons-vue` - 图标库
- `axios` - HTTP 客户端
- `qs` - 查询字符串处理

### 开发依赖
- `vite` - 构建工具
- `@vitejs/plugin-vue` - Vue 插件
- `unocss` - 原子化 CSS
- `@unocss/reset` - CSS 重置
- `vite-plugin-vue-devtools` - Vue 开发者工具

## 🔐 认证机制

- 登录成功后，后端返回 Token
- Token 存储在 `sessionStorage`
- 请求拦截器自动添加 `Authorization` 头
- 401 错误自动跳转登录页

## 💡 开发说明

### 添加新页面
1. 在 `src/views/` 创建 Vue 组件
2. 在 `src/router/index.js` 添加路由配置
3. 如需 API，在 `src/api/` 添加接口

### 添加新 API
1. 在 `src/api/` 目录创建或编辑接口文件
2. 使用 `request` 对象发送请求
3. 在 `src/api/index.js` 中统一导出

### 样式说明
- 使用 UnoCSS 原子化类名
- 支持响应式设计（vw 单位适配移动端）
- Element Plus 组件样式可通过深度选择器覆盖

## 🐛 常见问题

### 1. 页面空白
- 检查后端服务是否启动
- 检查 API 地址配置是否正确
- 查看浏览器控制台错误信息

### 2. 接口 404
- 检查网关路由配置
- 确认服务已注册到 Eureka
- 检查接口路径是否正确

### 3. 登录失败
- 检查用户服务是否正常
- 确认数据库连接正常
- 查看后端日志

## 📝 更新日志

### 2026-06-21
- ✅ 修复后端订单详情无法显示商家信息和商品明细的问题
- ✅ 修复后端新增地址服务返回值不匹配的问题
- ✅ 统一所有页面顶栏风格（三栏布局：返回按钮-标题-操作区）
- ✅ 为发现页和商家列表页添加搜索对话框功能
- ✅ 修复订单页面无法显示订单信息的问题
- ✅ 修复订单页面空状态样式问题
- ✅ 统一所有页面使用 API 模块
- ✅ 修复购物车相关接口调用问题
- ✅ 修复地址管理相关接口调用问题
- ✅ 添加 README 文档

### 2026-06-18
- ✅ 统一页面容器样式
- ✅ 完善前端功能

## 📄 许可证

MIT License

## 👥 贡献者

- LazyOIGG

## 🔗 相关项目

- 后端项目：`E:\Code\Service\Elm_SpringCloud`

---

**注意：** 使用本项目前，请确保后端 Spring Cloud 微服务项目已正确启动并注册到 Eureka。
