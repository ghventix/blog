---
title: "调试 Git 信息显示问题"
date: 2024-12-14T19:00:00+08:00
months: ["2024-12"]
draft: false
categories: ["调试"]
tags: ["Debug", "Git", "Hugo"]
---

这个页面用于调试 Git 信息显示问题。

## 调试信息

让我们检查一下当前页面的时间信息：

- **发布日期**: {{ .Date }}
- **发布日期格式化**: {{ .Date.Format "2006-01-02" }}
- **Lastmod**: {{ .Lastmod }}
- **Lastmod格式化**: {{ .Lastmod.Format "2006-01-02" }}
- **GitInfo存在**: {{ if .GitInfo }}是{{ else }}否{{ end }}
{{ if .GitInfo }}
- **Git作者日期**: {{ .GitInfo.AuthorDate }}
- **Git作者日期格式化**: {{ .GitInfo.AuthorDate.Format "2006-01-02" }}
- **Git提交哈希**: {{ .GitInfo.Hash }}
- **Git作者**: {{ .GitInfo.AuthorName }}
{{ end }}

## 条件检查

- **日期是否相等**: {{ if eq (.Date.Format "2006-01-02") (.Lastmod.Format "2006-01-02") }}是{{ else }}否{{ end }}
{{ if .GitInfo }}
- **Git日期与发布日期是否相等**: {{ if eq (.Date.Format "2006-01-02") (.GitInfo.AuthorDate.Format "2006-01-02") }}是{{ else }}否{{ end }}
{{ end }}

## 显示逻辑测试

当前的显示条件是：
1. 存在 lastmod 时间
2. lastmod 的日期与发布日期不同

这可能导致以下情况不显示更新时间：
- 文章在同一天创建和修改
- Git 信息不存在
- 时间格式问题

## 测试内容

这个文件将用于测试不同的时间显示情况。
