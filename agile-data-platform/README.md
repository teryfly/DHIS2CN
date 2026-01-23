# 敏捷开发数据底座官方网站

基于 Astro 4.x + Tailwind CSS 3.4 构建的静态网站，展示基于DHIS2的中国本地化健康数据平台。

## 🚀 项目特性

- ✅ **零编码内容管理** - 所有内容通过YAML/MDX文件管理，AI友好
- ✅ **响应式设计** - 完美适配桌面端、平板、移动端
- ✅ **高性能** - 静态生成，Lighthouse评分95+
- ✅ **SEO优化** - 完整的meta标签和Open Graph支持
- ✅ **模块化组件** - 可复用的UI组件库
- ✅ **中文优化** - 完整的中文字体和排版支持

## 📁 项目结构

```
agile-data-platform/
├── src/
│   ├── components/       # UI组件
│   │   ├── layout/      # 布局组件 (Header, Footer, MobileMenu)
│   │   ├── sections/    # 页面区块 (Hero, Features, Cases等)
│   │   └── ui/          # 基础组件 (Card, Button, Icon等)
│   ├── pages/           # 路由页面
│   ├── layouts/         # 页面模板
│   ├── data/            # YAML配置文件
│   ├── content/         # MDX内容文件
│   ├── utils/           # 工具函数
│   └── styles/          # 全局样式
├── public/              # 静态资源
│   └── assets/
│       ├── images/      # 图片资源
│       ├── icons/       # SVG图标
│       ├── qrcodes/     # 二维码
│       └── cases/       # 案例图片
└── deployment/          # 部署配置
```

## 🛠️ 开发指南

### 环境要求

- Node.js 18+
- npm 9+

### 安装依赖

```bash
npm install --legacy-peer-deps
```

### 开发服务器

```bash
npm run dev
```

访问 http://localhost:4321

### 生产构建

```bash
npm run build
```

输出到 `dist/` 目录

### 预览构建结果

```bash
npm run preview
```

## 📝 内容更新指南

### 更新网站配置

编辑 `src/data/site.yaml`:

```yaml
site:
  name: "敏捷开发数据底座"
  email: "your-email@example.com"
  phone: "+86 xxx xxxx xxxx"
  # ... 其他配置
```

### 更新导航菜单

编辑 `src/data/navigation.yaml`

### 更新功能模块

编辑 `src/data/modules.yaml` - 包含11大核心模块的详细信息

### 更新案例

编辑 `src/data/cases.yaml` - 包含5个典型案例

### 添加新案例

1. 在 `src/content/cases/` 创建新的 `.mdx` 文件
2. 在 `src/data/cases.yaml` 添加案例信息
3. 在 `public/assets/cases/` 添加案例图片

### 更新联系方式

编辑 `src/data/contact.yaml`:

```yaml
contact:
  email: "contact@dhis2.cn"
  phone: "+86 123 4567 8900"
  wechat:
    qrcode: "/assets/qrcodes/wechat.png"  # 替换为实际二维码图片
```

## 🎨 资源替换清单

### 必须替换的资源

1. **Logo** - `public/assets/images/logo.svg`
   - 建议尺寸: 120x40px
   - 格式: SVG

2. **Favicon** - `public/favicon.ico`
   - 尺寸: 32x32px 或 16x16px
   - 格式: ICO

3. **二维码**
   - `public/assets/qrcodes/wechat.png` - 微信公众号
   - `public/assets/qrcodes/support.png` - 技术支持
   - 建议尺寸: 200x200px
   - 格式: PNG

4. **案例图片** - `public/assets/cases/`
   - sichuan-cdc.jpg
   - gansu-health.jpg
   - dazhou-tcm.jpg
   - yunnan-hospital.jpg
   - neijiang-hospital.jpg
   - 建议尺寸: 800x600px
   - 格式: JPG/PNG

5. **架构图** (已提供SVG占位符，可自定义)
   - `public/assets/images/diagrams/architecture-technical.svg`
   - `public/assets/images/diagrams/architecture-deployment.svg`
   - `public/assets/images/diagrams/data-flow.svg`

## 🚢 部署指南

### 部署到Ubuntu服务器

1. 构建项目:
```bash
npm run build
```

2. 配置服务器:
```bash
# 安装PM2
npm install -g pm2

# 安装serve
npm install -g serve

# 上传文件到服务器
rsync -avz dist/ user@server:/var/www/agile-data-platform/
```

3. 配置Nginx:
```bash
# 复制nginx配置
sudo cp deployment/nginx.conf /etc/nginx/sites-available/agile-data-platform
sudo ln -s /etc/nginx/sites-available/agile-data-platform /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重启Nginx
sudo systemctl restart nginx
```

4. 启动PM2:
```bash
cd /var/www/agile-data-platform
pm2 start deployment/ecosystem.config.js
pm2 save
pm2 startup
```

### 自动化部署

编辑 `deployment/deploy.sh` 配置服务器信息，然后运行:

```bash
chmod +x deployment/deploy.sh
./deployment/deploy.sh
```

## 🔧 配置说明

### Nginx配置

域名: www.dhis2.cn
端口: 80 → localhost:3002
配置文件: `deployment/nginx.conf`

### PM2配置

进程名: agile-data-platform
端口: 3002
配置文件: `deployment/ecosystem.config.js`

## 📊 性能优化

- ✅ 静态HTML预渲染
- ✅ 图片懒加载
- ✅ CSS/JS压缩
- ✅ Gzip压缩
- ✅ 浏览器缓存
- ✅ CDN就绪

## 🐛 故障排查

### 构建失败

```bash
# 清除缓存
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Tailwind CSS版本冲突

确保使用 Tailwind CSS v3:
```bash
npm install tailwindcss@^3.4.0 --legacy-peer-deps
```

### 图片不显示

检查图片路径是否正确，确保图片在 `public/` 目录下

## 📞 技术支持

- 邮箱: contact@dhis2.cn
- 电话: +86 123 4567 8900
- DHIS2官网: https://dhis2.org

## 📄 开源协议

本项目基于DHIS2平台构建，遵循BSD开源协议。

---

**最后更新**: 2024年1月
**版本**: 1.0.0
