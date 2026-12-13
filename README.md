# Grok Imagine · 图片与视频 API

[English](README.en.md)

比较 Grok Imagine 图片、视频及 Lite 的输出规格，生成请求并用任务 ID 查询进度和下载结果。

[打开工具](https://modb-api.github.io/grok-imagine-api/) · [模型选型手册](https://github.com/Modb-API/ai-model-guide) · [ModbAPI 模型与价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=grok-imagine-api&utm_content=readme)

下载仓库后直接打开 `index.html` 即可离线使用。全部计算在浏览器本地完成，支持复制或下载结果。无需安装依赖，页面不收集密钥。

### 1. 先交一条短片

选择 1.5、3 秒和 480p，执行一次命令并保存返回的 id。基础版最高 720p，1.5 支持原生 1080p，Lite 的 1080p 由 720p 放大。

### 2. 按 ID 取回视频

在任务框填入 id，工具自动切换到查询与下载模式。查询失败先核对任务 ID 和令牌归属，避免重复提交。

### 3. 生成静帧

切换到图片模型后不再传视频参数。比较相同主体在图片与视频首帧中的构图、轮廓和色调。

本页仅生成示例。执行前在自己的终端设置 MODB_API_KEY。每次执行生成命令都可能产生费用。

## 资料与适用范围

[Grok 图片](https://help.modbapi.com/image/grok-imagine/images/) · [Grok 视频](https://help.modbapi.com/image/grok-imagine/videos/)

模型与协议按 2026-12-13 的公开目录整理，实际权限以当前分组为准。反馈问题时请附上输入条件和预期结果，移除个人数据与密钥。

## 怎样判断视频清晰度？

记录请求参数和成片实际宽高，再对照同一时间点的文字边缘与运动细节。

[Grok Imagine Video 1.5 与 Lite：1080p 怎么看？](https://modb-api.github.io/ai-model-guide/guide-grok-hd.html) · [grok-imagine-video-1.5](https://modb-api.github.io/ai-model-guide/grok-imagine-video-1.5.html) · [grok-imagine-video-1.5-lite](https://modb-api.github.io/ai-model-guide/grok-imagine-video-1.5-lite.html) · [Seedance API · 分镜工作台](https://modb-api.github.io/seedance-api/) · [Nano Banana API · 构图实验室](https://modb-api.github.io/nano-banana-api/)
