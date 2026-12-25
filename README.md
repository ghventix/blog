
### 开发环境安装

```bash
cd /tmp

wget https://github.com/gohugoio/hugo/releases/download/v0.168.0/hugo_extended_0.168.0_linux-amd64.deb

sudo dpkg -i hugo_extended_0.168.0_linux-amd64.deb
```

验证安装是否成功：
```bash
hugo version
which -a hugo
```



###  新增内容并启动项目

```bash
hugo new content posts/hello-world.md

hugo mod graph

hugo server -D
```

Hugo文档：[Explanation of commands](https://gohugo.io/getting-started/quick-start/#explanation-of-commands)

---

目录和标签：

配置文件：
```toml
[taxonomies]
  category = "categories"
  tag = "tags"
```

博客文件使用 (`.md`) 示例：

```
---
date: 2022-09-09
title:  Github图床搭建

categories:
  - notwork
tags:
  - Github
  - Cloudflare
  - PicGo
  - 图床
---
```

### Front Matter