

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
