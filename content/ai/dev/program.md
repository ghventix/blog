---
date: 2023-04-19
title: AI编程工具及APIKEY
weight: 99
summary: AI编程工具介绍，如Cursor、Trae、Cline, Rovo dev agent, Windsurf, Claude Code, Augment
---

## AI编程工具

### Cursor

Cursor官网：https://www.cursor.com/

Cursor重置工具：https://github.com/yuaotian/go-cursor-help

Cursor试用方案：
  - 重置工具使用文档：https://github.com/yuaotian/go-cursor-help/blob/master/README_CN.md
  - 无限邮箱：自定义域名 + Cloudflare邮件转发

---

### Trae

Trae官网（国际版）：https://www.trae.ai

Trae中文版：https://www.trae.com.cn

Trae v1.3.0 开始支持 `MCP`协议 与 `.rules` 配置，详见：https://traeide.com/zh/news/6


---


### Cline插件


VS code + Cline插件

VS code： https://code.visualstudio.com/download


---

常见的 API Provider

- cline

- openrouter

- gemini: https://gemini.google.com/
获取API key：https://aistudio.google.com/app/apikey





---


### Augment

Augment是一个基于Anthropic的Claude 3.7 Sonnet模型开发的AI代码助手, 通过Vs Code插件的方式提供给用户使用。
Augment官网：https://augmentcode.com/




---


### voideditor

voideditor：https://voideditor.com/

github地址：https://github.com/voideditor/void






---



### Windsurf



---


## 命令行编程工具


### Claude Code


---


### Rovo dev agent

<br/>

官方文档地址：[Introducing Rovo Dev CLI](https://community.atlassian.com/forums/Rovo-Dev-AI-Agents-Beta-articles/Introducing-Rovo-Dev-CLI-AI-Powered-Development-in-your-terminal/ba-p/3043623)

想要使用 Rovo 需要先创建账户并生成 API token
- 注册地址：https://www.atlassian.com/solutions/devops/ai-innovation
- API token生成地址：https://id.atlassian.com/manage-profile/security/api-tokens

<br/>

Windows系统下安装步骤示例：

1. 进入到想要安装的目录，例如：`D:\Develop\rovo` , 打开 Terminal
2. 执行下面的命令下载最新版本：
   ```bash
   Invoke-WebRequest -Uri  https://acli.atlassian.com/windows/latest/acli_windows_amd64/acli.exe -OutFile acli.exe
   ```
3. 配置环境变量：将安装目录添加到系统环境变量。然后使用下面的命令检查是否正常：
   ```bash
   acli --help
   ```

---

接下来就可以在命令行登录使用了：
```bash
acli rovodev auth login 
```
输入注册邮箱和 API token 即可登录。然后就可以输入如下命令开始使用了：
```bash
acli rovodev run
```

后续使用过程中，都是先进入项目的根目录，然后执行`acli rovodev run`命令即可。



---


## 常用APIKEY

### Gemini
 
gemini: https://gemini.google.com/
获取API key：https://aistudio.google.com/app/apikey


模型调用限制：https://ai.google.dev/gemini-api/docs/rate-limits





