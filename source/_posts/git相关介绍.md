---
title: git相关介绍
date: 2026-12-14 01:28:58
tags: [git, github, gitee]
categories: Introduction
lang: zh-CN
mermaid: true
---

# Git相关介绍

## 一、要解决什么问题？

**问题场景：**当你修改代码时，可能会遇到以下情况：

- 想回到昨天能正常运行的版本，却发现已经把新代码直接覆盖了；
- 两个人同时修改同一份文件，只能靠“最终版、最终版2、真正最终版”来区分；
- 想试验一个新功能，又担心把能正常运行的代码改坏。

**版本控制系统（VCS）**就是为了解决这些问题而出现的：它记录**每一次变化**，让你能**回退、比较、并行开发和写作**。

<!-- more -->

版本控制有两代形态：

| 类型   | 代表 | 特点                                                         |
| ------ | ---- | ------------------------------------------------------------ |
| 集中式 | SVN  | 只有一个中心服务器，离线时无法提交，历史记录也全在服务器上   |
| 分布式 | Git  | 每个人的本地都有完整历史，离线时也可以提交、查看历史、切换分支 |

## 二、Git是什么？

**Git是一个分布式版本控制系统。**

其本质可以概括为三句话：

1. **Git是快照系统**：每次提交时，gIt会保存当时整个项目的一份快照，并不会只差异地记录“改了哪几行”；它通过内容寻址和去重来节省空间。
2. **Git是内容寻址的文件系统：**所有内容都按哈希值存储，一旦内容被改动，哈希值就会改变，因此可以防止篡改。
3. **Git的提交历史是一张有向无环图（DAG）**：每个commit都指向它的父提交；分支只是指向某个commit的指针。

后面所有命令都能理解成“移动指针、创建对象”。

### 2.1 核心构成要素

| 概念            | 含义                                             |
| --------------- | ------------------------------------------------ |
| 仓库 Repository | 由`.git`目录及其管理的整个项目，包含完整历史     |
| 提交 Commit     | 一次快照加一条说明，通过哈希值唯一标识           |
| 分支 Branch     | 指向某个commit的可移动指针，例如 `main`、`dev`   |
| Head            | 指向“你当前所在分支”的针织，也可以说是指针的指针 |
| 远程 Remote     | 另一个仓库的地址，通常就是GitHub或Gitee上的仓库  |
| 引用 Refs       | 分支、标签等“名字到commit”的映射                 |

### 2.2 最关键的模型：三区模型

这是Git命令体系的总纲，所有常用命令都可以放到这个模型里理解：

```plaintext
工作区 (Working Directory)      你正在编辑的文件
   │  git add
   ▼
暂存区 (Staging Area / Index)   准备提交的“候选快照”
   │  git commit
   ▼
本地仓库 (Repository, .git)     已提交的历史
   │  git push
   ▼
远程仓库 (GitHub / Gitee)
反向操作：
远程 ──git fetch/pull──▶ 本地仓库 ──git checkout/restore──▶ 工作区
```

## 三、GitHub与Gitee是什么？

很多人会把Git和GitHub混为一谈，其实它们的关系是：

Git是工具，GitHub和Gitee是代码托管平台。

|          | **Git**          | **GitHub**                                             | **Gitee**               |
| -------- | ---------------- | ------------------------------------------------------ | ----------------------- |
| **本质** | 本地版本控制工具 | 基于Git的在线托管与协作平台                            | 同左，国内平台          |
| **联网** | 不需要           | 需要                                                   | 需要                    |
| **提供** | 提交、分支、历史 | 仓库托管、PR（Pull Request）、Issue、CI/CD、社交化协作 | 同类功能，访问更快      |
| **归属** | 开源软件         | 微软旗下                                               | 开源中国（OSChina）旗下 |

```mermaid
flowchart LR
    subgraph 你的电脑
    	A[Git本地仓库]
    end
    subgraph 云端
    	B[GitHub / Gitee]
    end
    A <-->|push / pull| B
```

## 四、Git命令

### 4.1 配置

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
git config --global --list		# 查看配置
```

### 4.2 创建与获取仓库
```bash
git init                # 把当前目录变成 Git 仓库
git clone <url>         # 从远程完整复制一个仓库（含历史）
```

### 4.3 日常三区流转（使用频率最高）
```bash
git status              # 看当前状态：哪些改了、哪些已暂存
git add <file>          # 工作区 → 暂存区
git add .               # 暂存所有变化
git commit -m "说明"    # 暂存区 → 本地仓库（一次快照）
git commit -am "说明"   # 跳过 add（仅对已跟踪文件有效）
git diff                # 工作区 vs 暂存区
git diff --staged       # 暂存区 vs 最近一次提交
```

### 4.4 查看历史（理解“图”）
```bash
git log --oneline --graph --all   # 图形化看提交历史，最直观
git show <commit>                 # 查看某次提交的具体内容
git blame <file>                  # 看每一行是谁、哪次提交改的
```

### 4.5 分支（本质是指针）
```bash
git branch                 # 列出分支
git branch dev             # 新建分支（不切换）
git switch dev             # 切换到 dev（新命令）
git switch -c dev          # 新建并切换
git merge dev              # 把 dev 合并进当前分支
git rebase main            # 变基：把自己的提交“搬”到 main 之后（历史更线性）
git branch -d dev          # 删除分支
```

**记住：切换分支就是移动 HEAD；合并就是让两个 commit 图汇合。**

### 4.6 远程协作
```bash
git remote add origin <url>      # 关联远程仓库
git remote -v                    # 查看远程地址
git push -u origin main          # 首次推送并建立追踪关系
git push                         # 之后直接推
git fetch                        # 只下载远程更新，不合并
git pull                         # = fetch + merge（拉取并合并）
git pull --rebase                # 拉取并变基，历史更干净
```

**fetch 与 pull 是初学者最容易混淆的一对：fetch “只是取回”，pull “取回并合并”。**

### 4.7 撤销与回退（按场景区分，最易出错）

| 场景                       | 命令                               | 说明                                 |
| -------------------------- | ---------------------------------- | ------------------------------------ |
| 改乱了工作区，想还原       | `git restore <file>`               | 丢弃工作区修改（旧写法 checkout --） |
| 撤出暂存区                 | `git restore --staged <file>`      | 保留修改，只是取消暂存               |
| 撤销最近一次提交，保留改动 | `git reset --soft HEAD~1`          | 改动回到暂存区                       |
| 撤销提交，并取消暂存       | `git reset HEAD~1（默认 --mixed）` | 改动回到工作区                       |
| 彻底回到某个提交           | `git reset --hard <commit>`        | ⚠️ 丢弃所有未提交改动                 |
| 撤销已推送的提交           | `git revert <commit>`              | 生成一个“反向提交”，安全、不破坏历史 |

**记忆方法：reset 用于修改本地历史，revert 通过新增提交来撤销。只要内容已经推送到远程，就优先使用 revert。**

### 4.8 暂存现场与标记版本
```bash
git stash          # 把未提交的改动“收起来”
git stash pop      # 恢复出来
git tag v1.0.0     # 给某个提交打标签（发布版本常用）
git push --tags    # 推送标签
```

## 五、把概念串起来：一张可反复回顾的图和一句话
**一句话：**
Git 是分布式的快照版本控制系统；GitHub 和 Gitee 是基于 Git 的在线托管平台。
**一张图：**

```mermaid
%%{init: {"theme": "base", "themeVariables": {"fontFamily": "Microsoft YaHei, PingFang SC, sans-serif", "fontSize": "15px", "lineColor": "#B0BEC5", "textColor": "#263238"}, "flowchart": {"curve": "basis", "nodeSpacing": 55, "rankSpacing": 90}}}%%
flowchart LR
    W(["📝 工作区"])
    S(["📦 暂存区"])
    L(["🗂 本地仓库"])
    R(["☁️ GitHub / Gitee"])

    W -->|"git add"| S
    S -->|"git commit"| L
    L ==>|"git push"| R

    S -.->|"git restore"| W
    L -.->|"git restore --staged"| S
    L -.->|"git reset / revert"| W
    R -.->|"git fetch / pull"| L

    classDef work fill:#E3F2FD,stroke:#1565C0,stroke-width:2px,color:#0D47A1
    classDef stage fill:#FFF8E1,stroke:#F9A825,stroke-width:2px,color:#8D6E00
    classDef local fill:#E8F5E9,stroke:#2E7D32,stroke-width:2px,color:#1B5E20
    classDef remote fill:#F3E5F5,stroke:#6A1B9A,stroke-width:2px,color:#4A148C

    class W work
    class S stage
    class L local
    class R remote

    linkStyle 0 stroke:#2E7D32,stroke-width:2.5px,color:#2E7D32
    linkStyle 1 stroke:#2E7D32,stroke-width:2.5px,color:#2E7D32
    linkStyle 2 stroke:#1565C0,stroke-width:3px,color:#1565C0
    linkStyle 3 stroke:#EF6C00,stroke-width:1.6px,color:#EF6C00
    linkStyle 4 stroke:#EF6C00,stroke-width:1.6px,color:#EF6C00
    linkStyle 5 stroke:#EF6C00,stroke-width:1.6px,color:#EF6C00
    linkStyle 6 stroke:#EF6C00,stroke-width:1.6px,color:#EF6C00
```

**心智模型：**

- add、commit、push 是把变化向前推进；
- restore、reset、revert 是让变化后退；
- branch、switch、merge、rebase 是在提交图中移动指针；
- fetch、pull、push 是本地与远程之间的同步。

## 六、建议的学习路径

1. 先练熟“三区模型”：status → add → commit，并配合 `git log --oneline --graph`查看结果；
2. 再练分支：`switch -c` 新建分支、修改、`merge` 合并，观察图中的分叉与汇合；
3. 然后连接远程：在 Gitee 或 GitHub 建一个空仓库，clone、push、pull 走一遍；
4. 最后专门练习“回退”：用 soft、mixed、hard 和 revert 各试一遍，观察三区变化（建议在测试仓库中尝试）。

这样，Git 是工具、GitHub 和 Gitee 是平台、命令是操作对象之间的关系就完全清楚了。
