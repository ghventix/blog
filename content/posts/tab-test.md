---
title: "Tab 功能测试"
date: 2024-12-14T17:30:00+08:00
months: ["2024-12"]
draft: false
categories: ["测试"]
tags: ["Tab", "测试"]
---

这是一个简单的 Tab 功能测试页面。

## 基本 Tab 测试

{{< tab titles="苹果,香蕉" active="0" >}}
苹果是一种营养丰富的水果。

**特点：**
- 富含维生素C
- 含有膳食纤维
- 抗氧化物质丰富

---

香蕉是热带水果之王。

**特点：**
- 高钾含量
- 易于消化
- 天然糖分
{{< /tab >}}

## CodeTab 测试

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

## 多语言代码测试

{{< codetab languages="JavaScript,Python" active="0" >}}
```javascript
function hello() {
    console.log("Hello World!");
}
```
---
```python
def hello():
    print("Hello World!")
```
{{< /codetab >}}

测试完成！
