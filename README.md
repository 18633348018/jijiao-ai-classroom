# 冀教版 AI 课堂 · 学习机版

一个单文件（`index.html`）的智能学习网页：按 **冀教版目录** 选课，由页面内的 AI 老师盯着课件屏一步步讲，讲到哪儿你能随时**用语音打断、追问**，老师就从你没听懂的那一步接着讲。

## 功能

- **教材目录选课**：冀教版数学 1–9 年级 18 册、英语（2024 版，三上 / 三下 / 四上），先选册、再选课时。
- **学习机外观**：深色平板外壳 + 顶部状态栏（时钟 / 课程名 / 信号电量）+ 智慧岛摄像头 + 底部工具条 + 中间大语音键 + 右侧「AI 1 对 1」讲解栏。
- **课件屏**：像投影幕一样的讲解区，随步骤自动翻页（标题 / 要点 / 板书胶囊 / 正在讲哪句 + 动态演示），可手动上一页下一页。
- **真人语音讲解**：默认走在线真人音色（无需 key），失败自动降级浏览器音色；支持 `0.8x–1.3x` 语速。
- **语音打断与追问**：讲课时随时说话即可打断，说「这里没听懂 / 再讲一遍 / 下一步」，老师按你卡住的那一步重新讲；不想说话也能打字。
- **拍题讲题**：摄像头对作业拍照 → 圈出题目 → 只把圈内的题干发给模型 → 逐步讲解（摄像头不可用时可用示例题演练）。
- **可接入自己的模型**：设置里填 Base URL / 模型 / API Key（OpenAI 兼容接口），或走本地代理；不填则使用页面内置的演示课件，离线也能跑通全流程。

## 使用

1. 双击 `index.html`，浏览器直接打开（Chrome / Edge 最佳）。
2. 点「目录」选册 → 选课时 → 「讲这一课」。
3. 讲课时想插话，按中间绿色话筒键或直接说话；说「继续」老师会接着往下讲。
4. 右上「设置」里可换语音引擎、语速、模型接口。

## 借鉴的开源资源（GitHub）

页面是照着 GitHub 上几份「AI 白板讲题」开源实现的做法写的，只取机制，不引入它们的代码或依赖：

| 项目 | 亮点 | 本项目对应实现 |
| --- | --- | --- |
| [molly554/whiteboard-ai-tutor](https://github.com/molly554/whiteboard-ai-tutor)（~670★，MIT） | 模型只输出绘图 JSON（write / line / rect / ellipse / path / erase），浏览器把它播成「手写」，学生随时可打断 | 课件屏图形「落笔」：SVG 描边按路径长度逐条画出；板书逐字落笔 |
| [Johnson-Durui/Companion-Space](https://github.com/Johnson-Durui/Companion-Space)（~1k★，Apache-2.0） | 划出卡住的那句就开讲；先问你怎么想、边讲边画、最后你自己讲一遍；记下误解过几天再问 | 语音打断后从卡住的那一步接着讲；每步讲完问一句「懂了吗」；结尾请你复述 |
| [zicojiao/ai-math-tutor](https://github.com/zicojiao/ai-math-tutor)（MIT） | 语音优先的数学辅导：读白板、和学生对话、在共享画布上写步骤 | 拍题 → 圈题 → 语音讲解 + 画布式课件翻页 |
| [BaronCyrus/dsh-aha-tutor](https://github.com/BaronCyrus/dsh-aha-tutor)（MIT） | 手写黑板上边写边讲，课程按学生定制 | 板书胶囊 + 逐字书写动画 |

**教材数据**：

- 初中数学 1–9 年级、小学英语三上/三下：冀教版目录，内置在 `#courseData`。
- **冀教版英语七年级上册 8 个 Unit、268 个单词**：取自开源项目 [youanzhan25-debug/jijiao-grade7-flashcards](https://github.com/youanzhan25-debug/jijiao-grade7-flashcards)（该仓库未标注 LICENSE，词表仅用于个人学习演示；要公开发布请自行替换或联系作者授权）。词表在 `engWords.json`，由 `extract-words.js` 从上游页面提取，`patch-words.js` 注入 `index.html` 的 `#engWords` 数据块。
- 每个 Unit 按每 6 个词拆成一课（词汇 A/B/C），课的讲解脚本由 `engWordPlan()` 用真实词义生成：读词 → 词性词义 → 小听写 → 串句 → 复习作业。

**维护词表**：改了 `engWords.json` 后跑一次 `node patch-words.js`，再发布即可。

## 照着做的产品做法（抖音学习机测评里被反复提到的）

| 产品 / 做法 | 别的机器怎么做的 | 本页面对应 |
| --- | --- | --- |
| 小度高思版 | 第一次听课不让拖动进度，必须跟着老师思路走一遍 | **专注模式**：第一轮讲课时课件翻页按钮禁用，讲完解锁，设置里可关 |
| 小猿学练机 | 拍照识题 → 讲题 → 举一反三推同类题；背单词有闭环 | 拍题 → 圈题 → 讲题；词汇课「测一测」闭环 |
| 松鼠 AI / 科大讯飞「AI 精准学」 | 知识点颗粒度 + 测评 + 按掌握度给内容 | 每课讲完自动出 3 道题，答错记进薄弱词，下次进这一课先摆出来 |
| 作业帮 | 薄弱点专练、错题再练 | `jx_weak_v1` 本地记录错词次数 |

## 技术

纯原生 HTML + CSS + JavaScript，无构建、无框架、无外部依赖，所有数据内联在 `<script type="application/json" id="courseData">` 与本文件内。

- 语音合成：在线真人音色（`fanyi.baidu.com/gettts`）→ 失败降级 `speechSynthesis`。
- 语音识别：`webkitSpeechRecognition`（国内建议 Edge；Chrome 有时报 `network`）。
- 课件动画：内联 SVG 随步骤切换，无第三方库。

## 部署到 GitHub Pages

```
# 以本目录为仓库根
git init
git add .
git commit -m "feat: 冀教版 AI 课堂 学习机版（课件屏 + 真人语音 + 语音打断）"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

推送后在仓库 **Settings → Pages** 里把 Source 选为 `main` 分支 `/ (root)`，几分钟后即可用
`https://<你的用户名>.github.io/<仓库名>/` 打开（入口文件就是根目录的 `index.html`）。

## 说明

- 摄像头与麦克风需要 `https` 或 `localhost` 才能授权；GitHub Pages 是 https，可直接用。
- 在线真人语音依赖第三方公开朗读接口，若某天不可用，页面会自动切回浏览器音色，不影响讲课流程。
- 课文内容为演示课件，可按 `courseData` 的结构补充自己的教材目录与讲解脚本。
