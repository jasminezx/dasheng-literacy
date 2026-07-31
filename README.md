# 大圣识字 · 儿童成长工作台

验证问题：**5 岁孩子在 iPad 横屏上，能否连续使用一个月的“故事 → 认字 → 间隔复习 → 搭积木奖励”体验？**

这是体验验证稿，不是正式应用。三种布局通过底部黑色切换器或 URL 参数切换：

- `?variant=A`：沉浸舞台（推荐起点）
- `?variant=B`：亲子绘本
- `?variant=C`：积木工作台

## 运行

```powershell
npm run dev
```

然后在电脑浏览器打开 <http://127.0.0.1:4173/?variant=A>。

## 预生成语音小样

30 天课程使用 `edge-tts` 预生成语音。网页优先播放 `assets/audio` 中的 MP3，未命中的临时反馈继续使用浏览器系统语音。

```powershell
npm run setup-audio
npm run generate-audio
```

`scripts/build_audio_cues.js` 会从课程内容自动整理台词到 `scripts/audio-cues.json`；默认统一使用晓晓音色（与 `day01-intro.mp3` 相同），修改课程后运行 `npm run generate-audio` 即可补齐音频。

命令行还会打印一个 `http://局域网地址:4173`。让 iPad 与电脑连接同一 Wi-Fi，在 iPad Safari 中打开该地址即可触控体验；如果 Windows 防火墙拦截，需要允许本地网络访问。它仍是网页原型，不是已安装的 iPad App。

## GitHub Pages 发布

仓库已经包含 `.github/workflows/pages.yml`。将本目录推送到 GitHub 的 `main` 分支，并在仓库的 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**，以后每次推送都会自动发布。

项目站点地址通常为：

```text
https://你的用户名.github.io/仓库名/
```

在 iPad Safari 打开发布地址后，点击“分享 → 添加到主屏幕”，即可像应用一样从桌面启动。它仍然是网页应用，不是通过 App Store 安装的原生应用。

## 原型边界

- 所有状态只在内存中，刷新即清空。
- 月份地图包含 30 天、64 个计划新字和 6 个复习关卡；学习进度仍然只保存在内存中。
- 中文旁白使用设备浏览器的临时语音，不代表最终配音质量。
- 西游伙伴包含孙悟空、猪八戒、沙和尚和唐僧。系统按天自动轮换角色和孙悟空的三套造型，不要求孩子选择；每位角色都有六帧动作，并由学习环节自动触发日常、大哭、生气、开怀大笑等情绪。
- 没有账号、数据存储、真正的自适应算法或内容后台。
- 选定布局并完成儿童实测后，应记录结论并重写正式版本。
