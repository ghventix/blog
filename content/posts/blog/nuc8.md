---
article: true
date: 2025-03-08
months: ["2025-03"]
categories: ["NUC8", "Ubuntu"]
tags: ["NUC8", "Ubuntu"]
title: Intel NUC8
order: 40
summary: Intel NUC8 折腾记 —— 安装Ubuntu, 黑苹果，PVE 等
---

## PVE（Proxmox VE）

Proxmox VE（PVE）是一个开源的虚拟化平台，基于 Debian Linux，支持 KVM 和 LXC 容器。它提供了一个易于使用的 web 界面来管理虚拟机和容器，非常适合家庭和小型企业使用。
 

参照文章：https://www.qichiyu.com/


### 下载和安装

#### 1.BOIS设置

1. 先再BOIS中的高级设置页面 —> Security 中开启 VT-d 等虚拟化选项
    - Intel Virtualization Technology (VT-x): 这是最基础的CPU虚拟化支持。
    - Intel VT-d (Virtualization Technology for Directed I/O): IOMMU的硬件支持

2. 启用UEFI，高级设置中的 Boot 下设置，并关闭Legacy

由于我的NUC8是使用SD卡槽硬改过的，为了使用原生的硬件，所以要启动原本的无线网卡和蓝牙，同时禁用SD卡


#### 2.制作U盘安装镜像

1. 下载PVE镜像：[Proxmox VE](https://www.proxmox.com/en/downloads) , 推荐下载 torrent 文件，然后上传到百度网盘解析下载，或者直接使用 Motrix 等工具下载
2. 制作U盘安装镜像工具：[balenaEtcher](https://etcher.balena.io/) or [Rufus](https://rufus.ie/)


---

#### 3.安装Proxmox VE

先连接好主机的网线，键盘/鼠标和显示器，插入上面制作好的U盘后，进入BiOS设置，将 U 盘的启动优先级设置为最高，然后保存并退出，这就进入了PVE的安装界面，选择安装即可。

- 安装过程中会提示进行一些设置，其中关键之一就是密码，这个密码是 root 账户的
- 其二是网络设置，要将IP，网关，和DNS设置为与所连接路由匹配的信息
  
最后安装完成后，按照提示可通过局域网其他机器，通过浏览器访问PVE,如：`https://192.168.16.55:8006/` ，也可以通过终端工具连接

（用户名： `root` , 密码就是之前设置的，如：`00000000`）


### 软件源设置

主要包括：debian 源、PVE 源、企业源、ceph 源。国内网络更换国内源
- 中科大源：https://mirrors.ustc.edu.cn/help/proxmox.html
- 清华源：[debian源](https://mirrors.tuna.tsinghua.edu.cn/help/debian/), [PVE源](https://mirrors.tuna.tsinghua.edu.cn/help/proxmox)

1. debian 源: 修改基础系统（Debian）的源文件

备份原始源文件：
```bash
cp /etc/apt/sources.list /etc/apt/sources.list.bak
```

修改源文件：`nano /etc/apt/sources.list` ，替换为下面的内容：
```bash
 deb https://mirrors.tuna.tsinghua.edu.cn/debian/ bookworm main contrib non-free non-free-firmware
 deb https://mirrors.tuna.tsinghua.edu.cn/debian/ bookworm-updates main contrib non-free non-free-firmware
 deb https://mirrors.tuna.tsinghua.edu.cn/debian/ bookworm-backports main contrib non-free non-free-firmware
 deb https://mirrors.tuna.tsinghua.edu.cn/debian-security bookworm-security main contrib non-free non-free-firmware
```

---

2. PVE专属源：修改 Proxmox 的源文件

添加非订阅 PVE 源（默认为官方订阅源，免费个人用户需要官方提供的非订阅源才可正常更新 PVE）：

```bash
echo "deb https://mirrors.tuna.tsinghua.edu.cn/proxmox/debian/pve bookworm pve-no-subscription" > /etc/apt/sources.list.d/pve-no-subscription.list  
```
Debian 12用`"bookworm"`，11用`"bullseye"‌:ml-citation{ref="1,3" data="citationList"}`

<br/>

屏蔽企业订阅源：
```bash
mv /etc/apt/sources.list.d/pve-enterprise.list /etc/apt/sources.list.d/pve-enterprise.list.bak  
```
移除订阅提示:
```bash
sed -i.backup -z "s/res === null || res === undefined || \!res || res\n\t\t\t.data.status.toLowerCase() \!== 'active'/false/g" /usr/share/javascript/proxmox-widget-toolkit/proxmoxlib.js && systemctl restart pveproxy.service
```
通过修改 Proxmox Web 界面的 JavaScript 文件，永久禁用订阅状态检测，并重启服务生效

---

3. Ceph 仓库源

PVE 8 之后默认安装 Ceph 仓库源文件 `/etc/apt/sources.list.d/ceph.list`，先备份：

```bash
cp /etc/apt/sources.list.d/ceph.list /etc/apt/sources.list.d/ceph.list.bak
```

使用如下命令更换源：

```bash
if [ -f /etc/apt/sources.list.d/ceph.list ]; then
  CEPH_CODENAME=`ceph -v | grep ceph | awk '{print $(NF-1)}'`
  source /etc/os-release
  echo "deb https://mirrors.ustc.edu.cn/proxmox/debian/ceph-$CEPH_CODENAME $VERSION_CODENAME no-subscription" > /etc/apt/sources.list.d/ceph.list
fi
```

---

最后‌更新软件包列表：
```bash
apt update && apt upgrade -y 
```

---






### PVE常用命令

在出现网络故障等问题时，如果无法使用Web界面，则需要通过命令行来管理PVE和虚拟机。

以下所有命令都在**PVE主机的Shell**中执行。您可以通过Web界面的`Shell`，或者在无法访问Web界面时，通过**物理连接键盘和显示器**登录PVE主机后执行。

#### **虚拟机管理 (`qm`命令)**

`qm` 是 `QEMU/KVM Machine` 的缩写，是PVE管理虚拟机的核心命令。

  * **列出所有虚拟机状态**

    ```bash
    qm list
    ```

    **作用**：显示所有虚拟机的VMID、名称、状态（running/stopped）等。

  * **启动/关闭/重启虚拟机**

    ```bash
    qm start [VMID]     # 启动虚拟机
    qm stop [VMID]      # 安全关闭虚拟机（发送ACPI关机信号，最常用）
    qm shutdown [VMID]  # 功能同 qm stop
    qm reboot [VMID]    # 安全重启虚拟机
    qm reset [VMID]     # “硬重启”，相当于按物理重启键，用于死机时
    qm destroy [VMID]   # “强制断电”，最后的手段，可能损坏文件系统
    ```

    **作用**：控制虚拟机的电源状态。
    *示例：当软路由无响应时，可以尝试重启*：

    ```bash
    qm reboot 100
    ```

#### **PVE主机网络管理**

当网络崩溃时，通常是PVE主机自身的网络配置需要修正。

  * **编辑网络配置文件** 

    ```bash
    nano /etc/network/interfaces
    ```

    这是PVE网络配置的核心文件。当需要将PVE的管理方式从Wi-Fi改回有线，或者修改IP地址时，直接编辑此文件。
    *`nano`: 使用`Ctrl+O`保存，`Ctrl+X`退出。*

  * **应用网络配置**

    ```bash
    systemctl restart networking
    # 或者更推荐的
    ifreload -a
    ```

    **作用**：使 `/etc/network/interfaces` 的修改生效。但请注意，在网络配置改动较大时，最稳妥、最可靠的生效方式是直接 `reboot` 重启整个PVE主机。

  * **查看网络接口和IP地址**

    ```bash
    ip a
    ```

    **作用**：显示所有网络接口的当前状态和IP地址，用于判断配置是否按预期生效。

#### **虚拟机备份与恢复**

在进行危险操作前，命令行备份非常有用。

  * **手动备份虚拟机**

    ```bash
    vzdump [VMID] --mode snapshot --storage local --compress zstd
    ```

    **作用**：创建一个虚拟机的完整备份。这是防止“玩崩”的终极保险。

      * `--mode snapshot`: 使用快照模式，几乎不中断VM运行。
      * `--storage local`: 指定备份到名为 `local` 的存储空间（通常在 `/var/lib/vz/dump/`）。
      * `--compress zstd`: 使用ZSTD算法进行快速压缩。
        *示例：为您的软路由创建一个名为“配置前”的备份*

    <!-- end list -->

    ```bash
    vzdump 100 --mode snapshot --storage local --compress zstd
    ```

  * **从备份中恢复虚拟机**

    ```bash
    qmrestore [备份文件路径] [目标VMID]
    ```

    **作用**：当虚拟机被彻底玩坏时，用此命令从一个健康的备份中恢复。
    *示例：将VM 100恢复到之前的某个备份状态*

    ```bash
    qmrestore /var/lib/vz/dump/vzdump-qemu-100-....vma.zst 100
    ```

    *(恢复前，建议先用 `qm stop 100` 关闭虚拟机)*

#### **PVE防火墙管理**

有时连接不通是防火墙导致的，我们可以用命令行快速控制它。

```bash
pve-firewall stop      # 临时停止防火墙服务
pve-firewall start     # 启动防火墙服务
pve-firewall status    # 查看防火墙当前状态
```





---




### 使用Wifi连接网络

由于硬改的NUC8是使用 SD 卡的位置，可以轻松切换网卡和蓝牙，在BIOS启用原生的无线网卡和蓝牙后，可通过连接wifi接入网络

1. 安装 wpa_supplicant 和 wireless-tools

    ```bash
    apt install wpasupplicant wireless-tools
    ```

2. 扫描可用的Wi-Fi网络

- 激活无线网卡 (接口名是 `wlp0s20f3` , 可通过 `ip a` 查看)
    ```bash
    ip link set wlp0s20f3 up
    ```
- 扫描可用网络：
    ```bash
    iwlist wlp0s20f3 scan | grep ESSID
    ```
    这个命令会列出所有扫描到的Wi-Fi网络的名称（ESSID）


3. 生成Wi-Fi配置文件

    wpa_supplicant 需要一个配置文件，里面包含Wi-Fi名称（SSID）和密码

    ```bash
    wpa_passphrase "MyHomeWiFi" "MySuperSecretPassword" > /etc/wpa_supplicant/wpa_supplicant-wlp0s20f3.conf
    ```

    将命令中的 MyHomeWiFi 和 MySuperSecretPassword 替换成自己的真实信息。执行命令后会生成一个包含 **加密** 后密码（PSK）的配置文件
    ```bash
    cat /etc/wpa_supplicant/wpa_supplicant-wlp0s20f3.conf
    ```

4. 修改网络配置文件，将Wi-Fi作为联网的连接
    ```bash
    vim /etc/network/interfaces
    ```
    参考配置：
    ```bash
    auto lo
    iface lo inet loopback

    iface eno1 inet manual

    auto wlp0s20f3
    iface wlp0s20f3 inet dhcp
            wpa-conf /etc/wpa_supplicant/wpa_supplicant-wlp0s20f3.conf

    auto vmbr0
    iface vmbr0 inet manual
            bridge-ports eno1
            bridge-stp off
            bridge-fd 0
    ```
    应用配置：
    ```bash
    # 关闭有线接口
    ifdown vmbr0 

    # 启动无线接口
    ifup wlp0s20f3
    ```

测试网络连接和域名解析：

```bash
ping 192.168.216.54
ping -c 4 www.baidu.com
```



---






### 禁用IPv6

对于家庭网络和大多数PVE应用场景，IPv6并不是必需的。禁用它可以极大地简化网络配置，避免很多问题。在系统层面彻底禁用IPv6：

1.  **编辑 sysctl 配置文件**:
    ```bash
    vim /etc/sysctl.conf
    ```

2.  **在文件末尾添加以下三行**:
    ```
    # Disable IPv6
    net.ipv6.conf.all.disable_ipv6 = 1
    net.ipv6.conf.default.disable_ipv6 = 1
    net.ipv6.conf.lo.disable_ipv6 = 1
    ```

3.  **保存并退出，让配置立即生效**:
    ```bash
    sysctl -p
    ```

4.  **重启系统以确保完全生效**:
    虽然 `sysctl -p` 会应用设置，但网络服务和内核的一些部分可能需要重启才能完全释放IPv6的绑定。重启是最彻底的方式。
    ```bash
    reboot
    ```


系统重启后：

1.  **检查 `ip a`**:
    ```bash
    ip a
    ```
    所有接口（`lo`, `eno1`, `vmbr0`, `wlp0s20f3`）下面的 `inet6` 地址行都**消失了**。

2.  **尝试 `ping`**:
    ```bash
    ping www.baidu.com
    ```












---


## ImmortalWrt软路由

ImmortalWrt (社区版) 是基于OpenWrt的分支，默认集成了大量常用驱动和大量实用插件

> 目标: 基于NUC8，使用ImmortalWrt构建软路由
> 
> - WAN: 手机USB共享网络 (按端口直通，可插拔)
> 
> - LAN: NUC物理网口eno1 (有线) 
> 
> - 网络: 管理一个独立的192.168.10.0/24子网


---

### 下载并解压镜像

1.  访问 ImmortalWrt 官网下载： [firmware-selector](https://firmware-selector.immortalwrt.org/) 或 [Download page](https://downloads.immortalwrt.org/releases/23.05.4/targets/x86/64/)
2.  输入设备名找到对应的固件，这里NUC8使用的是 `Generic x86/64` 
3.  下载 `immortalwrt-23.05.4-x86-64-generic-squashfs-combined.img` 文件。常见后缀解释：
    - `efi` 版本支持UEFI启动
    - `combined` 版本表示它是一个完整的磁盘镜像，可以直接使用。
    - `squashfs` 是一种只读文件系统，所有改动都保存在一个可写分区，方便恢复出厂设置。

    注意：NUC实测24版本暂时无法使用网口作为LAN，没有特殊需求安装23及以下版本
4.  上传到PVE并解压 (使用windterm或xftp等工具)
   ```bash
   gunzip -c immortalwrt-23-xxx.img.gz > immortalwrt-23.img
   ```
---


### 创建并配置虚拟机

> 核心思路：先创建并配置好ImmortalWrt虚拟机，让它具备提供网络服务的能力。在此期间，PVE主机的网络保持不变，依然可以通过现有主路由上网，确保我们的操作环境始终在线。

#### 1. 创建虚拟机框架

1.  **登录 PVE Web 管理界面**，点击右上角 **"创建虚拟机"**
2.  **常规 (General)** 标签页设置:
    *   **节点 (Node)**: `pve` (默认)
    *   **虚拟机ID (VM ID)**: `100` (或其它未被使用的ID)
    *   **名称 (Name)**: `ImmortalWrt`
3.  **操作系统 (OS)** 标签页:
    *   选择 **"不要使用任何介质 (Do not use any media)"**
    *   **类型 (Type)**: `Linux`
    *   **版本 (Version)**: 选择最新的 `6.x ...` 内核版本
4.  **系统 (System)** 标签页: 
    *   **Machine**: 选择`q35`  
    *   **BIOS**: 默认
5.  **硬盘 (Disks)** 标签页: 直接删除，不需要这里的硬盘
6.  **CPU** 标签页:
    *   **核心 (Cores)**: `2`
7.  **内存 (Memory)** 标签页:
    *   **内存 (Memory (MiB))**: `2048` (1GB对于软路由来说已经非常充裕)
8.  **网络 (Network)** 标签页:
    *   **桥接 (Bridge)**: `vmbr0` 默认 
    *   **模型 (Model)**: `VirtIO (半虚拟化)` 默认
    *   **去掉防火墙的勾选**
    > `VirtIO`是专为虚拟化设计的驱动，相比模拟真实网卡（如Intel E1000），它的性能要高得多，CPU占用也更低。
9.  **确认 (Confirm)** 标签页: 检查所有配置无误后，点击 **"完成"**。


创建后可以在PVE中再添加一各纯虚拟网桥，用来作为所有虚拟机之间的通信方式：

`vim /etc/network/interfaces` ，添加以下内容：
```bash
auto vmbr1
iface vmbr1 inet static
        address 192.168.10.10/24
        gateway 192.168.10.1  # 软路由的LAN网络
        bridge-ports none
        bridge-stp off
        bridge-fd 0
```
然后在PVE的web管理界面添加这个刚创建好的网桥，作为软路由的LAN之一



#### 2. 导入磁盘并扩容

1.  **导入 ImmortalWrt 磁盘镜像**：回到 **PVE Shell (终端)**，执行以下命令 (请根据实际情况替换虚拟机ID、镜像文件名和存储ID):
    ```bash
    # 格式: qm importdisk <VM_ID> <源文件名> <目标存储ID>
    qm importdisk 100 /root/immortalwrt-23.img local-lvm
    ```
    > `qm importdisk` 是PVE提供的标准命令，用于将外部磁盘镜像（如我们下载的ImmortalWrt镜像）转换为PVE可以使用的虚拟机磁盘格式，并关联到指定的虚拟机。

2.  **在 Web 界面中挂载新磁盘**
    *   在左侧导航栏中，找到并点击你刚刚创建的 `100 (ImmortalWrt)` 虚拟机。
    *   进入 **"硬件 (Hardware)"** 页面。
    *   你会看到一个 **"未使用的磁盘0 (Unused Disk 0)"**。双击它。
    *   在弹出的窗口中，**总线 (Bus)** 类型选择 `VirtIO Block`，然后点击 **"添加 (Add)"**。
    *    **扩容虚拟磁盘**
         *   选中我们刚刚挂载的ImmortalWrt磁盘 (例如 `virtio0`)。
         *   点击上方的 **"磁盘操作 (Disk Action)"** 按钮，在下拉菜单中选择 **"调整大小 (Resize disk)"**。
         *   在弹出的窗口中，**增量 (Increment)** 字段输入你想要增加的容量。例如，输入 `2`，单位选择 `GB`，就表示在现有基础上增加2GB。对于软路由来说，总容量有2-4GB就非常充裕了。
         *   点击 **"调整磁盘大小 (Resize disk)"**。


3.  **设置引导顺序**
    *   进入 **"选项 (Options)"** 标签页，双击 **"引导顺序 (Boot Order)"**。
    *   在弹出的窗口中，**勾选**刚刚添加的新磁盘 (例如 `virtio0`)，并用鼠标**将它拖到第一位**。
    *   **取消勾选**其他的引导项 (如 `scsi0`, `net0`)。


硬件修改(如果有问题或操作失误时可能会用到)：
以 **分离并删除旧硬盘** 为例 : 
*   回到 **"硬件 (Hardware)"** 页面。
*   选中要删除的硬盘 (例如 `scsi0`)。
*   点击 **"分离 (Detach)"** 按钮。
*   再次选中这个已经分离的磁盘，点击 **"删除 (Remove)"** 按钮。


### 添加硬件直通

**直通USB端口 (按端口)**
*   **首先，将你的手机用USB线连接到你选定的NUC物理USB口，并开启USB共享。**
*   点击 **"添加 (Add)"** -> **"USB设备 (USB Device)"**。
*   选择 **"使用USB端口 (Use USB Port)"**。
*   在 **端口 (Port)** 下拉菜单中，你应该能看到一个代表你物理端口的选项 (例如 `1-2` 或 `Host Bus 1, Port 2`)，选中它。
*   点击 **"添加 (Add)"**。
  
  到此我们已经将手机所在的USB端口直接“连接”到了ImmortalWrt虚拟机。对于ImmortalWrt来说，它就好像真的物理上插着这些设备一样。

---

### 临时使用网线

在将网口作为最终的LAN之前，先临时将它作为WAN口，目的是让ImmortalWrt虚拟机能上网，以便下载并安装手机USB共享网络所需的驱动。

1.  **硬件配置与连接**

      * 用一根网线，将**NUC的物理网口**连接到您**主路由器的LAN口**上。
      * 没有宽带环境可以考虑开热点，使用路由器的中继模式，然后插上网线即可

2.  **ImmortalWrt内部配置**

      * 启动ImmortalWrt虚拟机，通过**PVE Console**进入命令行。
      * 用 `ip link show` 确认网卡名称（通常是 `eth0`）。
      * 编辑网络配置文件 `vi /etc/config/network`，将其内容**完全替换**为以下“临时上网”配置：
        ```
        config interface 'loopback'
                option device 'lo'
                option proto 'static'
                option ipaddr '127.0.0.1'
                option netmask '255.0.0.0'

        config interface 'wan'
                option device 'eth0'   # 使用物理网卡作为WAN口
                option proto 'dhcp'    # 从您的主路由器自动获取IP
        ```
      * 保存文件后，运行 `service network restart`。通过运行 `ping bilibili.com` 确认虚拟机已能上网。

3.  **安装驱动**

执行以下命令，安装所有需要的USB共享网络驱动：
```bash
opkg update
opkg install kmod-usb-net-rndis kmod-usb-net-cdc-ether kmod-usb-net usbutils
```


---


### USB共享网络

安装完所需驱动后，就可以将USB共享网络作为WAN口使用了，同时将有线网卡作为LAN口使用

1.  **硬件配置与连接变更**
      * 确保已经将USB直通到虚拟机：
        **关闭**ImmortalWrt虚拟机。在PVE的虚拟机`硬件`页面，点击`添加` -\> `USB设备`，将您手机要连接的那个**物理USB端口直通**给虚拟机。
      * **拔掉**之前连接在NUC物理网口和主路由器之间的网线。
      * 将**手机**通过USB线连接到NUC上那个被直通的端口，并**开启“USB网络共享”**。

2.  **ImmortalWrt最终配置**
      * 用 `ip link show` 确认接口名称，此时您应该能看到 `eth0` 和 `usb0`。
      * 编辑网络配置文件 `vi /etc/config/network`，将其内容**完全替换**为以下“最终目标”配置：
        ```
        config interface 'loopback'
        option device 'lo'
        option proto 'static'
        option ipaddr '127.0.0.1'
        option netmask '255.0.0.0'

        config globals 'globals'
                option ula_prefix 'fd14:7ef3:1ae9::/48'
                option packet_steering '1'

        config device
                option name 'br-lan'
                option type 'bridge'
                list ports 'eth0'
                list ports 'eth1'
                option ipv6 '0'

        config interface 'lan'
                option device 'br-lan'
                option proto 'static'
                option ipaddr '192.168.10.1'
                option netmask '255.255.255.0'

        config interface 'wan'
                option device 'usb0'
                option proto 'dhcp'
                option ipv6 '0'
        ```
      * 保存文件后，运行 `service network restart`。


    测试USB共享网络常用到的命令：

    ```bash
    ip a
    ls usb   # 需要安装 usbutils

    # 相关日志查看
    dmesg
    logread -f
    ```


3.  **最终验证**

      * 用一根网线将**笔记本电脑**连接到**NUC的物理网口**上。
      * 笔记本应该能成功获取到`192.168.10.x`的IP地址，并能通过手机共享的网络访问互联网。
      * 在笔记本浏览器访问 `http://192.168.10.1` 即可登录ImmortalWrt的管理后台。


---


### 自启和备份

将ImmortalWrt设置为PVE开机自启：直接在PVE的Web管理界面中就可以完成

1.  **登录PVE的Web管理界面**。
2.  在左侧的服务器视图中，找到并**点击您的ImmortalWrt虚拟机**（例如 `100 (ImmortalWrt)`）。
3.  在右侧的主窗口中，选择 **`选项(Options)`** 标签页。
4.  在选项列表中，找到 **`开机自启动 (Start at boot)`** 这一行，它默认是“否 (No)”。
5.  **双击这一行**，**勾选“开机自启动”**复选框。
6.  （可选）还可以设置“启动/关机顺序”和“启动延迟”。对于作为主路由的虚拟机，通常建议将其**启动顺序设置为 `1`**，这样PVE一开机就会最先启动它，确保网络尽快恢复。

现在，当NUC主机（PVE）每次开机或重启后，PVE都会自动启动这台ImmortalWrt虚拟机，无需手动启动。

---

#### **如何备份虚拟机，防止后续配置出错？**

PVE提供了非常强大的内置备份功能，可以将整个虚拟机（包括它的所有配置和虚拟硬盘）打包成一个文件，方便您随时恢复到某个健康的状态。

#### **方案A：手动备份（推荐在重大修改前执行）**

当准备对ImmortalWrt的网络配置等进行重大修改之前，强烈建议先做一个手动备份。

1.  **登录PVE的Web管理界面**。在左侧视图中，**点击您的ImmortalWrt虚拟机**。
2.  在右侧主窗口中，选择 **`备份`** 标签页。点击页面上方的 **`立即备份`** 按钮。
3.  在弹出的“创建备份”窗口中，您需要配置几个关键选项：
    * **存储 (Storage)**：选择您希望将备份文件存放在哪里。通常选择 `local`，它会存放在PVE主机本地的 `/var/lib/vz/dump/` 目录下。
    * **模式 (Mode)**：**对于作为路由器的虚拟机，推荐使用默认的 `快照 (Snapshot)` 模式。**
        * **快照 (Snapshot)**：备份速度非常快，几乎不中断虚拟机的运行。它会先给虚拟机拍一个快照，然后备份这个快照。这是最常用的模式。
        * **暂停 (Suspend)**：备份前会先将虚拟机暂停，备份完成后再恢复。会造成短暂的业务中断。
        * **停止 (Stop)**：备份前会先将虚拟机完全关闭，备份完成后再重新启动。中断时间最长。
    * **压缩 (Compression)**：同样默认即可，`ZSTD (fast)` 是一个速度和压缩率都非常均衡的好选择。
4.  点击 **`备份`** 按钮，备份任务就会在后台开始执行。您可以在下方的任务日志窗口中看到进度。

#### **方案B：计划任务自动备份**

还可以设置一个计划，让PVE在每天、每周或每月的固定时间自动为您备份虚拟机。

1.  在PVE的Web管理界面，导航到**`数据中心`** -> **`备份`**。
2.  点击`添加`按钮来创建一个新的备份任务。
3.  在弹出的窗口中进行配置：
    * **节点 (Node)**：选择 `pve`（您的PVE主机）。
    * **存储 (Storage)**：选择备份文件存放的位置。
    * **星期几 (Day of week)**：选择您希望在哪几天执行备份。
    * **启动时间 (Start Time)**：选择一个系统比较空闲的时间点，例如凌晨 `02:00`。
    * **选择虚拟机 (Selection mode)**：您可以选择备份所有虚拟机，或者手动选择要备份的虚拟机（在这里选择您的ImmortalWrt）。
    * **模式、压缩等选项**：和手动备份一样进行选择。
4.  点击`创建`，这个自动备份计划就设置好了。

#### **如何恢复备份？**

1.  在PVE中，选中这台虚拟机的`备份`标签页。
2.  您会看到一个备份文件列表。**选中您想要恢复的那个时间点的备份文件**。
3.  点击上方的 **`恢复`** 按钮。在弹出的窗口中，确认信息无误后，点击`恢复`。PVE会自动用备份文件覆盖当前的虚拟机状态。
4.  恢复完成后，重新启动虚拟机即可




---

## NUC8安装Ubuntu

Intel的NUC8i5BEK用来搞黑苹果性能可能不太够，所以打算换个Ubuntu试试。

### 准备工作

1. 下载Ubuntu镜像（如：`ubuntu-24.10-desktop-amd64.iso`）：[华为云下载](https://repo.huaweicloud.com/ubuntu-releases/24.10/)

2. 制作/烧录安装U盘, 我使用的是 [balenaEtcher](https://etcher.balena.io/), 下载完工具后插入U盘，然后选择镜像文件，点击`Flash!`即可。

---

### 安装Ubuntu

启动NUC8，按下`F2`进入BIOS设置，将 U 盘的启动优先级设置为最高，然后保存并退出。

选择安装系统后开始安装，安装过程中会有一些设置，这里不再赘述，如果发现 wifi 和蓝牙相关驱动报错先无视即可，安装完成后再手动安装相应驱动

安装完成后，可以安装一些常用的软件：
```bash
sudo apt install -y openssh-server
sudo apt install net-tools -y
```

注意：安装完成后，如果没有没有网线，可利用手机的 USB共享网络 来连接网络。





---

### 安装三方驱动

由于我的 NUC 买的时候就是硬改过的，所以 wifi 和 蓝牙 Ubuntu原生并没有驱动，安装系统后需要手动安装下驱动

```bash
sudo apt purge bcmwl-kernel-source
sudo apt-get install -y broadcom-sta-source
sudo apt-get install -y broadcom-sta-dkms
sudo apt-get install -y broadcom-sta-common
```

参照：
- https://bugs.launchpad.net/bugs/1878045
- https://bugs.launchpad.net/ubuntu/+source/bcmwl/+bug/1878045



---


## NUC8安装黑苹果

- 硬改方案：
- 原装硬件
