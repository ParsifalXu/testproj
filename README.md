# 简单登录网站

一个使用Firebase身份验证的最简单登录网站。

## 功能特性

- 用户注册
- 用户登录
- 用户退出登录
- 简洁美观的界面
- 响应式设计

## 设置说明

1. **创建Firebase项目**：
   - 访问 [Firebase Console](https://console.firebase.google.com/)
   - 点击"添加项目"
   - 输入项目名称并完成设置

2. **配置Authentication**：
   - 在项目控制台中，点击左侧菜单的"Authentication"
   - 点击"开始使用"
   - 在"Sign-in method"标签页中，启用"电子邮件地址/密码"

3. **获取配置信息**：
   - 在项目设置中找到"您的应用"部分
   - 点击"配置"图标（齿轮图标）
   - 复制Firebase配置对象

4. **更新配置**：
   - 打开 `app.js` 文件
   - 将 `firebaseConfig` 对象中的占位符替换为你的实际配置：

```javascript
const firebaseConfig = {
    apiKey: "your-actual-api-key",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "your-messaging-sender-id",
    appId: "your-app-id"
};
```

## 使用方法

1. 用浏览器打开 `index.html`
2. 首次使用请点击"注册"创建账户
3. 输入邮箱和密码（至少6位）
4. 注册成功后会自动登录
5. 之后可以使用注册的账户登录

## 文件结构

```
.
├── index.html      # 主页面
├── style.css       # 样式文件
├── app.js          # JavaScript逻辑
└── README.md       # 说明文档
```

## 注意事项

- 密码至少需要6位字符
- 确保网络连接正常
- 如果在本地测试，建议使用简单的HTTP服务器运行