import { head, page, start, finish } from "./site.mjs";
import { optic } from "./art.mjs";
const origin = "https://splinterlight.win",
  gh = "https://github.com/SpliterLight",
  urls = [];
start();
for (const zh of [false, true]) {
  const t = (a, b) => (zh ? b : a),
    prefix = zh ? "zh/" : "",
    local = (path) => "/" + prefix + path,
    tools = "https://tools.splinterlight.win/" + prefix;
  const nav = [
    ["products/", t("Products", "产品")],
    ["open-source/", t("Open source", "开源")],
    ["blog/", t("Journal", "博客")],
    ["about/", t("About", "关于")],
    ["contact/", t("Contact", "联系")],
  ];
  const legal = [
    ["privacy/", t("Privacy", "隐私政策")],
    ["terms/", t("Terms", "服务条款")],
  ];
  function render(path, title, desc, body) {
    urls.push(prefix + path);
    const links = (items) =>
      items
        .map(
          ([p, label]) =>
            `<a ${p === path ? 'aria-current="page"' : ""} href="${local(p)}">${label}</a>`,
        )
        .join("");
    const brand = `<a class="brand" href="${local("")}"><img src="/logo.svg" width="40" height="40" alt="">SpliterLight</a>`;
    page(
      prefix + path,
      head(title + " · SpliterLight", desc, origin, path, zh) +
        `<body>
 <header>${brand}<nav>${links(nav)}</nav><div class="modes"><a href="/${zh ? "" : "zh/"}${path}" hreflang="${zh ? "en" : "zh-CN"}">${t("中文", "EN")}</a><button id="theme" aria-label="${t("Switch theme", "切换主题")}">☼</button></div></header>
 <main>${body}</main>
 <footer><div>${brand}<p>© 2026 SpliterLight</p></div><div>${links(nav)}${links(legal)}<a href="${gh}">GitHub ↗</a></div></footer></body></html>`,
    );
  }
  const btn = (href, text) =>
    `<a class="button" href="${href}">${text} <span>↗</span></a>`;
  const mail = (address) =>
    `<a href="mailto:${address}@splinterlight.win">${address}@splinterlight.win</a>`;
  const intro = t(
    "An independent studio building open-source software for developers. Our first 28 tools run right in your browser.",
    "一个人的开源软件工作室，专注开发者工具。第一款产品让你直接在浏览器里完成 28 种常用操作。",
  );
  const cards = [
    [
      "json",
      "{ }",
      t("Format JSON", "整理 JSON"),
      t(
        "Turn a dense API response into something you can read.",
        "给接口返回的 JSON 加上缩进，快速看清嵌套结构。",
      ),
    ],
    [
      "qr",
      "▦",
      t("Make a QR code", "生成二维码"),
      t(
        "Share a link across devices with a downloadable PNG.",
        "把链接做成可下载的 PNG，方便手机扫码。",
      ),
    ],
    [
      "compress",
      "▧",
      t("Compress an image", "压缩图片"),
      t(
        "Resize a screenshot and export it as WebP, PNG or JPEG.",
        "调整截图大小，导出 WebP、PNG 或 JPEG。",
      ),
    ],
  ];
  const shelf = `<section class="shelf"><div class="line"><h2>SpliterLight Tools</h2><a href="${tools}">${t("All 28 tools", "全部 28 个工具")} ↗</a></div><div class="cards">${cards.map(([id, icon, title, desc]) => `<a href="${tools}#${id}"><i>${icon}</i><h3>${title} <span>↗</span></h3><p>${desc}</p></a>`).join("")}</div></section>`;
  const slogan = t("Small tools. Clear focus.", "轻巧工具，专注创造。");
  render(
    "",
    slogan,
    intro,
    `<section class="hero"><div class="copy"><div class="kicker"><b></b> ${t("INDEPENDENT SOFTWARE STUDIO", "独立软件工作室")}</div><h1>${t("Small tools.<br><em>Clear focus.</em>", "轻巧工具。<br><em>专注创造。</em>")}</h1><p>${intro}</p><div class="actions">${btn(tools, t("Explore tools", "打开工具箱"))}<a href="${gh}/tools">${t("View source", "查看源码")} ↗</a></div></div><div class="art">${optic()}<small>FIG. 01 &nbsp; / &nbsp; ${t("DISPERSION", "色散")}</small></div></section>${shelf}`,
  );
  function article(index, desc, content) {
    const [path, title] = [...nav, ...legal][index];
    render(
      path,
      title,
      desc,
      `<article><div class="kicker"><b></b> SPLITERLIGHT / 0${index + 1}</div><h1>${title}</h1><p class="lead">${desc}</p>${content}</article>`,
    );
  }
  const sections = (rows) =>
    rows
      .map(([a, b]) => `<section><h2>${a}</h2><p>${b}</p></section>`)
      .join("");
  article(
    0,
    t(
      "A browser toolbox for everyday work with data, text and images. Free to use, with no sign-in.",
      "处理数据、文字和图片的浏览器工具箱。免费使用，无需登录。",
    ),
    btn(tools, t("Open SpliterLight Tools", "打开工具箱")) + shelf,
  );
  article(
    1,
    t(
      "Read the code, report a bug or improve a guide.",
      "查看源码、反馈问题，或补充一篇使用指南。",
    ),
    sections(
      [
        [
          "Tools",
          t(
            "Explore the transformations, tests and image pipeline.",
            "查看数据转换、测试和图像处理代码。",
          ),
        ],
        [
          "Website",
          t(
            "This bilingual site builds to static files using Node.js.",
            "本中英文网站使用 Node.js 生成静态文件。",
          ),
        ],
        [
          "Docs",
          t(
            "Learn the formats and limits of each tool.",
            "了解工具的输入格式与限制。",
          ),
        ],
        [
          "Labs",
          t(
            "Small experiments before they join the toolbox.",
            "在实验室里试用还没进入工具箱的想法。",
          ),
        ],
      ].map(([name, d]) => [
        `<a href="${gh}/${name.toLowerCase()}">${name} ↗</a>`,
        d,
      ]),
    ),
  );
  article(
    2,
    t("Notes from building SpliterLight.", "记录做工具过程中的取舍。"),
    sections([
      [
        t("Why our first tools run locally", "第一批工具为什么在本地运行"),
        t(
          "A JSON sample can contain customer details. A screenshot can show an internal URL. A formatter or image compressor needs the data, but its operator does not. That shaped the design of Tools.",
          "JSON 样本可能含客户信息，截图里也可能有内部网址。格式化和压缩需要读取这些内容，运营者却无需接触它们。这个区别决定了工具箱的设计。",
        ),
      ],
      [
        t(
          "A separate thread for regular expressions",
          "给正则表达式单独开一个线程",
        ),
        t(
          "A short pattern can take a very long time on certain input. We run each test in a Web Worker and stop it after one second. Try a smaller sample if the timeout fires.",
          "某些短表达式遇到特定输入时也会执行很久。我们把每次匹配放进 Web Worker，一秒后仍未结束就终止。遇到超时可以缩小样本重试。",
        ),
      ],
      [
        t("The trade-off", "本地计算的限制"),
        t(
          "Your device supplies the memory. We cap image inputs at 20 MB and 32 megapixels. For a large photo, first export a smaller copy and keep the original.",
          "内存来自你的设备。图片限制为 20 MB、3200 万像素。处理大图时建议先导出小一号的副本，保留原件。",
        ),
      ],
    ]),
  );
  article(
    3,
    intro,
    sections([
      [
        t("One person, one toolbox", "一个人，一个工具箱"),
        t(
          "SpliterLight is a one-person software project. I build small utilities for tasks I repeat while working with APIs, files and web interfaces.",
          "我独自维护 SpliterLight，把调试接口、处理文件和开发网页时反复做的操作写成小工具。",
        ),
      ],
      [
        t("What comes next", "下一步"),
        t(
          "I am exploring AI-assisted workflows and hosted software. The starting point is a task that someone can try, inspect and improve.",
          "我在探索 AI 辅助开发和在线软件服务。每个想法都从一个可以动手试用、查看源码和改进的任务开始。",
        ),
      ],
    ]),
  );
  article(
    4,
    t(
      "Email the studio. Please remove personal information and secrets from examples.",
      "欢迎写信。请先从示例里移除个人信息与凭据。",
    ),
    sections([
      [t("General inquiries", "一般咨询"), mail("hello")],
      [t("Product support", "产品支持"), mail("support")],
      [t("Private vulnerability reports", "漏洞私下报告"), mail("security")],
      [t("Privacy requests", "隐私请求"), mail("privacy")],
    ]),
  );
  article(
    5,
    t(
      "This notice covers the SpliterLight website and Tools. Updated 26 December 2026.",
      "本说明适用于 SpliterLight 官网和工具箱。更新于 2026 年 12 月 26 日。",
    ),
    sections([
      [
        t("Tool input", "工具输入"),
        t(
          "Text and images are processed in your browser. Our tools do not send their contents to a server. Clear the fields or close the tab when finished. Your downloads and clipboard remain under your control.",
          "文字与图片由浏览器处理。工具不会把内容传给服务器。结束后可清空输入或关闭标签页。下载文件及剪贴板由你管理。",
        ),
      ],
      [
        t("Site visits", "网站访问"),
        t(
          "Cloudflare delivers the sites and may process IP addresses and request details for security and performance. Cloudflare Web Analytics measures visits and page performance when enabled. We store your theme preference in local storage.",
          "Cloudflare 提供托管服务，可能为安全与性能处理 IP 地址及请求信息。启用 Cloudflare Web Analytics 后会统计访问量及页面性能。浏览器本地存储用于保存主题偏好。",
        ),
      ],
      [
        t("Email", "邮件"),
        t(
          "Cloudflare forwards messages to Gmail. We use them to answer your request. To ask about access or deletion, email ",
          "Cloudflare 将邮件转发到 Gmail，用于回复你的请求。如需查询或删除，请联系 ",
        ) + mail("privacy"),
      ],
    ]),
  );
  article(
    6,
    t(
      "Guidelines for using our website and browser tools. Updated 26 December 2026.",
      "官网与浏览器工具的使用说明。更新于 2026 年 12 月 26 日。",
    ),
    sections([
      [
        t("Your work", "你的内容"),
        t(
          "Use data you have permission to process. Keep originals and check results before relying on them. Conversions may change precision, metadata, transparency or formatting.",
          "只处理你有权使用的数据。请保留原件并核对结果。转换可能改变精度、元数据、透明度或排版。",
        ),
      ],
      [
        t("Availability", "可用性"),
        t(
          "These free tools are provided as available. Features and limits can change. We do not promise uninterrupted service.",
          "工具免费按现状提供。功能和限制可能变化，无法保证服务持续不中断。",
        ),
      ],
      [
        t("Source code", "源代码"),
        t(
          "Each repository includes its license. Third-party libraries and fonts retain their own licenses. Questions? ",
          "各仓库附有许可文件，第三方库与字体保留各自许可。问题请联系 ",
        ) + mail("hello"),
      ],
    ]),
  );
}
finish(origin, urls);
