+++
title = 'Golang基础介绍'
date = '2025-06-06T17:29:28+08:00'
weight = 5
summary = "Golang的起源和发展历程，Go语言的核心特性，应用领域，HelloWorld示例，流程控制语句"
+++


Go语言（或称Golang）是谷歌（Google）开发的一种开源编程语言，它静态强类型、编译型，并内置了强大的并发处理和垃圾回收功能。Go语言以简洁的语法、高效的性能和原生支持并发（goroutine）为显著特性。

<img src="https://go.dev/blog/gopher/header.jpg" width="300">

> Gopher（囊地鼠）形象由Rob Pike的妻子Renee French设计，她也是Plan 9操作系统吉祥物Glenda（兔子）的设计者。Gopher已成为Go社区一个标志性的符号。

## Go的起源与核心特性

Go语言的诞生源于谷歌工程师们在构建大型复杂系统时遇到的挑战。传统的编程语言在某些方面存在不足：

*   **C/C++**：性能卓越，但开发效率较低，编译时间长，内存管理复杂。
*   **Java/C#**：开发效率相对较高，拥有垃圾回收等特性，但运行时开销较大，性能有时不及C/C++。
*   **动态语言（如Python, Ruby, JavaScript）**：开发速度快，但通常缺乏静态类型检查，大规模项目中维护性可能降低，且运行时性能有瓶颈。

Go语言的设计者们——**Rob Pike**、**Ken Thompson**（Unix和C语言之父之一）和**Robert Griesemer**——旨在创造一种既能拥有C/C++的执行效率和接近脚本语言的开发效率，又能很好地支持并发编程的现代语言。

---

> Go语言最初也是谷歌“20%时间”项目的产物，工程师可以利用20%的工作时间研究自己感兴趣的项目。

Go语言希望解决以下痛点：
*   **编译速度慢**：大型C++项目编译可能耗时数十分钟甚至更久。
*   **开发效率与执行效率的平衡**：在两者之间找到一个最佳结合点。
*   **并发编程的复杂性**：简化多核处理器时代的并发程序设计。
*   **依赖管理**：提供更现代化的包管理机制。

Go语言的设计哲学强调“少即是多”（Less is more），追求简单、实用和高效。

---

### Go的发展历程

*   **2007年9月**：Rob Pike、Robert Griesemer和Ken Thompson开始构思Go语言。Rob Pike在一次等待C++项目编译的过程中萌生了设计新语言的想法，并提议将语言命名为“go”，文件后缀为“.go”。
*   **2008年**：Ian Lance Taylor加入了Go团队，并为Go语言编写了GCC的前端（`gccgo`），这是Go语言的第二个编译器实现，对语言规范的制定和可移植性验证至关重要。Russ Cox也加入了团队，他在`http.HandlerFunc`和`io.Reader/Writer`接口等方面的贡献对Go语言影响深远。安全专家Adam Langley贡献了Go的加密库。
*   **2009年11月10日**：Go语言正式开源。
*   **2012年3月**：Go 1.0版本发布，这是Go语言的第一个稳定版本，并承诺了向后兼容性。
*   **2015年8月（Go 1.5版本）**：这是一个里程碑式的版本。Go的编译器和运行时从此前的C语言实现完全转为Go语言自身实现（自举），并引入了并发垃圾回收器，显著降低了GC暂停时间（STW）。
*   **后续发展**：Go语言持续迭代，在保持语言核心稳定性的同时，不断优化编译器、运行时性能和垃圾回收机制。Go Modules的引入也极大地改善了依赖管理。

随着**Docker**和**Kubernetes**等现象级项目的出现（它们均由Go语言编写），Go语言成为了云计算和容器技术的首选语言，迎来了爆发式增长。


---

### Go的核心特性

1.  **简洁的语法**：
    *   类C语法，易于有C、C++、Java、C#等背景的开发者上手。
    *   去除冗余，例如`for`循环和`if`条件判断无需括号。
        ```go
        // Go的for循环
        for i := 0; i < 10; i++ {
            // 循环体
        }

        // Go的if判断
        if x > 0 {
            // 条件成立
        }
        ```
    *   强制的代码风格：例如，左大括号`{`必须紧跟语句不换行。官方提供`gofmt`工具自动格式化代码，保证团队代码风格一致。

        > **Common Pitfall: 左大括号 `{` 不能单独放一行**
        > Go 语言的编译器会自动在行尾插入分号（automatic semicolon insertion）。如果将 `{` 放在新的一行，编译器会在 `func main()` 后面插入一个分号，导致 `func main();` 成为一个函数声明而非定义，从而引发 `missing function body` 编译错误。
        > ```go
        > // 错误写法
        > func main()
        > { // 编译错误
        > }
        >
        > // 正确写法
        > func main() {
        > }
        > ```
    *   `i++`和`i--`是语句而非表达式，避免了C语言中`a = i++`和`a = ++i`的混淆。

    *   支持多重赋值，如`a, b = b, a`可以方便地交换变量值。

2.  **强大的并发模型**：
    *   **Goroutine**：轻量级线程，由Go运行时管理。创建和销毁成本极低，可以轻松创建成千上万个Goroutine。通过`go`关键字启动。
    *   **Channel**：用于Goroutine之间通信的管道，遵循“不要通过共享内存来通信，而要通过通信来共享内存”的理念，使并发编程更安全、简单。

3.  **高效的内存管理与垃圾回收**：
    *   Go拥有高效的内存分配器。
    *   内置垃圾回收（GC）机制，自Go 1.5起采用并发GC，不断优化以降低STW（Stop-The-World）时间，对提升服务性能至关重要。

4.  **静态链接**：默认情况下，Go编译器会将所有依赖（包括运行时）编译进单一的可执行文件中。这使得Go程序部署非常简单，无需在目标机器上安装额外的运行时或库。

5.  **丰富的标准库**： Go提供了功能强大且设计良好的标准库，涵盖网络（如`net/http`可轻松构建Web服务器）、I/O、文本处理、加密、图像处理等多个方面，号称“自带电池”。

6.  **完善的工具链**： `go`命令集成了编译、运行、测试、格式化、依赖管理（Go Modules）、性能分析（pprof）等多种工具，为开发提供了极大便利。

---

### Golang的应用领域

凭借其特性，Go语言在以下领域表现出色：

*   **服务器编程/后端开发**：构建高性能Web服务、API接口、微服务等。
*   **分布式系统**：如etcd、Consul等协调服务。
*   **网络编程**：各类网络工具、代理服务器。
*   **云计算与DevOps**：Docker、Kubernetes、Terraform、Prometheus等核心基础设施。
*   **命令行工具（CLI）**：由于静态链接，非常适合分发独立的CLI应用。
*   **区块链**：许多知名的区块链项目（如以太坊的部分实现、Hyperledger Fabric）采用Go语言开发。

> 使用Go语言的知名项目

*   **Docker**: 容器化平台。
*   **Kubernetes (k8s)**: 容器编排系统。
*   **Go语言自身**: 从1.5版本开始，Go的编译器和运行时由Go语言编写。
*   **etcd**: 分布式、可靠的键值存储系统。
*   **Beego**: 国产高性能Web框架。
*   **Codis**: 分布式Redis解决方案。
*   **Delve**: Go语言的调试器。
*   **Prometheus**: 开源监控告警系统。
*   **Terraform**: 基础设施即代码工具。

> 使用Go语言的公司

*   **Google**: Go语言的创造者，内部广泛使用。
*   **Facebook (Meta)**: 用于后端服务和工具。
*   **腾讯**: 在部分业务（如容器化平台、后端服务）中使用Go。
*   **百度**: 在运维、消息系统等领域应用Go。
*   **七牛云**: 国内较早大规模使用Go的公司之一，主要用于其存储服务。
*   **京东**: 在京东云消息推送、云存储等系统中使用。
*   **小米**: 开源监控系统Open-Falcon，以及小米互娱、商城等业务线。
*   **360**: 日志搜索系统Poseidon等。
*   以及Uber、Dropbox、Cloudflare、今日头条、滴滴等众多国内外公司。

---

### 常用标准库概览

Go语言的标准库是其强大生态的重要组成部分。

| Go标准库包名   | 功能                                                          |
| :------------- | :------------------------------------------------------------ |
| `bufio`        | 带缓冲的I/O操作                                               |
| `bytes`        | 实现字节操作                                                    |
| `container`    | 封装堆、列表和环形列表等容器                                    |
| `crypto`       | 加密算法（如AES, RSA, SHA等）                                   |
| `database/sql` | 数据库驱动和接口                                                |
| `debug`        | 各种调试文件格式访问及调试功能                                  |
| `encoding`     | 常见编码算法如JSON、XML、Base64等                               |
| `flag`         | 命令行参数解析                                                  |
| `fmt`          | 格式化I/O操作（类似C的printf/scanf）                          |
| `go`           | Go语言的词法、语法树、类型等。可用于代码分析和生成                |
| `html`         | HTML转义及`html/template`模板系统                               |
| `image`        | 常见图形格式的访问及生成                                        |
| `io`           | 实现I/O原始访问接口及封装（如`io.Reader`, `io.Writer`）         |
| `math`         | 数学库，`math/rand`提供伪随机数生成                             |
| `net`          | 网络库，支持Socket、HTTP、邮件、RPC、SMTP等                     |
| `os`           | 操作系统平台无关操作封装（文件、进程等）                        |
| `path`         | `path/filepath`处理路径操作                                   |
| `plugin`       | Go 1.7加入的插件系统（主要用于Linux）                           |
| `reflect`      | 语言反射支持，可动态获取类型信息、获取和修改变量值                |
| `regexp`       | 正则表达式封装                                                  |
| `runtime`      | 运行时接口，与Go的调度器、GC等交互                              |
| `sort`         | 排序接口                                                        |
| `strings`      | 字符串转换、解析及实用函数                                      |
| `sync`         | 并发同步原语（如Mutex, WaitGroup, Once）                        |
| `time`         | 时间接口                                                        |
| `text`         | `text/template`文本模板及`text/scanner`词法器                   |

---


## 搭建Golang开发环境

访问官方：👉 [https://go.dev/dl/](https://go.dev/dl/)

| 操作 | 命令 |
|------|------|
| 查看版本 | `go version` |
| 设置 GOPATH（可选） | `export GOPATH=$HOME/go` |
| 初始化模块 | `go mod init your_module_name` |
| 构建程序 | `go build` |
| 运行程序 | `go run` |

### 下载并安装Go

1.  访问官方下载页面：[https://go.dev/dl/](https://go.dev/dl/) （国内用户可访问 [https://studygolang.com/dl](https://studygolang.com/dl)）。
2.  根据你的操作系统选择合适的安装包（如Windows的`.msi`，macOS的`.pkg`，Linux的`.tar.gz`）。
3.  不同操作系统的Go语言安装：
    - **Windows用户**：💻运行`.msi`安装程序，按照提示完成安装。默认会安装到`C:\Program Files\Go`目录，并将`C:\Program Files\Go\bin`添加到系统PATH环境变量。
    - **macOS用户**：运行`.pkg`安装程序或使用Homebrew (`brew install go`)。
    - **Linux用户**：解压`.tar.gz`包到推荐目录（如`/usr/local/go`），然后将`/usr/local/go/bin`添加到PATH环境变量。
4.  **验证安装**：打开新的终端或命令提示符，输入以下命令：
    ```bash
    go version
    ```
    如果安装成功，将显示Go的版本信息。

### 配置环境变量

可以通过`go env`命令查看Go相关的环境变量设置

*   **`GOROOT`**：Go语言的安装目录（如`C:\Go`或`/usr/local/go`）。通常安装程序会自动设置。
*   **`GOPATH`**：Go语言的工作区目录，用于存放Go项目代码、编译后的包文件和可执行文件。
    
    在Go 1.11引入Modules之前，`GOPATH`非常重要。即使使用Modules，`GOPATH/bin`仍常用于存放`go install`安装的二进制文件。你可以设置任意目录作为`GOPATH`，例如`D:\GoWorks`或`$HOME/go`。
    `GOPATH`下通常包含三个子目录：
    *   `src`：存放项目和库的源代码。
    *   `pkg`：存放编译后生成的包文件（`.a`文件）。
    *   `bin`：存放编译后生成的可执行文件。
*   **`PATH`**：确保`$GOROOT/bin`（以及可选的`$GOPATH/bin`）已添加到系统的`PATH`环境变量中，这样才能在任何位置执行`go`命令及通过`go install`安装的程序。

---

### 安装开发工具（IDE）

虽然任何文本编辑器都可以编写Go代码，但集成开发环境（IDE）能提供代码补全、调试、重构等高级功能，提升开发效率。常用的 IDE 有：

*   **GoLand**: 由JetBrains公司出品的专业Go语言IDE，功能强大。可从 [https://www.jetbrains.com/go/](https://www.jetbrains.com/go/) 下载。
*   **Visual Studio Code (VS Code)**: 免费、开源且非常流行的代码编辑器，通过安装Go官方插件([`golang.Go`](https://marketplace.visualstudio.com/items?itemName=golang.Go))即可获得良好的Go语言开发支持。

**项目创建习惯**：使用Go Modules时，项目可以放在`GOPATH`之外的任何位置。若仍遵循传统`GOPATH`模式，则项目通常创建在`$GOPATH/src/`目录下。

---

## HelloWorld及基础语法

### HelloWorld示例

编写并运行一个经典的"Hello, World!"程序：

1.  **创建文件**：在你的工作区创建一个名为`hello.go`的文件。
2.  **编写代码**：
    ```go
    package main // 声明该文件属于main包，是程序的入口

    import "fmt" // 导入fmt包，用于格式化输入输出

    // main函数是程序的执行起点
    func main() {
        fmt.Println("Hello, World!") // 调用fmt包的Println函数打印字符串并换行
    }
    ```

3.  **运行程序**：打开终端，切换到`hello.go`文件所在的目录，执行以下命令：
    ```bash
    go run hello.go
    ```

    或者先编译再运行：

    ```bash
    go build hello.go
    ./hello
    ```
    控制台将输出：`Hello, World!`

---

> "Hello, World!"代码详解

*   **`package main`**：
    *   每个Go源文件的开头都必须是`package`声明，指明文件所属的包。
    *   `main`包是一个特殊的包，它定义了一个独立的可执行程序，而不是一个库。
    *   一个可执行程序必须有且仅有一个`main`包，并且该包下必须包含一个`main`函数。
*   **`import "fmt"`**：
    *   `import`关键字用于导入其他包，以便使用其提供的功能。
    *   `"fmt"`是Go标准库中的一个包，提供了格式化I/O（输入/输出）的功能。
    
    > **Common Pitfall : 未使用的变量和导入** :
    > Go 编译器将未使用的局部变量和未使用的导入视为编译错误。这是为了保持代码的整洁和可读性。
    > ```go
    > package main
    > 
    > import (
    >     "fmt"
    >     "os" // 编译错误: imported and not used: "os"
    > )
    > 
    > func main() {
    >     var unusedVar = "I am not used" // 编译错误: unusedVar declared and not used
    >     fmt.Println("Hello")
    > }
    > ```
    > **Note:**
    > - 全局变量可以声明但未使用。
    > - 如果你临时需要保留一个未使用的变量或导入（例如在调试期间），可以使用**空标识符 `_`** 来忽略它：
    > ```go
    > import _ "net/http/pprof" // 匿名导入，只为执行其init()函数
    > 
    > var someValue, _ = someFunction() // 忽略第二个返回值
    > ```

    *   导入多个包时，可以使用括号：
        ```go
        import (
            "fmt"
            "os"
        )
        ```
*   **`func main() { ... }`**：
    *   `func`是定义函数的关键字。
    *   `main`函数是程序的入口点，程序启动后会首先执行这个函数。它没有参数，也没有返回值。
    *   Go语言中，函数的左大括号`{`必须和函数名在同一行。
*   **`fmt.Println("Hello, World!")`**：
    *   `fmt.Println`是`fmt`包中的一个函数。
    *   `Println`（Print Line）会将其参数打印到标准输出，并在末尾自动添加一个换行符。
    *   字符串字面量用双引号`""`包裹。
    *   Go语言语句末尾通常不需要分号`;`，编译器会自动添加。

### 编译和运行Go程序

Go是编译型语言，程序在运行前需要编译。

*   **`go run <文件名.go>`**：
    *   此命令会先编译指定的Go源文件（在临时目录生成可执行文件），然后直接运行该程序。
    *   编译过程生成的文件不会保留下来。适合快速测试和运行单个文件。
*   **`go build <文件名.go>` 或 `go build`**：
    *   `go build <文件名.go>`：编译指定的Go源文件。如果文件属于`main`包，则在当前目录下生成一个与第一个源文件同名的可执行文件（Windows下为`.exe`后缀）。
    *   `go build`（不带参数）：如果当前目录是一个包（包含Go源文件），`go build`会编译该包。如果当前目录是`main`包，则会生成一个与目录名同名的可执行文件。
    *   生成的可执行文件可以直接运行（例如，Windows下执行`hello.exe`，Linux/macOS下执行`./hello`）。

---

### 常用的打印函数

1.  **`Print(a ...any)`**: 将参数`a`按默认格式输出到标准输出，不自动换行。
    ```go
    fmt.Print("Hello", " ", "World") // 输出: Hello World
    ```

2.  **`Println(a ...any)`**:  将参数`a`按默认格式输出到标准输出，参数之间自动添加空格，会自动换行。
    ```go
    fmt.Println("Hello", "World") // 输出: Hello World (并换行)
    ```

3.  **`Printf(format string, a ...any)`**:  按照`format`字符串指定的格式输出。类似于C语言的`printf`。
    ```go
    var age int = 30
    var name string = "Alice"
    fmt.Printf("%s is %d years old.\n", name, age) 
    // 输出: Alice is 30 years old. (并换行)
    ```
    **常用格式化占位符**：
    *   `%v`: 按值的默认格式输出。
    *   `%#v`: 输出Go语法表示的值（例如，带字段名的结构体）。
    *   `%T`: 输出变量的类型。
    *   `%s`: 输出字符串。
    *   `%d`: 输出十进制整数。
    *   `%f`: 输出浮点数（例如 `%.2f` 表示保留两位小数）。
    *   `%t`: 输出布尔值 (`true`或`false`)。
    *   `%p`: 输出指针地址（带`0x`前缀）。
    *   `%b`: 输出二进制整数。
    *   `%o`: 输出八进制整数。
    *   `%x`: 输出十六进制整数（小写字母a-f）。
    *   `%X`: 输出十六进制整数（大写字母A-F）。
    *   `%c`: 输出对应的Unicode字符。
    *   `%q`: 输出带双引号的字符串或带单引号的字符（会进行转义）。

---



### Golang的注释


> 注释： 
Go 和 Java 在注释的语法上是非常相似的，它们都支持单行注释和多行注释
- 单行注释: `// 这是单行注释`
- 多行注释: `/* 这是多行注释 */`


---





## Go语言流程控制语句

### 条件语句(if, switch)

1. if-else 语句
```go
if score >= 90 {
    fmt.Println("优秀")
} else if score >= 60 {
    fmt.Println("及格") 
} else {
    fmt.Println("不及格")
}
```
> **Best Practice: `if` 的简短语句**
> `if` 语句支持在条件判断前执行一个简短的初始化语句，其声明的变量作用域仅限于该 `if-else` 块。这对于错误处理非常方便和常见。
> ```go
> if err := connectToDB(); err != nil {
>     log.Fatal(err)
>     // 'err' 变量在此处可用
> }
> // 在这里 'err' 不再可见
> ```

---

2. switch 语句

- 更清晰的多条件分支
- 默认自带break，不需要显式声明
- 支持无表达式形式（switch { case x > 0: ... }）

```go
switch os := runtime.GOOS; os {
case "darwin":
    fmt.Println("MacOS")
case "linux":
    fmt.Println("Linux")
default:
    fmt.Println("其他系统")
}
```
> **Common Pitfall: `fallthrough`**
> 与C/Java等语言不同，Go的`switch`中的`case`执行完后会自动`break`。如果需要继续执行下一个`case`的代码（即"贯穿"），必须显式使用`fallthrough`关键字。
> ```go
> i := 2
> switch i {
> case 1:
>     fmt.Println("one")
> case 2:
>     fmt.Println("two")
>     fallthrough // 如果没有这句，执行完"two"就结束了
> case 3:
>     fmt.Println("three")
> default:
>     fmt.Println("other")
> }
> // 输出:
> // two
> // three
> ```

**适用场景**：
- 多值匹配判断（如状态机、枚举值处理）
- 替代长的if-else链使代码更清晰

---

### 循环语句for

Go只有for一种循环语法

1. for 循环

循环语法支持三种形式：传统for/while替代/无限循环

```go
// 传统for循环
for i := 0; i < 10; i++ {
    fmt.Println(i)
}

// while替代
count := 0
for count < 5 {
    fmt.Println(count)
    count++
}

// 无限循环
for {
    // ...
    // 需要配合 break, return 或 panic 退出
}
```

**适用场景**：
- 已知循环次数的迭代
- 条件控制的循环（如读取数据直到EOF）

2. range 循环

专门为容器类型设计的迭代语法，可同时获取索引/键和值

```go
// 遍历切片
for i, v := range []int{1,2,3} {
    fmt.Printf("索引:%d 值:%d\n", i, v)
}

// 遍历map
m := map[string]int{"a":1, "b":2}
for k, v := range m {
    fmt.Printf("键:%s 值:%d\n", k, v)
}
```
> **Common Pitfall: `range` 的工作方式**
> 1. **返回值混淆**：`for v := range slice` 中，`v` 接收的是 **索引（index）**，而不是值。要获取值，需使用 `for _, v := range slice`。
> 2. **迭代变量是副本**：在 `for i, v := range slice` 中，`v` 是集合中元素的一个 **副本（copy）**。修改 `v` 不会影响原始集合。要修改集合元素，必须通过索引访问：`slice[i] = newValue`。
> 3. **`range` 遍历 map 是无序的**：Go 会故意打乱 map 的遍历顺序，每次遍历的结果可能都不同。如果需要有序遍历，应先将键（key）提取到切片中，对切片排序，然后根据排序后的键遍历 map。
> 4. **`for` 循环变量与闭包/goroutine**：这是一个非常关键且常见的错误。循环变量在每次迭代中会被复用。如果在循环内启动的 goroutine 捕获了该变量，所有 goroutine 最终都会引用到该变量的最后一个值。
> ```go
> // 错误示例：所有goroutine都打印"three"
> data := []string{"one", "two", "three"}
> for _, v := range data {
>     go func() {
>         fmt.Println(v) // 捕获的是循环变量v的地址
>     }()
> }
> 
> // 正确做法1：将变量作为参数传递
> for _, v := range data {
>     go func(val string) {
>         fmt.Println(val)
>     }(v)
> }
> 
> // 正确做法2：在循环体内创建局部副本
> for _, v := range data {
>     vCopy := v // 创建一个当前迭代值的副本
>     go func() {
>         fmt.Println(vCopy)
>     }()
> }
> ```

**适用场景**：
- 遍历数组/切片/map等集合类型
- 字符串的字符级遍历（自动处理UTF-8）

---

### 跳转控制

1. break/continue

   - break：立即退出当前循环
   - continue：跳过本次迭代

```go
for i := 0; i < 10; i++ {
    if i == 3 {
        continue // 跳过本次迭代
    }
    if i == 8 {
        break // 终止循环
    }
    fmt.Println(i)
}
```


**适用场景**：
- 满足条件时提前结束循环（如查找元素）
- 跳过特定条件的迭代（如过滤数据）

---

2. 带标签的break

可跳出多层嵌套循环,标签必须定义在循环之前

```go
OuterLoop:
for i := 0; i < 3; i++ {
    for j := 0; j < 3; j++ {
        if i == 1 && j == 1 {
            break OuterLoop // 跳出外层循环
        }
        fmt.Printf("%d-%d ", i, j)
    }
}
```
> **Common Pitfall: `break` 在 `for-switch` / `for-select` 中**
> 在 `for` 循环内部的 `switch` 或 `select` 语句中，一个不带标签的 `break` 只会跳出最内层的 `switch` 或 `select`，而不会跳出 `for` 循环，这可能导致无限循环。此时必须使用带标签的 `break`。

**适用场景**：
- 嵌套循环中需要直接退出外层循环
- 复杂循环逻辑控制

---

### defer延迟执行

将函数调用推迟到外层函数返回前执行,多个defer按LIFO（后进先出）顺序执行

```go
func readFile() error {
    file, err := os.Open("test.txt")
    if err != nil {
        return err
    }
    defer file.Close() // 确保函数退出前关闭
    
    // ...文件操作...
    return nil
}
```

> **Common Pitfall: `defer` 的执行时机和参数求值**
> 1.  **参数立即求值**：`defer` 语句的函数参数是在 `defer` 声明时就计算好的，而不是在函数实际执行时。
>     ```go
>     func main() {
>         i := 1
>         defer fmt.Println("result:", i) // i的值在此时被捕获，为1
>         i++
>         fmt.Println("current i:", i)
>     }
>     // 输出:
>     // current i: 2
>     // result: 1
>     ```
> 2.  **在函数返回时执行**：`defer` 在其所在的 **函数** 结束时执行，而不是在代码块结束时。在循环中使用 `defer` 要特别小心，因为它可能导致资源（如文件句柄）直到函数结束才被释放，从而耗尽资源。
>     ```go
>     // 错误示例: 在循环中defer，文件句柄只有在main函数结束时才关闭
>     func processFiles(files []string) {
>         for _, filename := range files {
>             f, _ := os.Open(filename)
>             defer f.Close() // 问题：会打开所有文件后才开始关闭
>             // ...
>         }
>     }
>     
>     // 正确做法：使用匿名函数创建新的作用域
>     func processFilesCorrect(files []string) {
>         for _, filename := range files {
>             func() {
>                 f, _ := os.Open(filename)
>                 defer f.Close() // defer在匿名函数结束时执行
>                 // ...
>             }()
>         }
>     }
>     ```

**适用场景**：
- 资源清理（文件关闭、锁释放）
- 异常处理中的收尾工作
- 函数执行耗时统计