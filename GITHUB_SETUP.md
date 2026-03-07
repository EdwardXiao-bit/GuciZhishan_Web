# 将项目推送到 GitHub（guci-zhishan-web）

在 **PowerShell** 或 **命令提示符** 中，进入本项目目录后按顺序执行下面的命令。

## 1. 进入项目目录

```powershell
cd "c:\Users\Ed\Downloads\新建文件夹\新建文件夹"
```

## 2. 初始化 Git 并首次提交

```powershell
git init
git add .
git commit -m "Initial commit: 古瓷智缮 瓷器3D复原系统"
```

## 3. 在 GitHub 上创建仓库并推送

**方式 A：已安装 GitHub CLI（gh）**

```powershell
gh auth status
gh repo create guci-zhishan-web --public --source=. --remote=origin --push
```

若未登录，先执行：`gh auth login`

**方式 B：在网页上先建空仓库，再推送**

1. 打开 https://github.com/new  
2. Repository name 填：**guci-zhishan-web**  
3. 选 **Public**，不要勾选 “Add a README file”  
4. 点 **Create repository**  
5. 在本机执行（把 `你的用户名` 换成你的 GitHub 用户名）：

```powershell
git remote add origin https://github.com/你的用户名/guci-zhishan-web.git
git branch -M main
git push -u origin main
```

推送时如提示登录，使用 GitHub 账号或 Personal Access Token 即可。

---

完成后，仓库地址为：**https://github.com/你的用户名/guci-zhishan-web**
