

## 侧边栏和目录功能实现

本项目为 Hugo 博客添加了侧边栏和目录功能，提供更好的导航体验：

### 主要功能

1. **左侧边栏**：显示当前目录下的文章列表
2. **右侧目录**：显示当前文章的标题结构
3. **固定定位**：侧边栏和目录不随内容滚动
4. **响应式设计**：自动适应不同屏幕尺寸
5. **原生CSS实现**：无需外部框架

## 实现细节

### 文件结构

```
layouts/
├── page.html                 # 修改后的文章页面布局
├── _partials/
│   ├── sidebar.html          # 侧边栏组件
│   └── toc.html              # 目录组件
assets/css/
└── main.css                  # 添加了侧边栏和目录样式
hugo.toml                     # 添加了目录配置
```

### 侧边栏逻辑

侧边栏会根据当前文章的路径智能显示内容：

- **子目录文章**（如 `posts/blog/article.md`）：显示同目录下的所有文章
- **根目录文章**（如 `posts/article.md`）：显示根目录文章和所有子目录

### 目录功能

- 自动生成 H2-H4 级别的标题目录
- 滚动时高亮当前阅读位置
- 点击目录项平滑滚动到对应位置
- 提供"回到顶部"按钮

### 响应式设计

- **桌面端**（>992px）：三栏布局（侧边栏-内容-目录）
- **平板端**（768px-992px）：垂直布局
- **移动端**（<768px）：完全垂直布局，优化间距

## 样式特点

### 视觉设计

- 卡片式设计，带有阴影效果
- 圆角边框，现代化外观
- 悬停效果和平滑过渡动画
- 当前项目高亮显示

### 滚动优化

- 自定义滚动条样式
- 固定高度，独立滚动
- 防止内容溢出

## 配置说明

### Hugo 配置

在 `hugo.toml` 中添加了目录配置：

```toml
[markup]
  [markup.tableOfContents]
    startLevel = 2  # 从 H2 开始
    endLevel = 4    # 到 H4 结束
    ordered = false # 使用无序列表
  [markup.goldmark]
    [markup.goldmark.renderer]
      unsafe = true # 允许原始 HTML
```

### 自定义选项

可以通过修改 CSS 变量来调整样式：

- 侧边栏宽度：修改 `.sidebar-left` 和 `.sidebar-right` 的 `width`
- 固定位置：调整 `top` 值以适应不同的头部高度
- 颜色主题：修改背景色和边框色

## 使用方法

1. 文章会自动应用新的布局
2. 侧边栏自动根据文章位置显示相关内容
3. 目录自动生成，无需手动配置
4. 在移动设备上自动适应布局

## 兼容性

- 支持所有现代浏览器
- 移动设备友好
- 不影响现有的主页和列表页布局
- 向后兼容，不破坏现有功能

## 技术实现

### HTML 结构

```html
<div class="article-layout">
    <aside class="sidebar-left"><!-- 侧边栏 --></aside>
    <article class="single-post"><!-- 主内容 --></article>
    <aside class="sidebar-right"><!-- 目录 --></aside>
</div>
```

### CSS 关键技术

- Flexbox 布局
- Sticky 定位
- CSS Grid（响应式）
- 自定义滚动条
- 媒体查询

### JavaScript 功能

- 目录高亮跟踪
- 平滑滚动
- 动态 ID 生成
- 性能优化（requestAnimationFrame）

## 维护说明

### 添加新功能

1. 修改对应的 partial 文件
2. 在 CSS 中添加相应样式
3. 测试响应式布局

### 样式调整

主要样式集中在 `assets/css/main.css` 的以下部分：

- `.article-layout` - 整体布局
- `.sidebar-left/.sidebar-right` - 侧边栏样式
- `.toc-nav` - 目录样式
- 媒体查询 - 响应式设计

### 故障排除

1. **侧边栏不显示文章**：检查文件路径和目录结构
2. **目录不生成**：确认文章中有 H2-H4 标题
3. **样式异常**：检查 CSS 文件是否正确加载
4. **响应式问题**：测试不同屏幕尺寸的媒体查询

## 性能优化

- 使用 `requestAnimationFrame` 优化滚动性能
- CSS 使用 `transform` 而非 `top/left` 进行动画
- 最小化 DOM 查询
- 合理的防抖处理

这个实现提供了完整的导航体验，同时保持了代码的简洁性和可维护性。








---



## 智能侧边栏配置指南

新的侧边栏系统提供了智能的默认行为和灵活的自定义配置选项：

### 默认行为

1. **子目录文章**：当访问 `posts/blog/mac.md` 时，侧边栏自动显示 `posts/blog/` 目录下的所有文章
2. **数据库文章**：当访问 `posts/db/mysql.md` 时，侧边栏自动显示 `posts/db/` 目录下的所有文章
3. **根目录文章**：当访问 `posts/article.md` 时，侧边栏显示根目录下的文章

### 自定义配置

通过 `hugo.toml` 中的 `[params.sidebar]` 配置，可以覆盖默认行为。

## 配置语法

在 `hugo.toml` 文件中添加：

```toml
[params.sidebar]
  # 基本语法：路径前缀 = 目标目录
  "路径前缀" = "目标目录"
  
  # 多目录显示：路径前缀 = [目录1, 目录2, ...]
  "路径前缀" = ["目录1", "目录2"]
```

## 配置示例

### 示例 1：重定向目录

```toml
[params.sidebar]
  # 当访问 db 目录的文章时，显示 blog 目录的文章
  "posts/db" = "posts/blog"
```

**效果**：访问 `/posts/db/mysql/` 时，侧边栏显示 `posts/blog/` 目录下的文章。

### 示例 2：显示多个目录

```toml
[params.sidebar]
  # 当访问 db 目录时，同时显示 blog 和 db 目录的文章
  "posts/db" = ["posts/blog", "posts/db"]
```

**效果**：访问 `/posts/db/mysql/` 时，侧边栏显示两个部分：
- blog 目录的文章
- db 目录的文章

### 示例 3：特殊路径配置

```toml
[params.sidebar]
  # 为特定文章配置特殊的侧边栏
  "posts/special-article" = ["posts/blog", "posts/db", "posts"]
```

**效果**：访问 `/posts/special-article/` 时，侧边栏显示三个部分：
- blog 目录的文章
- db 目录的文章  
- 根目录的文章

### 示例 4：根目录重定向

```toml
[params.sidebar]
  # 当访问根目录文章时，显示指定目录的内容
  "posts/hello-hugo" = "posts/blog"
```

**效果**：访问 `/posts/hello-hugo/` 时，侧边栏显示 `posts/blog/` 目录的文章。

## 路径匹配规则

1. **前缀匹配**：配置使用前缀匹配，`"posts/blog"` 会匹配所有以 `posts/blog` 开头的路径
2. **优先级**：更具体的路径配置优先级更高
3. **精确匹配**：可以为特定文章配置专门的侧边栏

### 匹配示例

```toml
[params.sidebar]
  "posts/blog" = "posts/db"           # 匹配 posts/blog/* 
  "posts/blog/special" = "posts/blog" # 匹配 posts/blog/special/*，优先级更高
```

## 目标目录语法

### 单个目录

```toml
"posts/db" = "posts/blog"
```

### 多个目录

```toml
"posts/db" = ["posts/blog", "posts/db"]
```

### 根目录

```toml
"posts/some-path" = "posts"  # 显示根目录文章
```

## 实际使用场景

### 场景 1：技术文档整合

```toml
[params.sidebar]
  # 将数据库相关文章的侧边栏显示为开发相关的所有内容
  "posts/db" = ["posts/blog", "posts/dev", "posts/tools"]
```

### 场景 2：系列文章

```toml
[params.sidebar]
  # 为教程系列配置统一的侧边栏
  "posts/tutorial" = ["posts/tutorial", "posts/examples"]
```

### 场景 3：主题分类

```toml
[params.sidebar]
  # 按主题重新组织内容
  "posts/frontend" = ["posts/html", "posts/css", "posts/js"]
  "posts/backend" = ["posts/go", "posts/python", "posts/db"]
```

## 调试和验证

### 检查配置是否生效

1. 修改 `hugo.toml` 配置
2. 重启 Hugo 服务器（`Ctrl+C` 然后重新运行 `hugo server`）
3. 访问对应的文章页面
4. 观察侧边栏内容是否按配置显示

### 常见问题

1. **配置不生效**：确保重启了 Hugo 服务器
2. **路径不匹配**：检查路径是否正确，注意大小写
3. **目录不存在**：确保目标目录中有文章存在

## 高级用法

### 动态配置

可以根据不同的环境使用不同的配置：

```toml
[params.sidebar]
  # 开发环境显示所有内容
  "posts/dev" = ["posts/blog", "posts/db", "posts/tools"]

# 生产环境可以有不同的配置
```