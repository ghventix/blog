
# Hugo Blog 项目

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

```
├── hugo.toml                 # 主配置文件（菜单、分类法等）
├── layouts/
│   ├── home.html            # 首页模板
│   ├── page.html            # 文章页面模板
│   ├── section.html         # 章节页面模板
│   └── _partials/
│       ├── header.html      # 头部导航
│       ├── menu-recursive.html  # 递归菜单渲染器
│       ├── sidebar.html     # 智能侧边栏
│       └── toc.html         # 目录组件
├── assets/
│   ├── css/main.css         # 主样式文件
│   └── js/navigation.js     # 移动端菜单交互
└── content/posts/           # 文章内容
```

## ⚙️ 核心配置

### 1. 导航菜单配置

在 `hugo.toml` 中配置多级菜单：

```toml
[menu]
  # 父级菜单
  [[menu.main]]
    identifier = "java"
    name = "Java"
    url = "#"
    weight = 30
    [menu.main.params]
      icon = "☕"

  # 子菜单
  [[menu.main]]
    identifier = "java-base"
    name = "Java基础语法"
    url = "/java/base/"
    parent = "java"
    weight = 31
    [menu.main.params]
      description = "变量、数据类型、控制结构"
      category = "基础知识"
```

### 2. 侧边栏配置

```toml
[params.sidebar]
  # 自定义侧边栏显示逻辑
  "posts/db" = "posts/blog"  # 访问db目录时显示blog目录文章
  "posts/dev" = ["posts/blog", "posts/tools"]  # 显示多个目录
```

### 3. 目录配置

```toml
[markup]
  [markup.tableOfContents]
    startLevel = 2
    endLevel = 4
    ordered = false
```

## 🎨 设计特点

- **原生CSS**：无外部框架依赖
- **响应式布局**：适配桌面、平板、移动端
- **现代化UI**：卡片式设计、平滑动画、悬停效果
- **性能优化**：使用 `requestAnimationFrame` 优化滚动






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

### 添加新菜单项
1. 在 `hugo.toml` 的 `[menu]` 部分添加配置
2. 使用 `parent` 属性创建子菜单
3. 通过 `category` 参数控制多列布局分组

### 自定义侧边栏
1. 在 `hugo.toml` 的 `[params.sidebar]` 部分添加路径映射
2. 支持单目录或多目录配置
3. 重启Hugo服务器使配置生效

## 📚 重要文件

- `hugo.toml` - 主配置文件（菜单、侧边栏、分类法）
- `layouts/_partials/menu-recursive.html` - 递归菜单渲染器
- `layouts/_partials/sidebar.html` - 智能侧边栏组件
- `assets/css/main.css` - 主样式文件
- `rules.md` - 项目开发规则和注意事项
- `navigation-config-guide.md` - 导航配置详细指南

## 🔧 维护

### 常见问题
1. **菜单不显示**：检查 `hugo.toml` 配置语法
2. **侧边栏异常**：确认文章路径和目录结构
3. **样式问题**：检查CSS文件加载和媒体查询

### 版本信息
- Hugo版本：v0.147.3
- 最后更新：2025-05-31