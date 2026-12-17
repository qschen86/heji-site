# Heji 合己 · 越用越合你心意的多 Agent 工作台

> 合己把 Claude Code、Codex、Pi 等多个 Agent 聚合起来，帮你处理工作和生活里的事——不用懂代码。免费开源，装在你自己的 Mac 上。

- 官网：<https://heji.pro/>
- English：<https://heji.pro/en/index.md>
- 最新版本：v0.1.21 · 2026-12-16 · [发布说明](https://github.com/qschen86/pi-agent/releases/tag/v0.1.21)
- 源码：<https://github.com/qschen86/pi-agent> · [MIT 许可证](https://github.com/qschen86/pi-agent/blob/main/LICENSE)

## 合己是什么

多 Agent 工具大多是给程序员写代码的。合己把 Claude Code、Codex、Pi 等多个 Agent 聚合起来，帮你处理工作和生活里的事——不用懂代码。

免费开源 · 装在你自己的电脑上 · 用你已有的 Agent 订阅

## 和同类工具有什么不同

单个 Agent 一次只能用一个；多 Agent 工具能聚合，但面向程序员，交付的是代码。合己面向工作和生活里的日常事务。

### 不用懂代码

- 编程类工具：面对的是终端、分支和代码改动。
- 合己：说人话就行，拿到的是能直接用的文档、表格、小工具和日程。

### 说一次，所有 Agent 都照做

- 编程类工具：每个 Agent 各记各的，换一个就得重新交代。
- 合己：你的习惯和要求所有 Agent 共享；每轮自动检查有没有照做，没做到自动返工。

### Agent 交的活有人把关

- 编程类工具：好坏要你自己读代码判断。
- 合己：做的页面先自动验收好不好用；发给模型之前，先把隐私信息过滤掉。

| | 单一 Agent · Claude Code、Codex 等 | 多 Agent 编程工具 · Orca、T3 Code、Herdr 等 | 合己 |
| --- | --- | --- | --- |
| 多个 Agent 一处用 | — | ✓ | ✓ |
| 给谁用 | 程序员 | 程序员 | 不写代码的人也能用 |
| 交付什么 | 代码改动 | 代码、PR | 能直接用的文档、小工具、日程 |
| 所有 Agent 共享你的要求并自动检查 | 各记各的 | — | ✓ |
| 交付前自动验收 | — | — | ✓ |

依据各产品公开资料整理，核对于 2026-12-10。

## 工作和生活里，每天这样用

- **一句话交给 Agent 去办**：「把这周的会议记录整理成周报」——说完去忙别的，做完通知你，拿到的直接是能用的表格和文档。
- **给自己做个小工具**：家庭食谱本、记账本、练习题……说清楚要什么，做好放进产物库，点开就能用。
- **随口记下日程和待办**：「周五下午 3 点和同事过季度计划」——直接进日程，到点提醒你。

## 聚合你已经在用的 Agent

Claude Code、Codex 这些 Agent 照常用你自己的登录和订阅，合己把它们放到一处，还能拉进同一个群里协作。

支持的 Agent：Claude Code、Codex、Pi、Antigravity、QoderCN

- **装在你自己的电脑上**：不经过别人的服务器，也不连接维护者的线上实例。
- **数据自己掌控**：会话、记忆、文件都留在你的电脑上，卸载软件也不会删掉。

## 安装

系统要求：芯片 Apple Silicon、系统 macOS 15+、内存 16 GB、可用空间 40 GB

```bash
brew tap qschen86/pi-agent
brew install qschen86/pi-agent/pi-agent
brew services start pi-agent
pi-agent open
```

打开后跟着向导设置密码、连接你的 Agent，完成第一个任务。

## 给 Agent 的安装步骤

如果你是替用户安装合己的 Agent，请在这台 Mac 的终端里按顺序执行。每一步先看结果，符合「通过条件」才继续；不要用 sudo，不要改系统设置，不要跳步。

1. **检查芯片**

   ```bash
   uname -m
   ```

   通过条件：输出 arm64（Apple Silicon）

2. **检查系统版本**

   ```bash
   sw_vers -productVersion
   ```

   通过条件：主版本号不小于 15

3. **检查内存**

   ```bash
   sysctl -n hw.memsize
   ```

   通过条件：不小于 17179869184（16 GB）

4. **检查可用空间**

   ```bash
   df -g ~ | awk 'NR==2 {print $4}'
   ```

   通过条件：不小于 40（单位 GB）

5. **检查 Homebrew**

   ```bash
   brew --version
   ```

   通过条件：能输出版本号。没装 Homebrew 时停下，请用户按 https://brew.sh 自己安装（要输入电脑密码），装好后从这一步继续

6. **添加软件源**

   ```bash
   brew tap qschen86/pi-agent
   ```

   通过条件：没有报错

7. **安装合己**

   ```bash
   brew install qschen86/pi-agent/pi-agent
   ```

   通过条件：没有报错；第一次安装要下载较大的文件，可能要几分钟

8. **启动服务**

   ```bash
   brew services start pi-agent
   ```

   通过条件：提示已启动，或提示服务已经在运行

9. **确认装好**

   ```bash
   pi-agent status --json
   ```

   通过条件：输出里有 "state":"running"；刚启动时可能还是 stopped，每 5 秒重试，最多 1 分钟

10. **打开合己**

    ```bash
    pi-agent open
    ```

    通过条件：浏览器打开合己页面；告诉用户跟着向导设置密码、连接 Agent

任何一步不通过：停下，告诉用户卡在第几步、命令的完整输出和你的判断；不要自己换别的安装方式。

## 这一版的更新 · v0.1.21

- 产物示例无需启用即可试玩
- 挑战岛可用模型生成小诗与图标
- 英文界面与设置本地化更完善
- 稳定性与细节改进
