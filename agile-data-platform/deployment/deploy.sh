#!/bin/bash

echo "🚀 开始部署敏捷开发数据底座网站..."

# 配置变量
SERVER_USER="your-server-user"
SERVER_HOST="your-server-ip"
SERVER_PATH="/var/www/agile-data-platform"

# 构建项目
echo "📦 构建项目..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ 构建失败！"
    exit 1
fi

echo "✅ 构建成功"

# 传输文件到服务器
echo "📤 传输文件到服务器..."
rsync -avz --delete dist/ ${SERVER_USER}@${SERVER_HOST}:${SERVER_PATH}/

if [ $? -ne 0 ]; then
    echo "❌ 文件传输失败！"
    exit 1
fi

echo "✅ 文件传输成功"

# 重启PM2进程
echo "🔄 重启PM2进程..."
ssh ${SERVER_USER}@${SERVER_HOST} "cd ${SERVER_PATH} && pm2 restart agile-data-platform"

if [ $? -ne 0 ]; then
    echo "❌ PM2重启失败！"
    exit 1
fi

echo "✅ PM2重启成功"
echo "🎉 部署完成！"
echo "🌐 网站地址: http://www.dhis2.cn"