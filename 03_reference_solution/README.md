# 参考实现 · 运行和核验
在包根目录执行 `cd 03_reference_solution && python3 -m http.server 8080 --bind 127.0.0.1`，用 Chrome 110+ 打开 http://127.0.0.1:8080/ 。Python 3.9+ 仅用于本地预览；无须安装包。也可直接打开 dist/index.html。刷新保持请用固定 HTTP 源，file 模式下存储由浏览器决定。中文显示使用本机系统字体。若一开始不能播放，请检查系统减少动态偏好及静态勾选。

|需求|实现|检查|
|---|---|---|
|第一轮：标识、双浪、盏、日、定帧|index.html 的 art、bowl、type；styles.css 的 stage|V1–V3，重播后看终帧|
|第二轮：曲线、裁切、波形|src/store.js 的 phase/ease/wave；src/app.js 的 paint|Q1–Q4；选字标拖到 1550|
|双向时间、末尾重播|tick、stop、seek|F3、Q6|
|筛选、计数、详情与编辑|select、render、valid、form.onsubmit|V4、F1–F2、Q5|
|导出|export.onclick，Blob 本地下载|F4|
|第三轮：空态、窄屏、键盘|render、媒体查询、原生表单|V5–V6、F5|
|静态、偏好更新、恢复|still、media.onchange、save、restore|F5–F6|

输入 Schema 见 ../02_inputs/docs/rules.md；store.js 内嵌 score.json 初始值以供离线使用。若修改输入同步更新 defaults。保存键 tide.score.v1 仅含三个 id 对应的整数时长及 static 布尔值。演示流程：恢复默认 → 重播 → 拖动 → 选轨 → 修改时长并应用 → 导出 → 静态模式。点击轨道只切换详情，不改变进度。

在本目录执行（Node 18+，无需 npm）：
- `node scripts/verify.mjs` 检查整包结构、数值和打包一致性。
- `node scripts/browser.mjs` 使用临时本地测试页和两个固定宽度 iframe 验证真实 DOM，包含计时抽样，不修改成品。
- `node scripts/shot.mjs` 重绘 screenshots 三张截图；建议 `node scripts/shot.mjs /tmp/proofs` 另存，避免不同系统字体导致原包哈希改变。以上两条需可正常启动的无头 Chromium，默认命令 chromium，可用 CHROME 环境变量指定可执行路径，正常动效偏好。脚本在系统临时目录使用独立测试配置。
- `node scripts/build.mjs` 可选重新内联 CSS 和 JS 到 dist/index.html；启动无需执行。验收前不要改动受校验文件。
