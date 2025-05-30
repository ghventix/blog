# Hugo Blog 项目开发规则

## Hugo 版本相关

### Hugo v0.146.0 模板系统变更
- **重要**：Hugo v0.146.0 完全重构了模板系统
- `layouts/_default/` 目录已移除，所有文件移至 `layouts/` 根目录
- `layouts/partials/` → `layouts/_partials/`
- `layouts/shortcodes/` → `layouts/_shortcodes/`

### 模板文件命名规则
- `taxonomy.html` - 分类法列表页面（如 `/categories/`）
- `term.html` - 具体分类页面（如 `/categories/mysql/`）
- `home.html` - 首页（不再使用 `index.html`）
- `section.html` - 章节页面
- `single.html` - 单页文章

---
*最后更新：2025-05-31*
*Hugo版本：v0.147.3*
