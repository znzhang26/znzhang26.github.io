# Zining Zhang · Periwinkle

英文个人学术网站，使用 Astro、TypeScript、原生 CSS 和静态输出。首页为 `/`，论文、活动和简历分别位于 `/publications/`、`/activities/` 和 `/cv/`。所有资源以网站根目录为基准。无需数据库、登录、第三方字体服务或密钥。

## 运行和检查

在 `website` 内使用 Node.js 和 npm。建议采用 Node.js 22 LTS 的较新版本。本次本机使用 Node.js 23.3.0 和 npm 10.9.0。

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

已有依赖时可省略安装。开发版在 [127.0.0.1:4321](http://127.0.0.1:4321/) 自动刷新。在另一个终端进入同一目录，检查并预览静态构建。

```sh
npm run check
npm run build
npm run preview -- --host 127.0.0.1 --port 4322
```

在 [127.0.0.1:4322](http://127.0.0.1:4322/) 查看构建版本。修改源码后重新构建并刷新。终端内按 Ctrl+C 停止对应服务。不要手改自动生成的 `dist/`。静态页面须通过本地 HTTP 服务访问。

## 内容维护

| 更新内容 | 文件与方法 |
| --- | --- |
| 个人资料、身份、CV、页脚 | 编辑 `src/data/profile.ts`。姓名下的身份行由 `profile.roles` 生成。导航与联系栏共用 `profile.cv`。内容实际变更时同步修改 `updated`，使用 YYYY-MM-DD。 |
| Bio | 定稿三段位于 `src/pages/index.astro` 的 `.bio`。导师、学校、实验室链接从 profile 读取。 |
| 论文和专利 | 在 `src/data/publications.ts` 的 publications 数组中复制同类型记录。保留唯一的英文短 id，避免破坏新闻锚点。按原文填写 title、authors、venue、year、category。独立页按年份倒序，同年遵循数组顺序。默认展示完整列表，再次点击选中分类或使用 Clear filter 可恢复列表。 |
| 首页排序 | 为精选条目设置 short 和不重复的数字 selected，数字小的排在前面。删除这两个字段即可仅保留归档。相同项目的论文和演示各用独立记录。 |
| 共同贡献、奖项与引用 | 在对应作者名后保留 * 或 †，用 note 说明。award 仅填可核实奖项。awardHighlight 为 true 时，奖杯与奖项文字使用亮橘色。doi 填无空格标识符，配合 book 或 journal 生成 BibTeX。其余资源用 links 指向已核对的地址。 |
| 研究封面 | 把优化过的 WebP 放进 `public/media/`，media 写无后缀的文件名，alt 用英文说明研究内容。组合图见 `src/components/Media.astro`，裁切位置和宽高比见 `src/styles/content.css`。首页双栏布局中，`.selected .media` 随右侧文字和按钮的总高度伸缩。 |
| 短视频 | 有获准使用的短片时，将无声 MP4 放在 `public/media/`，在 preview 写入如 `/media/dolphins.mp4` 的路径。缺少短片时省略 preview，仍可使用 links.Video。 |
| News | 在 `src/data/profile.ts` 的 news 中加入日期和英文句子。date 使用 YYYY-MM 或 YYYY-MM-DD，程序按日期倒序，默认显示五条。用一对方括号包住要链接的文字并添加 href。 |
| 活动与学术服务 | 在 `src/data/activities.ts` 维护服务、教学、指导与报告。Workshop 复用成果中 Workshops 记录和 dateLabel，现有两项均由本人牵头。其他角色需同步修改 `Entry.astro` 的角色显示。首页 Service 用 `serviceSummary`，活动页用 `sections`。两页共用职务和审稿记录，更新审稿经历时只需修改 `conferences` 和 `journals` 两个数组。Outreach 与教学、指导均在活动页展示。 |
| 主题、排版 | `src/styles/base.css` 管理色值、字体、导航和首页介绍，`src/styles/content.css` 管理列表、筛选与子页。头像的粒子渐变、装饰轨道与波纹见 `src/components/Portrait.astro`。 |

新闻示例使用现有的公开记录。

```ts
{ date: '2024-08-01', text: '[JetUnit] was accepted to UIST 2024.', href: '/publications/#jetunit' }
```

## 公开版本前的复核

- **CV** 导航和首页联系栏在当前页面打开 `/cv/`，Download PDF 提供 `public/cv.pdf` 原件。更新时替换这份 PDF，然后在 website 下运行 `python3 scripts/render-cv.py`，最后执行 `npm run build`。转换脚本需要 PyMuPDF（本次用 1.28.2）。同时保留生成的 `public/media/cv/` 与 `src/data/cv.json`，以同步矢量页、可选文字和链接。常规构建会核对 PDF 与预览版本，无需 Python。
- **研究记录** TangibleSite 按 CHI 2026 论文标明共同贡献。未核实早期短文的独立书目信息，暂未另列。Mentoring 仅写指导层次。CHI 2027 workshop 标记为未来活动，结束后需更新。
- **链接** 实验室六篇 PDF、代码仓库、专利页和 UIST workshop proposal 通过 HTTP 检查。DOI 可解析，但 ACM、MDPI、Hindawi 返回 403，IEEE 返回 202。[2021 年期刊文章](https://www.mdpi.com/1165376) 和 [LinkedIn](https://www.linkedin.com/in/zining-zhang/) 分别返回 403、999。发布前建议从日常浏览器复核。DOI 具体地址可在论文页点击查看。
- **视频** 本地仅 2021 年海豚运动研究带有可播放的静音预览。[TherMosaic](https://www.youtube.com/watch?v=v9pHMYqlrwg)、[JetUnit](https://www.youtube.com/watch?v=ES31QBIXrLQ)、[PCB Renewal](https://www.youtube.com/watch?v=Vnjr6-BfoNI)、[SolderlessPCB](https://www.youtube.com/watch?v=legkxug_Dg0) 的外部视频页返回 200，未验证实际流媒体播放。
- **素材** 头像来自 [UIST workshop](https://haptics-beyond-vibration.github.io/pics/zining.jpg)。研究图使用[实验室](https://smartlab.cs.umd.edu/)公开的项目照片、论文配图与[原站](https://znzhang.com/projects/)实验图，两个 workshop 使用各自网站的宣传图。TherMosaic 将论文中的两张实拍并排展示。Doctoral Symposium 条目用两个已公开项目的装置图说明研究方向。姓名使用 Josefin Sans（字重由 `--name-weight` 控制），正文使用 Barlow，栏目标题保留 Source Serif 4。字体与许可存于 `public/fonts/`。仅向 public 放入确认可公开的素材。
- **验收** 查看 1536×1024、1280×800、768×1024、390×844 下的布局，检查 320px 窄屏、浅色与深色、Tab 和 Escape、返回首页锚点、News 展开、各类筛选、BibTeX 复制与本地预览。截图放在工程公开目录外。此版本未执行部署。
