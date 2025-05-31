
基于Hugo的现代化博客系统，采用原生CSS实现，支持多级导航、智能侧边栏和响应式设计。

## 🚀 主要特性

### 导航系统
- **Hugo原生菜单系统**：使用 `hugo.toml` 配置多级下拉菜单
- **递归模板渲染**：自动生成多列网格布局下拉菜单
- **响应式设计**：桌面端下拉菜单，移动端汉堡菜单

### 侧边栏系统
- **智能显示**：根据文章路径自动显示相关文章
- **可配置**：支持通过 `hugo.toml` 自定义显示逻辑
- **多目录支持**：可同时显示多个目录的文章

### 文章功能
- **固定目录**：右侧TOC目录，滚动高亮当前位置
- **三栏布局**：左侧边栏 + 主内容 + 右侧目录
- **月份归档**：支持按月份分类文章

## 📁 项目结构


## ⚙️ 核心配置

### 1. 混合配置策略

采用根目录配置 + 模块化菜单的混合策略：

#### 根目录配置 - hugo.toml
```toml
baseURL = "http://localhost:1313/"
languageCode = "zh-cn"
title = "KB And Blog"

[params]
  description = "一个记录学习、分享经验的个人博客和知识库。"
  github = "https://github.com/ghventix"
  [params.sidebar]
    "posts/db" = "posts/blog"

[taxonomies]
  category = "categories"
  tag = "tags"
  month = "months"
```







## 🛠️ 技术实现

### 导航系统
- **递归模板**：`layouts/_partials/menu-recursive.html` 实现多级菜单渲染
- **分类分组**：使用 `category` 参数自动生成多列布局
- **Hugo原生API**：使用 `.HasChildren` 和 `.Children` 处理层级关系

### 侧边栏系统
- **智能匹配**：根据文章路径自动显示相关内容
- **前缀匹配**：支持路径前缀配置，优先级从具体到通用
- **多目录支持**：可配置显示多个目录的文章

### 响应式设计
- **桌面端**（>992px）：三栏布局（侧边栏-内容-目录）
- **移动端**（<768px）：垂直布局，汉堡菜单

## 📝 使用说明

### 启动项目
```bash
hugo server --bind 0.0.0.0 --port 1313
```



### 版本信息
- Hugo版本：v0.147.3
- 最后更新：2025-05-31