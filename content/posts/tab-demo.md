---
title: "Tab 和 CodeTab 功能演示"
date: 2024-12-14T17:00:00+08:00
months: ["2024-12"]
draft: false
categories: ["功能演示"]
tags: ["Tab", "CodeTab", "Shortcode", "演示"]
star: true
---

这篇文章演示了新实现的 Tab 和 CodeTab 标签页功能，用于更好地组织和展示内容。

## 功能特性

### 🎯 **Tab 标签页**
- 支持多个内容面板切换
- 美观的渐变设计
- 响应式布局
- 键盘导航支持
- 触摸滑动支持（移动端）

### 💻 **CodeTab 代码标签页**
- 专为代码展示设计
- 支持多种编程语言
- 与代码高亮完美集成
- 统一的代码块样式

## Tab 标签页演示

### 基本用法

{{< tab titles="apple,banana" active="0" >}}
Apple

苹果是一种营养丰富的水果，含有丰富的维生素和纤维。

**营养价值：**
- 维生素 C
- 膳食纤维
- 抗氧化物质

---

Banana

香蕉是一种热带水果，富含钾元素和维生素 B6。

**特点：**
- 高钾含量
- 易消化
- 天然糖分
{{< /tab >}}

### 多标签页示例

{{< tab titles="概述,安装,配置,使用" active="0" >}}
## 项目概述

这是一个功能强大的标签页组件，支持多种内容类型的展示。

**主要特性：**
- 简单易用
- 高度可定制
- 响应式设计

---

## 安装步骤

1. 下载组件文件
2. 复制到项目目录
3. 引入必要的 CSS 和 JS 文件

```bash
npm install tab-component
```

---

## 配置选项

可以通过以下参数进行配置：

| 参数 | 说明 | 默认值 |
|------|------|--------|
| `titles` | 标签页标题列表 | 必需 |
| `active` | 默认激活的标签页 | `0` |
| `id` | 组件唯一标识 | 自动生成 |

---

## 使用方法

使用方法示例：

```
第一个标签页的内容
---
第二个标签页的内容
---
第三个标签页的内容
```
{{< /tab >}}

## CodeTab 代码标签页演示

### 安装 VuePress

{{< codetab languages="npm,yarn,pnpm" active="0" >}}
```bash
npm i -D vuepress
```
---
```bash
yarn add -D vuepress
```
---
```bash
pnpm add -D vuepress
```
{{< /codetab >}}

### 多语言代码示例

{{< codetab languages="JavaScript,Python,Go,Rust" active="0" >}}
```javascript
// JavaScript 示例
function greet(name) {
    return `Hello, ${name}!`;
}

console.log(greet('World'));
```
---
```python
# Python 示例
def greet(name):
    return f"Hello, {name}!"

print(greet('World'))
```
---
```go
// Go 示例
package main

import "fmt"

func greet(name string) string {
    return fmt.Sprintf("Hello, %s!", name)
}

func main() {
    fmt.Println(greet("World"))
}
```
---
```rust
// Rust 示例
fn greet(name: &str) -> String {
    format!("Hello, {}!", name)
}

fn main() {
    println!("{}", greet("World"));
}
```
{{< /codetab >}}

### Docker 配置示例

{{< codetab languages="Dockerfile,docker-compose.yml,kubernetes.yaml" active="0" >}}
```dockerfile
FROM node:16-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```
---
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    volumes:
      - ./data:/app/data
```
---
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: app-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
      - name: app
        image: myapp:latest
        ports:
        - containerPort: 3000
```
{{< /codetab >}}

## 使用语法

### Tab 标签页语法

```markdown
{{</* tab titles="标题1,标题2,标题3" active="0" id="unique-id" */>}}
第一个标签页的内容

支持 **Markdown** 格式
---
第二个标签页的内容

- 支持列表
- 支持链接
- 支持各种元素
---
第三个标签页的内容

> 支持引用块等复杂内容
{{</* /tab */>}}
```

### CodeTab 代码标签页语法

```markdown
{{</* codetab languages="语言1,语言2,语言3" active="0" id="unique-id" */>}}

\```语言1
代码内容1
\```
---
\```语言2
代码内容2
\```
---
\```语言3
代码内容3
\```
{{</* /codetab */>}}
```

### 参数说明

| 参数 | 适用组件 | 说明 | 默认值 | 必需 |
|------|----------|------|--------|------|
| `titles` | Tab | 标签页标题，用逗号分隔 | - | 是 |
| `languages` | CodeTab | 编程语言名称，用逗号分隔 | - | 是 |
| `active` | 两者 | 默认激活的标签页索引 | `0` | 否 |
| `id` | 两者 | 组件唯一标识符 | 自动生成 | 否 |

## 交互功能

### 🖱️ **鼠标操作**
- 点击标签页切换内容
- 悬停效果提供视觉反馈

### ⌨️ **键盘导航**
- `←/→` 箭头键：切换标签页
- `Home/End` 键：跳转到第一个/最后一个标签页
- `Tab` 键：焦点导航

### 📱 **触摸操作**
- 左右滑动切换标签页（移动端）
- 响应式布局适配各种屏幕

## 技术实现

### 特性
- 🎨 **美观设计**: 现代化的渐变背景和过渡动画
- 📱 **响应式**: 完美适配桌面端和移动端
- ♿ **无障碍**: 支持键盘导航和屏幕阅读器
- 🚀 **高性能**: 轻量级实现，快速加载
- 🔧 **易扩展**: 模块化设计，易于定制

### 技术栈
- **Hugo Shortcodes**: 模板系统
- **CSS3**: 渐变、动画、响应式布局
- **JavaScript**: 交互逻辑、键盘导航、触摸支持
- **Markdown**: 内容渲染支持

这个 Tab 系统为您的 Hugo 博客提供了强大而美观的内容组织功能！
