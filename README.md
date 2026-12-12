# Hachile Bot Lab

<div align="center"><img alt="HTML, CSS and JavaScript" src="https://img.shields.io/badge/HTML-CSS_%2B_JavaScript-3a6687"> <img alt="GitHub Pages" src="https://img.shields.io/badge/Hosting-GitHub_Pages-334155"></div>

[访问展示站](https://bot.hachile.org/) / [本地预览](#本地预览) / [更新机器人资料](#更新机器人资料)

小五负责部分 QQ 群的日常管理，Ponylonia 是 Sky 页面里的机器马，Hachile 是同名站点的官方 QQ 机器人。页面把这三个身份放在一起，点击卡片上的 QQ 号即可复制。

这里保存展示页源码。要查看机器人服务的部署方式，请前往 [config-for-qq-bot](https://github.com/GPDdev/config-for-qq-bot)。

## 本地预览

页面无需构建。安装 Python 3 后，在仓库根目录运行以下命令。

```bash
python -m http.server 8000 --bind 127.0.0.1
```

打开 [本地页面](http://127.0.0.1:8000/#bots)，依次点击三张卡片的复制按钮。浏览器允许访问剪贴板时会显示复制结果，拒绝访问时会提示手动记录。

## 更新机器人资料

| 文件 | 维护内容 |
| --- | --- |
| [index.html](index.html) | 角色介绍、按钮文案、复制值和关联项目链接 |
| [script.js](script.js) | 读取 `data-copy`，调用剪贴板接口并显示临时提示 |
| [style.css](style.css) | 卡片布局和提示样式 |
| [CNAME](CNAME) | 展示站域名 |

修改账号时，请同步核对卡片上显示的号码与按钮的 `data-copy` 属性。提交改动前，把复制结果粘贴到本地文本编辑器核对一次。

## 许可

仓库未附独立的许可证文件。复用代码或角色素材前请先联系作者确认授权。
