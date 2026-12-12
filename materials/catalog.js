(() => {
  "use strict";

  globalThis.WechatMaterialCatalog = {
    "categories": {
      "正文": [
        "边框",
        "底色",
        "轴线/总结",
        "竖排",
        "引用",
        "对话",
        "表格",
        "动态",
        "序号列表",
        "其他"
      ],
      "引导": [
        "顶部关注",
        "二维码",
        "在看",
        "阅读原文",
        "往期推荐",
        "其他"
      ],
      "分割": [
        "end",
        "线条",
        "黑白",
        "彩色",
        "文艺",
        "可爱",
        "饰物",
        "动态",
        "其他"
      ],
      "背景": [
        "纯色",
        "方格",
        "横纹",
        "圆点",
        "斜纹",
        "柔光"
      ]
    },
    "themes": [
      "纸本装饰",
      "编辑正文",
      "活动商讯"
    ],
    "records": [
      {
        "id": "publisher-terminal",
        "name": "三色窗格正文框",
        "group": "正文",
        "category": "边框",
        "theme": "纸本装饰",
        "keywords": [
          "窗格",
          "顶栏",
          "三色",
          "正文",
          "边框"
        ],
        "html": "<section style=\"margin:0;border:1.5px solid #E5E7EB;border-radius:10px;overflow:hidden;background:#fff;\"><div style=\"padding:10px 12px;background-color:{{soft}};border-bottom:1px solid #F3F4F6;\"><span style=\"display:inline-block;width:8px;height:8px;border-radius:50%;background:#FF5F56;margin-right:5px;\"></span><span style=\"display:inline-block;width:8px;height:8px;border-radius:50%;background:#FFBD2E;margin-right:5px;\"></span><span style=\"display:inline-block;width:8px;height:8px;border-radius:50%;background:{{color}};\"></span></div><p style=\"margin:0;padding:14px;font-size:15px;line-height:1.8;color:#1F2937;overflow-wrap:anywhere;\">{{text}}</p></section>",
        "color": "#27c93f",
        "soft": "#fafafa",
        "defaultText": "开放日当天可自由参观展区。报名后请保留确认信息，方便现场核验。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "WeChat Publisher",
          "repo": "sakuraoxo-clio/wechat-publisher",
          "url": "https://github.com/sakuraoxo-clio/wechat-publisher",
          "sha": "87d907a7776020ed451e113c720f69ba85164e70",
          "paths": [
            "references/styles/tech-card-green.md"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "直接提取 Terminal Block 三色窗口。保留顶栏、三个圆点和边框；命令行内容换成可换行正文。"
      },
      {
        "id": "egoist-ribbon-editorial",
        "name": "悬浮折角丝带框",
        "group": "正文",
        "category": "边框",
        "theme": "纸本装饰",
        "keywords": [
          "丝带",
          "折角",
          "悬浮",
          "标签",
          "推荐",
          "边框"
        ],
        "html": "<section style=\"box-sizing:border-box;position:relative;margin:4px 6px 0 0;border:1px solid #e2e2e2;border-radius:4px;background-color:#fff;padding:42px 12px 14px;color:#1d1d1f\"><span style=\"box-sizing:border-box;position:absolute;top:10px;right:-5px;background-color:{{color}};border-radius:2px 2px 0 2px;padding:3px 5px;font-size:12px;color:#fff;line-height:1.4\">本期推荐<span aria-hidden=\"true\" style=\"position:absolute;right:0;bottom:-4px;border:2px solid transparent;border-top-color:#a5224b;border-left-color:#a5224b;transform:rotateX(45deg);transform-origin:top\"></span></span><h3 style=\"margin:0 0 6px;font-size:15px\">活动详情</h3><p style=\"margin:0;font-size:14px;line-height:1.7;overflow-wrap:anywhere\">{{text}}</p></section>",
        "color": "#c53665",
        "soft": "#fff4f7",
        "defaultText": "本期活动包括现场演示与自由问答。请在活动开始前十分钟入场。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "card-ribbon",
          "repo": "egoist/card-ribbon",
          "url": "https://github.com/egoist/card-ribbon",
          "sha": "dc7da24800f908092b954a6565f0ae68cebf905b",
          "paths": [
            "src/css/card-ribbon.css",
            "src/jade/index.jade"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "保留 card-ribbon 的凸出标签和折边。把伪元素换为行内绘制的真实节点，去掉原演示图和交互开关。"
      },
      {
        "id": "publisher-key-recommendation",
        "name": "薄荷重点说明框",
        "group": "正文",
        "category": "底色",
        "theme": "编辑正文",
        "keywords": [
          "结论",
          "提示",
          "浅绿",
          "正文",
          "强调",
          "底色"
        ],
        "html": "<section style=\"margin:0;padding:14px 16px;border-radius:12px;background:{{soft}};border-left:4px solid {{color}};\"><p style=\"margin:0;font-size:15px;line-height:1.8;color:#111827;\"><strong>重要信息：</strong>{{text}}</p></section>",
        "color": "#059669",
        "soft": "#ecfdf5",
        "defaultText": "出发前先确认会场与交通方式。把需要提前准备的物品写下来，出门时逐项核对。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "WeChat Publisher",
          "repo": "sakuraoxo-clio/wechat-publisher",
          "url": "https://github.com/sakuraoxo-clio/wechat-publisher",
          "sha": "87d907a7776020ed451e113c720f69ba85164e70",
          "paths": [
            "references/styles/ai-news-signal-green.md"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "复用 Conclusion Callout 的浅绿底、圆角、左侧强调线和加粗标题。将正文换成可编辑参数。"
      },
      {
        "id": "flowbite-list-advisory",
        "name": "图标核对清单框",
        "group": "正文",
        "category": "底色",
        "theme": "活动商讯",
        "keywords": [
          "图标",
          "提示",
          "事项",
          "核对",
          "清单",
          "通知"
        ],
        "html": "<section style=\"box-sizing:border-box;padding:16px;border:1px solid #bfdbfe;border-radius:12px;background-color:{{soft}};font-size:14px;line-height:1.7;color:{{color}};overflow-wrap:anywhere\"><p style=\"margin:0;font-weight:600\"><svg aria-hidden=\"true\" width=\"16\" height=\"16\" style=\"display:inline-block;vertical-align:-3px;margin-right:7px\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\"><path stroke=\"{{color}}\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z\"/></svg>参加前请确认</p><ul style=\"margin:8px 0 0;padding-left:25px;list-style-type:disc\"><li>{{text}}</li><li style=\"margin-top:4px\">随身携带所需物品。</li><li style=\"margin-top:4px\">前往会场前查看当天通知。</li></ul></section>",
        "color": "#1e3a8a",
        "soft": "#eff6ff",
        "defaultText": "请提前准备电子预约凭证，方便现场核验。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Flowbite",
          "repo": "themesberg/flowbite",
          "url": "https://github.com/themesberg/flowbite",
          "sha": "38cd58d2d4ad899a1955c79b1a254eeef57e8756",
          "paths": [
            "assets/agentic/alerts/list.html",
            "src/themes/default.css"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE.md"
        },
        "adaptation": "取原版 List info alert 的信息图标、浅色卡片和项目列表。图标内联，分栏改为正文可自然换行的标题与列表。"
      },
      {
        "id": "publisher-editorial-dark-quote",
        "name": "深墨杂志书摘框",
        "group": "正文",
        "category": "引用",
        "theme": "纸本装饰",
        "keywords": [
          "引用",
          "书摘",
          "杂志",
          "深色",
          "金句",
          "双层"
        ],
        "html": "<section style=\"margin:12px 0;padding:14px 18px;background-color:{{color}};color:#fff;border-radius:10px;border-left:0;font-size:15px;line-height:1.8;\"><p style=\"margin:0;color:rgba(255,255,255,0.9);font-weight:600;\">{{text}}</p><p style=\"margin:8px 0 0;color:rgba(255,255,255,0.5);\">—— 本期书摘</p></section>",
        "color": "#151515",
        "soft": "#f3f4f6",
        "defaultText": "真正让人记住的作品，往往把最重要的话留给了读者自己。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "WeChat Publisher",
          "repo": "sakuraoxo-clio/wechat-publisher",
          "url": "https://github.com/sakuraoxo-clio/wechat-publisher",
          "sha": "87d907a7776020ed451e113c720f69ba85164e70",
          "paths": [
            "references/components.md"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "保留深色金句框的双色正文。引用容器使用 section，保留可编辑文字，调色仅改变底色。"
      },
      {
        "id": "flowbite-side-editorial-quote",
        "name": "左置大引号引用",
        "group": "正文",
        "category": "引用",
        "theme": "编辑正文",
        "keywords": [
          "引用",
          "杂志",
          "大引号",
          "摘录"
        ],
        "html": "<section style=\"box-sizing:border-box;padding:12px 4px;font-size:20px;line-height:1.6;font-weight:600;font-style:italic;color:{{color}};overflow-wrap:anywhere\"><svg aria-hidden=\"true\" width=\"36\" height=\"36\" style=\"display:block;margin-bottom:12px\"\n               \n                aria-hidden=\"true\"\n                xmlns=\"http://www.w3.org/2000/svg\"\n               \n               \n                fill=\"none\"\n                viewBox=\"0 0 24 24\"\n            ><path\n                    stroke=\"{{color}}\"\n                    stroke-linecap=\"round\"\n                    stroke-linejoin=\"round\"\n                    stroke-width=\"2\"\n                    d=\"M10 11V8a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4H5m14-6V8a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4h-1\"\n                ></path></svg><p style=\"margin:0\">“{{text}}”</p></section>",
        "color": "#111827",
        "soft": "#f9fafb",
        "defaultText": "慢一点，才有机会看清沿路的风景，也能记住每次离开和抵达。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Flowbite",
          "repo": "themesberg/flowbite",
          "url": "https://github.com/themesberg/flowbite",
          "sha": "38cd58d2d4ad899a1955c79b1a254eeef57e8756",
          "paths": [
            "assets/agentic/typography/blockquote/blockquote-icon.html",
            "src/themes/default.css"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE.md"
        },
        "adaptation": "复用 Blockquote icon 原版左对齐大引号图形和斜体节奏。将容器改为行内 section，图形保持原始路径。"
      },
      {
        "id": "publisher-milestone-cards",
        "name": "分步行动卡",
        "group": "正文",
        "category": "序号列表",
        "theme": "编辑正文",
        "keywords": [
          "步骤",
          "序号",
          "行动",
          "流程",
          "列表"
        ],
        "html": "<section style=\"margin:8px 0\"><section style=\"margin:8px 0;padding:10px 14px;border-radius:8px;background:{{soft}};border:1px solid #e5e7eb;\"><p style=\"margin:0;font-size:15px;line-height:1.8;color:#1d1d1f;\"><span style=\"color:{{color}};font-weight:700;margin-right:6px;\">第一</span>{{text}}</p></section><section style=\"margin:8px 0;padding:10px 14px;border-radius:8px;background:{{soft}};border:1px solid #e5e7eb;\"><p style=\"margin:0;font-size:15px;line-height:1.8;color:#1d1d1f;\"><span style=\"color:{{color}};font-weight:700;margin-right:6px;\">第二</span>填写报名信息并保留确认消息。</p></section><section style=\"margin:8px 0;padding:10px 14px;border-radius:8px;background:{{soft}};border:1px solid #e5e7eb;\"><p style=\"margin:0;font-size:15px;line-height:1.8;color:#1d1d1f;\"><span style=\"color:{{color}};font-weight:700;margin-right:6px;\">第三</span>按预约时段参加并完成签到。</p></section></section>",
        "color": "#4b5563",
        "soft": "#f9fafb",
        "defaultText": "查看活动说明，确认报名时段和参与条件。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "WeChat Publisher",
          "repo": "sakuraoxo-clio/wechat-publisher",
          "url": "https://github.com/sakuraoxo-clio/wechat-publisher",
          "sha": "87d907a7776020ed451e113c720f69ba85164e70",
          "paths": [
            "references/components.md"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "复用步骤卡的结构、浅色段落与步骤标签，按原例中的第二、第三步提示展开为可编辑正文。"
      },
      {
        "id": "publisher-signal-summary",
        "name": "三栏信号总结卡",
        "group": "正文",
        "category": "轴线/总结",
        "theme": "活动商讯",
        "keywords": [
          "三栏",
          "总结",
          "渐变",
          "预告",
          "信息",
          "数据"
        ],
        "html": "<section style=\"box-sizing:border-box;max-width:100%;overflow-wrap:anywhere\"><table style=\"width:100%;table-layout:fixed;border-collapse:separate;border-spacing:4px 0\"><tbody><tr><td style=\"vertical-align:top;background-color:{{color}};background-image:linear-gradient(135deg,{{color}},#10b981);border-radius:12px;padding:10px 8px;color:#fff\"><p style=\"margin:0;font-size:11px;font-weight:800;color:rgba(255,255,255,.8)\">已确认</p><p style=\"margin:6px 0 0;font-size:14px;font-weight:900;line-height:1.35\">{{text}}</p></td><td style=\"vertical-align:top;border:1px solid #e5e7eb;border-radius:12px;background-color:{{soft}};padding:10px 8px\"><p style=\"margin:0;font-size:11px;font-weight:800;color:#6b7280\">重点安排</p><p style=\"margin:6px 0 0;font-size:14px;font-weight:900;line-height:1.35;color:#111827\">现场体验</p></td><td style=\"vertical-align:top;border:1px solid #e5e7eb;border-radius:12px;background-color:{{soft}};padding:10px 8px\"><p style=\"margin:0;font-size:11px;font-weight:800;color:#6b7280\">仍待确认</p><p style=\"margin:6px 0 0;font-size:14px;font-weight:900;line-height:1.35;color:#111827\">下一期日期</p></td></tr></tbody></table></section>",
        "color": "#059669",
        "soft": "#f8fafc",
        "defaultText": "活动已开放",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "WeChat Publisher",
          "repo": "sakuraoxo-clio/wechat-publisher",
          "url": "https://github.com/sakuraoxo-clio/wechat-publisher",
          "sha": "87d907a7776020ed451e113c720f69ba85164e70",
          "paths": [
            "references/styles/ai-news-signal-green.md"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "保留原版一深两浅三列和绿色渐变。用三列固定表格维持手机宽度，长文字在格内换行。"
      },
      {
        "id": "daisyui-alternating-chat",
        "name": "双向圆尾对话框",
        "group": "正文",
        "category": "对话",
        "theme": "编辑正文",
        "keywords": [
          "问答",
          "对话",
          "气泡",
          "圆尾",
          "访谈"
        ],
        "html": "<section><section style=\"margin:0 0 6px;text-align:left;padding:0 10px\"><span style=\"display:inline-block;box-sizing:border-box;position:relative;max-width:90%;min-height:32px;padding:8px 16px;border-radius:8px;background-color:{{soft}};color:{{color}};text-align:left;line-height:1.6;overflow-wrap:anywhere\"><svg aria-hidden=\"true\" style=\"position:absolute;bottom:0;left:-9px;\" xmlns=\"http://www.w3.org/2000/svg\" width=\"13\" height=\"13\" viewBox=\"0 0 13 13\"><path fill=\"{{soft}}\" d=\"M0 11.5004C0 13.0004 2 13.0004 2 13.0004H12H13V0.00036329L12.5 0C12.5 0 11.977 2.09572 11.8581 2.50033C11.6075 3.35237 10.9149 4.22374 9 5.50036C6 7.50036 0 10.0004 0 11.5004Z\"></path></svg>{{text}}</span></section><section style=\"margin:0 0 6px;text-align:right;padding:0 10px\"><span style=\"display:inline-block;box-sizing:border-box;position:relative;max-width:90%;min-height:32px;padding:8px 16px;border-radius:8px;background-color:{{soft}};color:{{color}};text-align:left;line-height:1.6;overflow-wrap:anywhere\"><svg aria-hidden=\"true\" style=\"position:absolute;bottom:0;right:-9px;transform:scaleX(-1);\" xmlns=\"http://www.w3.org/2000/svg\" width=\"13\" height=\"13\" viewBox=\"0 0 13 13\"><path fill=\"{{soft}}\" d=\"M0 11.5004C0 13.0004 2 13.0004 2 13.0004H12H13V0.00036329L12.5 0C12.5 0 11.977 2.09572 11.8581 2.50033C11.6075 3.35237 10.9149 4.22374 9 5.50036C6 7.50036 0 10.0004 0 11.5004Z\"></path></svg>请在报名成功页面或确认邮件里查看。</span></section></section>",
        "color": "#26313d",
        "soft": "#e7e9ed",
        "defaultText": "报名之后在哪里查看确认信息？",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "daisyUI",
          "repo": "saadeghi/daisyui",
          "url": "https://github.com/saadeghi/daisyui",
          "sha": "42c76795161d81b723988e5b7848c07697abbce0",
          "paths": [
            "packages/docs/src/routes/(routes)/components/chat/+page.md",
            "packages/daisyui/src/components/chat.css"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "直接复用 chat-start/chat-end 成对布局与原版 SVG 尾角路径。将 CSS 遮罩替换为内联矢量，保留文字和尾角。"
      },
      {
        "id": "daisyui-pricing-checklist",
        "name": "精选权益价格卡",
        "group": "正文",
        "category": "其他",
        "theme": "活动商讯",
        "keywords": [
          "优惠",
          "权益",
          "价格",
          "商品",
          "会员",
          "对勾",
          "商业"
        ],
        "html": "<section style=\"box-sizing:border-box;max-width:384px;margin:0 auto;padding:20px;border-radius:14px;background-color:#fff;color:#111827;border:1px solid #e5e7eb;box-shadow:0 1px 3px #0001;overflow-wrap:anywhere\"><span style=\"display:inline-block;padding:2px 8px;border-radius:4px;font-size:11px;background-color:{{soft}}\">人气选择</span><section style=\"display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px;margin-top:6px\"><h3 style=\"margin:0;font-size:26px\">会员权益</h3><span style=\"font-size:19px\">¥29／月</span></section><ul style=\"list-style-type:none;margin:19px 0 0;padding:0;font-size:13px;line-height:1.6\"><li><svg aria-hidden=\"true\" width=\"16\" height=\"16\" style=\"vertical-align:-3px;margin-right:6px\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"{{color}}\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M5 13l4 4L19 7\" /></svg>{{text}}</li><li style=\"margin-top:6px\"><svg aria-hidden=\"true\" width=\"16\" height=\"16\" style=\"vertical-align:-3px;margin-right:6px\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"{{color}}\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M5 13l4 4L19 7\" /></svg>优先获得下期活动通知。</li><li style=\"margin-top:6px\"><svg aria-hidden=\"true\" width=\"16\" height=\"16\" style=\"vertical-align:-3px;margin-right:6px\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 24 24\" stroke=\"{{color}}\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M5 13l4 4L19 7\" /></svg>查看会员专属内容。</li></ul></section>",
        "color": "#168049",
        "soft": "#fef3c7",
        "defaultText": "包含活动电子讲义和现场交流名额。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "daisyUI",
          "repo": "saadeghi/daisyui",
          "url": "https://github.com/saadeghi/daisyui",
          "sha": "42c76795161d81b723988e5b7848c07697abbce0",
          "paths": [
            "packages/docs/src/routes/(routes)/components/card/+page.md",
            "packages/daisyui/src/components/card.css"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "复用 Pricing Card 顶部徽标、标题与价格并排、原版勾选清单。删除演示订阅按钮，权益可直接编辑。"
      },
      {
        "id": "flowbite-centered-resource-cta",
        "name": "延伸阅读引导卡",
        "group": "引导",
        "category": "其他",
        "theme": "活动商讯",
        "keywords": [
          "延伸阅读",
          "关注",
          "引导",
          "卡片"
        ],
        "html": "<section style=\"box-sizing:border-box;padding:18px 14px;border:1px solid #e5e7eb;border-radius:12px;background-color:{{soft}};text-align:center;overflow-wrap:anywhere\"><h3 style=\"margin:0;font-size:21px;color:#111827\">继续阅读</h3><p style=\"margin:8px 0 12px;font-size:15px;line-height:1.7;color:#374151\">{{text}}</p><span style=\"display:inline-block;border-radius:10px;padding:7px 11px;margin:3px;background-color:{{color}};color:#fff;font-size:13px\">查看合集</span><span style=\"display:inline-block;border-radius:10px;padding:7px 11px;margin:3px;background-color:{{color}};color:#fff;font-size:13px\">关注更新</span></section>",
        "color": "#1f2937",
        "soft": "#f9fafb",
        "defaultText": "喜欢本期内容，可以关注公众号，继续查看同系列的主题文章。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Flowbite",
          "repo": "themesberg/flowbite",
          "url": "https://github.com/themesberg/flowbite",
          "sha": "38cd58d2d4ad899a1955c79b1a254eeef57e8756",
          "paths": [
            "assets/agentic/card/cta.html",
            "src/themes/default.css"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE.md"
        },
        "adaptation": "复用卡片 CTA 的居中标题、正文和双操作块。商标及无效示例链接不随包分发，操作文字供编辑。"
      },
      {
        "id": "patterncraft-cross-paper",
        "name": "斜交细线底纹",
        "group": "背景",
        "category": "斜纹",
        "theme": "纸本装饰",
        "keywords": [
          "纸纹",
          "网格",
          "斜交",
          "斜纹",
          "背景"
        ],
        "html": "",
        "style": "background-color:{{soft}};background-image:linear-gradient(45deg, transparent 49%, {{softHue}} 49%, {{softHue}} 51%, transparent 51%), linear-gradient(-45deg, transparent 49%, {{softHue}} 49%, {{softHue}} 51%, transparent 51%);background-size:40px 40px;",
        "color": "#a9afb9",
        "soft": "#ffffff",
        "defaultText": "两层斜线构成的正文底纹。",
        "parameters": {
          "color": true,
          "text": false
        },
        "assets": [],
        "source": {
          "name": "Pattern Craft",
          "repo": "megh-bari/pattern-craft",
          "url": "https://github.com/megh-bari/pattern-craft",
          "sha": "1550af7903f50b4f19a1b44786f27ca01f3ef6ab",
          "paths": [
            "src/data/patterns.ts"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "直接使用 Diagonal Cross Grid 的两组斜线及原版图案尺寸。施加到整篇正文，保留无图案时的底色。"
      },
      {
        "id": "galaxy-ruled-notebook",
        "name": "红线横格手账纸",
        "group": "正文",
        "category": "底色",
        "theme": "纸本装饰",
        "keywords": [
          "红线",
          "横格",
          "纸张",
          "手账",
          "笔记",
          "剪贴"
        ],
        "html": "<section style=\"box-sizing:border-box;position:relative;border-radius:10px;background-color:{{soft}};background-image:linear-gradient({{soft}} 23px,#ccc 24px);background-size:100% 24px;line-height:24px;padding:24px 12px 12px 46px;box-shadow:0 2px 5px rgba(0,0,0,.14);overflow-wrap:anywhere\"><span aria-hidden=\"true\" style=\"position:absolute;top:0;bottom:0;left:32px;border-left:1px solid {{color}}\"></span><p style=\"margin:0;font-size:15px;line-height:24px;color:#262421\">{{text}}</p></section>",
        "color": "#dd8888",
        "soft": "#f5f5f0",
        "defaultText": "把今天的见闻写在这里。保留一处印象最深的细节，留给以后再读。",
        "previewText": "记下一件印象最深的小事。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Uiverse Galaxy",
          "repo": "uiverse-io/galaxy",
          "url": "https://github.com/uiverse-io/galaxy",
          "sha": "adbd2adde0a299a3956ea288fb444ec01891ca41",
          "paths": [
            "Cards/Yaya12085_serious-falcon-89.html"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "Yaya12085"
        },
        "adaptation": "复用原作的横格纸、红色页边线与圆角。将横线按中文正文行距等比调宽，用内联盒引入页边线。"
      },
      {
        "id": "galaxy-asymmetric-abstract",
        "name": "斜标几何正文卡",
        "group": "正文",
        "category": "边框",
        "theme": "纸本装饰",
        "keywords": [
          "几何",
          "斜标",
          "创意",
          "不对称",
          "科技",
          "正文"
        ],
        "html": "<section style=\"box-sizing:border-box;position:relative;background-color:{{soft}};border:2px solid #fff;border-top-left-radius:64px;text-align:center;padding:20px 15px 18px;overflow-wrap:anywhere\"><span aria-hidden=\"true\" style=\"position:absolute;right:0;top:24px;height:26px;width:28%;background-color:{{color}};clip-path:polygon(10% 0,100% 0,100% 100%,0 100%)\"></span><svg aria-hidden=\"true\" width=\"31\" height=\"31\" style=\"display:block;margin:0 auto\" stroke=\"{{color}}\" stroke-width=\"1.5\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" > <path d=\"M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25\" stroke-linejoin=\"round\" stroke-linecap=\"round\" ></path> </svg><p style=\"font-size:18px;font-weight:800;color:#121513;margin:11px 0 5px\">设计观察</p><p style=\"font-size:14px;line-height:1.65;color:#303830;margin:0\">{{text}}</p></section>",
        "color": "#393e7f",
        "soft": "#f4f5f2",
        "defaultText": "把抽象的想法变成一个看得见的例子，读者往往更容易理解。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Uiverse Galaxy",
          "repo": "uiverse-io/galaxy",
          "url": "https://github.com/uiverse-io/galaxy",
          "sha": "adbd2adde0a299a3956ea288fb444ec01891ca41",
          "paths": [
            "Cards/Creatlydev_friendly-fish-0.html"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "Creatlydev"
        },
        "adaptation": "复用大圆角、右上斜标和原显示器图标。用行内元素代替伪元素，并让正文随内容增高。"
      },
      {
        "id": "galaxy-wave-confirmation",
        "name": "波纹边确认卡",
        "group": "正文",
        "category": "底色",
        "theme": "活动商讯",
        "keywords": [
          "波纹",
          "确认",
          "成功",
          "图标",
          "活动",
          "商务"
        ],
        "html": "<section style=\"box-sizing:border-box;position:relative;border-radius:8px;padding:12px 12px 12px 17px;background-color:#fff;box-shadow:0 8px 24px rgba(149,157,165,.2);display:flex;align-items:center;gap:12px\"><svg aria-hidden=\"true\" fill=\"{{softHue}}\" preserveAspectRatio=\"none\" style=\"position:absolute;left:0;top:0;width:11px;height:100%;transform:scaleY(-1)\" viewBox=\"0 0 320 1440\" xmlns=\"http://www.w3.org/2000/svg\"> <path transform=\"matrix(0 1 -1 0 320 0)\" d=\"M0,256L11.4,240C22.9,224,46,192,69,192C91.4,192,114,224,137,234.7C160,245,183,235,206,213.3C228.6,192,251,160,274,149.3C297.1,139,320,149,343,181.3C365.7,213,389,267,411,282.7C434.3,299,457,277,480,250.7C502.9,224,526,192,549,181.3C571.4,171,594,181,617,208C640,235,663,277,686,256C708.6,235,731,149,754,122.7C777.1,96,800,128,823,165.3C845.7,203,869,245,891,224C914.3,203,937,117,960,112C982.9,107,1006,181,1029,197.3C1051.4,213,1074,171,1097,144C1120,117,1143,107,1166,133.3C1188.6,160,1211,224,1234,218.7C1257.1,213,1280,139,1303,133.3C1325.7,128,1349,192,1371,192C1394.3,192,1417,128,1429,96L1440,64L1440,320L1428.6,320C1417.1,320,1394,320,1371,320C1348.6,320,1326,320,1303,320C1280,320,1257,320,1234,320C1211.4,320,1189,320,1166,320C1142.9,320,1120,320,1097,320C1074.3,320,1051,320,1029,320C1005.7,320,983,320,960,320C937.1,320,914,320,891,320C868.6,320,846,320,823,320C800,320,777,320,754,320C731.4,320,709,320,686,320C662.9,320,640,320,617,320C594.3,320,571,320,549,320C525.7,320,503,320,480,320C457.1,320,434,320,411,320C388.6,320,366,320,343,320C320,320,297,320,274,320C251.4,320,229,320,206,320C182.9,320,160,320,137,320C114.3,320,91,320,69,320C45.7,320,23,320,11,320L0,320Z\" fill-opacity=\"1\" ></path> </svg><span style=\"display:grid;place-items:center;flex:0 0 35px;width:35px;height:35px;background-color:{{soft}};border-radius:50%\"><svg aria-hidden=\"true\" width=\"17\" height=\"17\" style=\"display:block;margin:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" stroke-width=\"0\" fill=\"{{color}}\" stroke=\"{{color}}\" > <path d=\"M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-111 111-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l64 64c9.4 9.4 24.6 9.4 33.9 0L369 209z\" ></path> </svg></span><section style=\"min-width:0;overflow-wrap:anywhere\"><p style=\"margin:0;color:{{color}};font-size:17px;font-weight:700\">已确认</p><p style=\"margin:3px 0 0;font-size:14px;line-height:1.55;color:#555\">{{text}}</p></section></section>",
        "color": "#269b24",
        "soft": "#d3f9d1",
        "defaultText": "报名资料已收到，请留意后续通知。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Uiverse Galaxy",
          "repo": "uiverse-io/galaxy",
          "url": "https://github.com/uiverse-io/galaxy",
          "sha": "adbd2adde0a299a3956ea288fb444ec01891ca41",
          "paths": [
            "Cards/akshat-patel28_quick-baboon-29.html"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "akshat-patel28"
        },
        "adaptation": "保留原 SVG 波纹与圆形勾选图标。折去关闭图标，边缘波纹随卡片高度变化。"
      },
      {
        "id": "galaxy-award-pastel",
        "name": "粉紫柔光亮点卡",
        "group": "正文",
        "category": "底色",
        "theme": "活动商讯",
        "keywords": [
          "奖杯",
          "渐变",
          "柔光",
          "亮点",
          "活动",
          "推荐"
        ],
        "html": "<section style=\"box-sizing:border-box;padding:15px 17px;border-radius:10px;background-color:{{color}};background-image:radial-gradient({{soft}},{{color}});box-shadow:0 6px 10px rgba(0,0,0,.18);color:#281b31;overflow-wrap:anywhere\"><p style=\"margin:0 0 5px;font-size:21px\" aria-hidden=\"true\">🏆</p><p style=\"margin:0;font-size:15px;font-weight:600;line-height:1.65\">{{text}}</p></section>",
        "color": "#c0a3e5",
        "soft": "#f588d8",
        "defaultText": "聚焦本周最值得回顾的一个进展。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Uiverse Galaxy",
          "repo": "uiverse-io/galaxy",
          "url": "https://github.com/uiverse-io/galaxy",
          "sha": "adbd2adde0a299a3956ea288fb444ec01891ca41",
          "paths": [
            "Cards/Shoh2008_little-termite-6.html"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "Shoh2008"
        },
        "adaptation": "沿用原作奖杯、粉紫径向渐变和圆角阴影。删除网页按钮和关闭符号，正文用深色提高可读性。"
      },
      {
        "id": "galaxy-lime-pull-quote",
        "name": "青柠月读引语框",
        "group": "正文",
        "category": "引用",
        "theme": "纸本装饰",
        "keywords": [
          "引用",
          "大引号",
          "青柠",
          "书摘",
          "杂志",
          "绿"
        ],
        "html": "<section style=\"box-sizing:border-box;position:relative;border-radius:8px;padding:16px 20px 20px;background-color:{{color}};overflow-wrap:anywhere\"><svg aria-hidden=\"true\" width=\"80\" height=\"80\" style=\"position:absolute;top:29px;left:17px\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" viewBox=\"0 0 330 307\"> <path fill=\"#dff886\" d=\"M302.258 176.221C320.678 176.221 329.889 185.432 329.889 203.853V278.764C329.889 297.185 320.678 306.395 302.258 306.395H231.031C212.61 306.395 203.399 297.185 203.399 278.764V203.853C203.399 160.871 207.902 123.415 216.908 91.4858C226.323 59.1472 244.539 30.902 271.556 6.75027C280.562 -1.02739 288.135 -2.05076 294.275 3.68014L321.906 29.4692C328.047 35.2001 326.614 42.1591 317.608 50.3461C303.69 62.6266 292.228 80.4334 283.223 103.766C274.626 126.69 270.328 150.842 270.328 176.221H302.258ZM99.629 176.221C118.05 176.221 127.26 185.432 127.26 203.853V278.764C127.26 297.185 118.05 306.395 99.629 306.395H28.402C9.98126 306.395 0.770874 297.185 0.770874 278.764V203.853C0.770874 160.871 5.27373 123.415 14.2794 91.4858C23.6945 59.1472 41.9106 30.902 68.9277 6.75027C77.9335 -1.02739 85.5064 -2.05076 91.6467 3.68014L119.278 29.4692C125.418 35.2001 123.985 42.1591 114.98 50.3461C101.062 62.6266 89.6 80.4334 80.5942 103.766C71.9979 126.69 67.6997 150.842 67.6997 176.221H99.629Z\"></path> </svg><p style=\"position:relative;margin:0 0 12px;font-size:12px;letter-spacing:.06em;color:#536719;font-weight:700\">本月书摘</p><p style=\"position:relative;margin:0 0 0 13px;font-size:19px;line-height:1.5;color:#35420d;font-weight:900\">{{text}}</p></section>",
        "color": "#b7e219",
        "soft": "#dff886",
        "defaultText": "最好的旅程，是让自己比出发时多看见一些东西。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Uiverse Galaxy",
          "repo": "uiverse-io/galaxy",
          "url": "https://github.com/uiverse-io/galaxy",
          "sha": "adbd2adde0a299a3956ea288fb444ec01891ca41",
          "paths": [
            "Cards/alexmaracinaru_tender-fly-40.html"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "alexmaracinaru"
        },
        "adaptation": "保留荧绿底、标签、原双引号轮廓和粗体文字。正文从绝对定位转换为文档流，让多行文字完整显示。"
      },
      {
        "id": "galaxy-strong-warning",
        "name": "硬边图标警示框",
        "group": "正文",
        "category": "边框",
        "theme": "活动商讯",
        "keywords": [
          "警示",
          "通知",
          "硬边",
          "图标",
          "注意",
          "黑白"
        ],
        "html": "<section style=\"box-sizing:border-box;margin:0 9px 9px 0;border:4px solid {{color}};background-color:{{soft}};color:#171717;padding:12px;box-shadow:9px 9px 0 {{color}};overflow-wrap:anywhere\"><p style=\"display:flex;align-items:center;gap:10px;margin:0;padding-bottom:9px;border-bottom:2px solid {{color}};font-weight:900;font-size:18px\"><span style=\"display:inline-block;padding:5px;background-color:{{color}}\"><svg aria-hidden=\"true\" width=\"23\" height=\"23\" fill=\"#fff\" style=\"display:block\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"> <path d=\"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z\" ></path> </svg></span>请留意</p><p style=\"margin:8px 0 0;font-size:14px;line-height:1.65;font-weight:600\">{{text}}</p></section>",
        "color": "#171717",
        "soft": "#ffffff",
        "defaultText": "预约时段不能转让。更改时间前，请先阅读活动通知。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Uiverse Galaxy",
          "repo": "uiverse-io/galaxy",
          "url": "https://github.com/uiverse-io/galaxy",
          "sha": "adbd2adde0a299a3956ea288fb444ec01891ca41",
          "paths": [
            "Cards/0xnihilism_thin-crab-36.html"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "0xnihilism"
        },
        "adaptation": "保留原作粗边、阶差硬阴影、通知图标与横向分隔。去掉标为已读、关闭等网页操作。"
      },
      {
        "id": "galaxy-diagonal-sale-tag",
        "name": "斜角缎带优惠卡",
        "group": "正文",
        "category": "其他",
        "theme": "活动商讯",
        "keywords": [
          "优惠",
          "商业",
          "丝带",
          "价格",
          "推荐",
          "折扣"
        ],
        "html": "<section style=\"box-sizing:border-box;position:relative;border:1px solid #1d1d1d;border-radius:12px;background-color:{{soft}};text-align:center;padding:29px 14px 14px;overflow-wrap:anywhere\"><section aria-hidden=\"true\" style=\"position:absolute;top:0;left:0;width:74px;height:70px;border-radius:12px 0 0 0;overflow:hidden\"><span style=\"box-sizing:border-box;position:absolute;top:19px;left:-27px;width:111px;line-height:16px;padding:1px 0;border:1px solid #1d1d1d;background-color:{{color}};transform:rotate(-45deg);color:#172820;font-size:11px;font-weight:700\">本期限时</span></section><p style=\"margin:0;color:#303030;font-size:19px;font-weight:600\">精选礼遇</p><p style=\"margin:3px 0 8px;color:{{color}};font-size:24px;font-weight:800\">¥29</p><p style=\"margin:0;color:#3b3b3b;font-size:14px;line-height:1.65\">{{text}}</p></section>",
        "color": "#40b3a2",
        "soft": "#ffffff",
        "defaultText": "活动期间可领取指定商品优惠，并查看适用条件。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Uiverse Galaxy",
          "repo": "uiverse-io/galaxy",
          "url": "https://github.com/uiverse-io/galaxy",
          "sha": "adbd2adde0a299a3956ea288fb444ec01891ca41",
          "paths": [
            "Cards/mi-series_splendid-eagle-61.html"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "mi-series"
        },
        "adaptation": "沿用原版对角优惠丝带、标题、绿色价格和说明。去掉原产品品牌和订阅按钮，保留斜角切边。"
      },
      {
        "id": "nudaui-conic-outline",
        "name": "霓虹渐变描边框",
        "group": "正文",
        "category": "边框",
        "theme": "编辑正文",
        "keywords": [
          "渐变",
          "霓虹",
          "科技",
          "边框",
          "深色"
        ],
        "html": "<section style=\"box-sizing:border-box;padding:2px;border-radius:16px;background-color:{{color}};background-image:conic-gradient(from 0deg,{{color}},#ec4899,#f59e0b,#10b981,{{color}})\"><section style=\"padding:18px 15px;background-color:#0f0f23;border-radius:14px;color:#e0e7ff;text-align:center;overflow-wrap:anywhere\"><p style=\"margin:0 0 5px;font-size:17px;font-weight:700\">选题速览</p><p style=\"margin:0;font-size:14px;line-height:1.6;color:#bac2db\">{{text}}</p></section></section>",
        "color": "#6366f1",
        "soft": "#0f0f23",
        "defaultText": "本周选题从一个真实问题出发，整理成三个可执行步骤。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "NudaUI",
          "repo": "sgomez-dev/NudaUI",
          "url": "https://github.com/sgomez-dev/NudaUI",
          "sha": "b7b2842a666b9e9709bdb68628ea8bd2eb0dc686",
          "paths": [
            "src/components/showcase/registry/cards-hover.tsx"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "Santiago Gómez de la Torre Romero"
        },
        "adaptation": "使用 Gradient Border Card 的静态锥形渐变版本，保留暗色内面和双层圆角。纯色为渐变的 CSS 降级值。"
      },
      {
        "id": "nudaui-accent-pull-quote",
        "name": "荧光边栏杂志引语",
        "group": "正文",
        "category": "引用",
        "theme": "纸本装饰",
        "keywords": [
          "引语",
          "杂志",
          "荧光",
          "大引号",
          "深色",
          "摘录"
        ],
        "html": "<section style=\"box-sizing:border-box;position:relative;padding:19px 16px 17px 55px;background-color:#0c0c10;border-left:2px solid {{color}};border-radius:0 12px 12px 0;overflow-wrap:anywhere\"><span aria-hidden=\"true\" style=\"position:absolute;top:-4px;left:8px;font:700 72px/1 Georgia,serif;color:{{color}};opacity:.85\">“</span><p style=\"margin:0 0 8px;font-size:17px;line-height:1.55;font-style:italic;color:#fafafa\">{{text}}</p><p style=\"margin:0;font-size:13px;letter-spacing:.02em;color:#a0a0a8\">—— 本期摘录</p></section>",
        "color": "#e4ff54",
        "soft": "#0c0c10",
        "defaultText": "好的设计从来不只关乎好看，也关乎读者能否顺畅地读下去。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "NudaUI",
          "repo": "sgomez-dev/NudaUI",
          "url": "https://github.com/sgomez-dev/NudaUI",
          "sha": "b7b2842a666b9e9709bdb68628ea8bd2eb0dc686",
          "paths": [
            "src/components/showcase/registry/quotes-testimonials.tsx"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "Santiago Gómez de la Torre Romero"
        },
        "adaptation": "选用 Pull Quote 的大引号、左侧荧光线、暗底和署名。转为行内样式，正文可以自然换行。"
      },
      {
        "id": "papercade-step-dialogue",
        "name": "像素阶梯对话框",
        "group": "正文",
        "category": "对话",
        "theme": "纸本装饰",
        "keywords": [
          "像素",
          "阶梯",
          "对话",
          "尾巴",
          "复古",
          "游戏"
        ],
        "html": "<section style=\"position:relative;display:inline-block;box-sizing:border-box;max-width:100%;margin:0 4px 12px 0;filter:drop-shadow(3px 3px 0 {{color}})\"><p style=\"margin:0;background-color:{{soft}};color:{{color}};border:2px solid {{color}};padding:10px 13px;clip-path:polygon(0 8px, 4px 8px, 4px 4px, 8px 4px, 8px 0, calc(100% - 8px) 0, calc(100% - 8px) 4px, calc(100% - 4px) 4px, calc(100% - 4px) 8px, 100% 8px, 100% calc(100% - 8px), calc(100% - 4px) calc(100% - 8px), calc(100% - 4px) calc(100% - 4px), calc(100% - 8px) calc(100% - 4px), calc(100% - 8px) 100%, 8px 100%, 8px calc(100% - 4px), 4px calc(100% - 4px), 4px calc(100% - 8px), 0 calc(100% - 8px));font-size:14px;line-height:1.55;overflow-wrap:anywhere\">{{text}}</p><span aria-hidden=\"true\" style=\"position:absolute;left:8px;bottom:-4px;width:14px;height:8px;background-color:{{soft}}\"></span><span aria-hidden=\"true\" style=\"position:absolute;left:8px;bottom:-10px;width:7px;height:6px;background-color:{{soft}}\"></span></section>",
        "color": "#222019",
        "soft": "#fbfaf4",
        "defaultText": "从入口向右走，就能找到今天的活动现场。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Papercade",
          "repo": "anandparth/papercade",
          "url": "https://github.com/anandparth/papercade",
          "sha": "0423f3d9b0dae3d7e59e2c2fc4387fe9bed76fa6",
          "paths": [
            "src/css/components/dialogue.css",
            "tokens/tokens.json"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "Parth Anand"
        },
        "adaptation": "采用纸色 px-dialogue，保留原剪裁点和两级尾巴。伪元素改为真实内联节点，字体使用系统字体。"
      },
      {
        "id": "papercade-quest-steps",
        "name": "任务进度阶梯卡",
        "group": "正文",
        "category": "序号列表",
        "theme": "纸本装饰",
        "keywords": [
          "任务",
          "步骤",
          "序号",
          "硬阴影",
          "活动",
          "手账"
        ],
        "html": "<section><section style=\"margin:0 4px 9px 0;padding:9px 12px;background-color:{{soft}};border:2px solid {{color}};border-radius:12px;box-shadow:3px 4px 0 {{color}};color:#222019;overflow-wrap:anywhere\"><p style=\"margin:0 0 3px;font-size:10px;font-family:monospace;letter-spacing:.14em;color:#74705f\">STEP 1</p><p style=\"margin:0;font-size:15px;line-height:1.45;font-weight:700\">{{text}}</p></section><section style=\"margin:0 4px 9px 0;padding:9px 12px;background-color:#fbfaf4;border:2px solid {{color}};border-radius:12px;box-shadow:3px 4px 0 {{color}};color:#222019;overflow-wrap:anywhere\"><p style=\"margin:0 0 3px;font-size:10px;font-family:monospace;letter-spacing:.14em;color:#74705f\">STEP 2</p><p style=\"margin:0;font-size:15px;line-height:1.45;font-weight:700\">走访展区并记录发现。</p></section><section style=\"margin:0 4px 9px 0;padding:9px 12px;background-color:#fbfaf4;border:2px solid {{color}};border-radius:12px;box-shadow:3px 4px 0 {{color}};color:#222019;overflow-wrap:anywhere\"><p style=\"margin:0 0 3px;font-size:10px;font-family:monospace;letter-spacing:.14em;color:#74705f\">STEP 3</p><p style=\"margin:0;font-size:15px;line-height:1.45;font-weight:700\">回到集合点交流与总结。</p></section></section>",
        "color": "#222019",
        "soft": "#ffec99",
        "defaultText": "领取路线图，再确认本次安排。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Papercade",
          "repo": "anandparth/papercade",
          "url": "https://github.com/anandparth/papercade",
          "sha": "0423f3d9b0dae3d7e59e2c2fc4387fe9bed76fa6",
          "paths": [
            "src/css/components/quest.css",
            "tokens/tokens.json"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "Parth Anand"
        },
        "adaptation": "复用 px-quest 的当前项填色、段落标签与硬阴影。改为静态正文卡并允许文字换行。"
      },
      {
        "id": "marginalia-inline-margin-note",
        "name": "杂志页边注记",
        "group": "正文",
        "category": "轴线/总结",
        "theme": "编辑正文",
        "keywords": [
          "注记",
          "页边",
          "脚注",
          "报刊",
          "轴线",
          "杂志"
        ],
        "html": "<section style=\"box-sizing:border-box;border-left:3px solid {{softHue}};border-radius:0 8px 8px 0;padding:13px 17px;background-color:{{soft}};color:{{color}};line-height:1.3;overflow-wrap:anywhere\"><p style=\"margin:0;font-size:18px;font-weight:700\">{{text}}</p><small style=\"display:block;font-size:13px;font-weight:500;color:#56646f;margin-top:6px;line-height:1.4\">页边注 · 可在这里补充背景说明</small></section>",
        "color": "#164e63",
        "soft": "#f0f5f7",
        "defaultText": "沿着这条线索继续看，能发现下一段的重点。",
        "parameters": {
          "color": true,
          "text": true
        },
        "assets": [],
        "source": {
          "name": "Marginalia",
          "repo": "andyed/marginalia",
          "url": "https://github.com/andyed/marginalia",
          "sha": "c063362fcd10741cd1fac39a600e4cbeb4534fe6",
          "paths": [
            "marginalia.css",
            "index.html"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE",
          "author": "Marginalia contributors (andyed)"
        },
        "adaptation": "使用 Marginalia 为窄栏提供的内联 margin note，而非宽屏外溢页边模式。保留左线、标题与小字说明。"
      },
      {
        "id": "gif-3-dots-bounce",
        "name": "跳跃三点",
        "group": "分割",
        "category": "动态",
        "theme": "纸本装饰",
        "keywords": [
          "GIF",
          "动态",
          "分割线",
          "3-dots-bounce"
        ],
        "color": "#4866cf",
        "parameters": {
          "text": false,
          "color": false
        },
        "defaultText": "",
        "html": "<section style=\"text-align:center;margin:12px 0\"><img alt=\"跳跃三点\" style=\"display:inline-block;width:100%;max-width:420px;height:auto;vertical-align:middle\" src=\"data:image/gif;base64,R0lGODlhWAI8APEAAAAAAEhmz8zV8QAAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJBgAAACwAAAAAWAI8AAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXr2DDih1LtqzZs2jTql3Ltq3bt3Djyp1Ld6uAAHgDCKjLt69fvnfzCt77t7Dhw2IDC16MuLHjx1IXSw4AubLly0EnT8bMubNnmJolfx5NuvRHxaHxEjbNurVrhqlFH0St+rXt25Vph15NMDXu38D96tbMW2BsysGTK3d7HK/B4YuLL59OHWxz5L2bLwwsvbr370iP/h+8nlAz+PPoifp+fl069Nrp48vPqbs7gOvOC4qfz7//TAH2DfRedPpp59+BCN5EXoH7Jejggy0tKGB7EHIG4IUYZqjhhhx26OGHIIYo4ogklmjiiSh+SNKA8A2EH3YNpSjjjDTWaOONONKYVI489ujjj0D2WFKDLuIHUZBIJqnkkkFWOB103bGYV4BOVmllRvWVZ+CVXHaZkoRehikmSESOaeaZFw1IJZpstqmQeW7GKadD3M1p55145qnnnnz26eefgAYq6KCEFmrooYgmquiijDbq6KOQRirppJRWaumlmGaq6aacdurpp6CGKuqopJZq6qmopqrqqqy26uqrBLAiFBAAIfkECQYAAAAsAAAAAFgCPACBAAAASGbPzNXxAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06o1KCCA2wAC1sqdS7fuy7Zv88a1y7ev378S8wp+C7iw4cN88Q7Wi7ix48dgFy+GTLmy5aeKJb/dezAz58ugQ4tmqXkyW8mfR6tezTpj6cEGXwdoTbu2bYaZS6fOvTj17d/AVfNGXVC22+DIk4c2Ppvg8N7Ko0tHzLw48+bTs2uvKzv29e3gw/6nLd2ZuW/nbs+LX8+eKW/1zwerl9y+vv2lAtQTrH5as/77AAZYFH/WkSfggQgO+NpBBCbo4IM6GehddxBWaCFN7yEUn2D/XQhZfiCGKOKIJJZo4okopqjiiiy26OKLMMaIokr5LXQddg3JqOOOPPbo449A8phUkEQWaeSRSBZ5040QJenkk1BGmaSHFm7IGJVYZllTg1p26aVKXH4p5pghUUjmmWhytGGHabbpJkP0vSnnnBHhxSadeOap55589unnn4AGKuighBZq6KGIJqrooow26uijkEYq6aSUVmrppZhmqummnHbq6aeghirqqKSWauqpqKaq6qqsturqqwewxiorTgEBACH5BAkGAAAALAAAAABYAjwAgQAAAEhmz8zV8QAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzps2bOHPq3Mmzp8+fQIMKHUq0qNGjSJMqXcq0qdOnUKNKnUq1qtWrWLNq3cq1q9evYMOKHUtWo4AAaNMKKMu2rdu3TNPKTQu3rt27eGPO3Rsgr9+/gANbPMtX7tqEhNEeFsy4sWOxhfciTDx38ePLmDM/jTz3IGW+mkOLHg30c2TLAjmjJc26tWuYqjsTjL36te3buD2aLoyadt/cwIMLf+i74G6+qIcrXw68+Gzfvw2aTs68uvW8xw0b902d8/Xv4O3+xpbO3eD48OjTiz1OHYBzgtnVqp9PX+v0hO8H5q/Pv//X8wXt59+ABFrlHXm0tVfgggwqdd9B0EXX4IQUJiWAggLFp12FHHYIlYAehijiUCCO2NqFKKao4oostujiizDGKOOMNNZo44045ggjThoGgKFnOgYp5JBEFmnkkUJaiOSSTDbp5JNL5gTgQ1BWaeWVWEJp4pYZ8sbll2Dy9GCYZJZp5plopqnmmmy26eabcMYp55x01mnnnXjmqeeefPbp55+ABirooIQWauihiCaq6KKMNuroo5BGKumklFZq6aWYZqrpppx26umnoIYq6qiklmrqqaimquqqrLbqKkUCAQEAIfkECQYAAAAsAAAAAFgCPACBAAAASGbPzNXxAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr14YCAgQQ8LWs2bNo0yYUy5at2rdw48pdGratXbIK64rFO7ev37+AO9odHCCh3ruBEytezHggYcIHH7dtTLmyZbOS7Ro8/Jjv5c+gQzPlLNkzgMyTRatezdonas0DSXc23NZ069u4c2t8nVogb7ebZ+seTrw4Q9mEPf8Wa/C18efQjf8uiHyw6epsbUffzv3ydILYa/4X/N69vPnGzpvzpv5b+/n38NVi107e9/L4+POrfawwPcHlhekn4IBd1eXeeJIdFF52BDboIFykubfgXg9WaKFZAhzo2HoXdujhW/V9KOKIW/lH4okoVpVZiiy2GFWELnKX4Yw01mjjjTjmqOOOPPbo449ABinkkETu6FOGFxWp5JJMNunkk1AymVSUVFZp5ZVYVnlVllx26eWXWcYo5phklmnmmWimqeaabLbp5ptwxinnnHTWaeedeOap55589unnn4AGKuighBZq6KGIJqrooow26uijkEYq6aSUVmrppZhmqummnHbq6aeghirqqKSWauqpqKaq6qqsturqqwWwxrpmQAAh+QQJBgAAACwAAAAAWAI8AIEAAABIZs/M1fEAAAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXr2DDih1LVqOAAGjTCmB4Ni3atWXjyp1L96bbuwEU4nVbt6/fv4A77r2LcDDfwIgTK14MoK3hAHAJOjYc+eDkyowza97M9PFhgp7TIpzsFjPn06hT5wyN1iDrvAZJ41VNu7ZtlrIHV86913To28CDC+f4uvXA4rCPsx7OvLnzhbzx7n6N+fXz69idWy+4fWD0u6az/osfv7m78t+gi5Nfz57x97exQ2N+r7a9/ft+0bv2HJ91ePwABtgVb/8JRGBhywmo4IJcyVagd9IlZB6DFFaomX4WZqghYo9t6OGHfjkI4ogkyiXAgyWmqOKKLLbo4osBnijjjDTWaOONOOao44489ujjj0AGKeSQOl5F5JFIJqnkkkw2mWRSTkYp5ZRUVimlkVZmqeWWXFYJ45dghinmmGSWaeaZaKap5ppstunmm3DGKeecdNZp55145qnnnnz26eefgAYq6KCEFmrooYgmquiijDbq6KOQRirppJRWaumlmGaq6aacdurpp6CGKuqopJZq6qmopqrqqqy26mpcAgEBACH5BAkGAAAALAAAAABYAjwAgQAAAEhmz8zV8QAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzps2bOHPq3Mmzp8+fQIMKHUq0qNGjSJMqXcq0qdOnUKNKnUq1qtWrWLNq3cq1q9eQAgIEEPC1rNmzaNMmFMuWrdq3cOPK1RmWLVmFddu2vZsw79i5gAMLHszQ7961ehP3TSyWL+HHkCOXNazYIGPGBy+3lcy5s2epmt1aDi2aIOXEjj+rXs2aJ+nSAk8zTv1abOvbuHPDrB2gIG/bA2Wj1k28uHGPwvU6/t17IPPj0KNLd/g8OO/lv6dr3649+WGCvAv+erfLvbx53eMb+64t/vr59/A/hx8dOjP7+PjzD57fXnNqgfzpJ+CAab2m0GUHkkbgggyWVV9h6jH0YIMUVngVZf9phKGFHHZIlQAZfgSihySWaOKJKKao4oostujiizDGKCNNINZo44045qjjjjz26OOPQAYp5JBEFmlkjxceqeSSTDbp5JNQLplUlFRWaeWVWFaZZJZcdunll1fOKOaYZJZp5plopqnmmmy26eabcMYp55x01mnnnXjmqeeefPbp55+ABirooIQWauihiCaq6KKMNuroo5BGKumklFZq6aWYZqrpppx26umnoIYq6qiklmrqqaimquqqrLbq6qsFsMZaUUAAIfkECQYAAAAsAAAAAFgCPACBAAAASGbPzNXxAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS9algABo0wpgeDYt2rVl48qdS/em27sBFOJ1W7ev37+AO+69i3Aw38CIEysm2/atwsaG4RKEPFjy4suYMz+lrLaw4cMEP4PWTLq0aZ+cCRsUnXY167ynY8ueDZO1wdR7LePGa5m279/AN76GPXA42tDGgytfzvzh8IK77+oe3ru59evBo7vt/bxgd+zgw/7PNk5c4Pfir8WrX69Ze+fJrKu7r86+vv257h17F+358/3/AMp1Hny5PVZZgAgm+NWABG7HFm8KRighVrZNaOGFmPmH4YYcAsYZfR2GKOJYAoA44okopqjiiiy26OJGJcYo44w01mjjjTjmqOOOPPbo449ABilkjlcNaeSRSCap5JJMIplUk1BGKeWUVEZZZJVYZqnlllS+6OWXYIYp5phklmnmmWimqeaabLbp5ptwxinnnHTWaeedeOap55589unnn4AGKuighBZq6KGIJqrooow26uijkEYq6aSUVmrppZhmqummnHbq6aeghirqqKSWauqpqKaq6qqsthpXQAAh+QQJBgAAACwAAAAAWAI8AIEAAABIZs/M1fEAAAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXmgICBBDwtazZs2jTJhTLlq3at3DjytUZli1ZhXXbtr07t6/fv4A35tXL16DewwECK17MuPHAwYgPIo7suLLly2Unt5WseTPmz6BDP+3s+TFpu6JTq179cnBhw6cTE4ztlrXt27g5QkZtcPfkwrTF5h5OvDhD36UHBpctEPnh18ajS799ujft17Sna9+uOjtB54QL/nrnTr584/HKY3PubL69e7/g94pXb10z9Pf483ddDpv9Wsr6BSigVvHxNt9kDdV134AMNuhUgWItuNuCDlZo4VXoISQAhRd26CFUGX4o4ohaVUfiiShiqFmKLLYY1YQuxqjhhjTWaOONOOao44489ujjj0AGKeSQRBa5o0Ub/mTkkkw26eSTUEbZZFJSVmnllVhmaeVVWnbp5ZdgainjmGSWaeaZaKap5ppstunmm3DGKeecdNZp55145qnnnnz26eefgAYq6KCEFmrooYgmquiijDbq6KOQRirppJRWaumlmGaq6aacdurpp6CGKuqopJZq6qmopqrqqqy26uqrB7DGKutbAQEAIfkECQYAAAAsAAAAAFgCPACBAAAASGbPzNXxAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS1aogABo0wooy7at27dM08pNC7eu3bt4Y87dGyCv37+AAxs8q1YhYb6FBStezDjs4blrDyLe27iy5ctRH/OVPFku5s+gQwftjHYw6cSiU6te3fJ0aYKu6bKeTbu2x9gFNU+ObLu3798MdSPmLRA38OPIP+smDjt23+ank0ufLlh4AOYCre9lrh019e/g2/1Gzx0b+/jw6NN/7Y7WvGuE1rGrn09/qnHopBMur8+/P1T23hWXn38EFoiVc88V1JmBDDYYFYLwbefghBQmBWB7CwkgX4UcdtjTfR6GKKJRII44ooYopqjiiiy26OKLMMYo44w01mjjjTjmCCNEAG4Yk45ABinkkEQWaaSQFh6p5JJMNumkkhGdd9OTVFZp5ZVPmthbfFp26eVP+30p5phklmnmmWimqeaabLbp5ptwxinnnHTWaeedeOap55589unnn4AGKuighBZq6KGIJqrooow26uijkEYq6aSUVmrppZhmqummnHbq6aeghirqqKSWauqpqKaq6qqs9hYQACH5BAkGAAAALAAAAABYAjwAgQAAAEhmz8zV8QAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzps2bOHPq3Mmzp8+fQIMKHUq0qNGjSJMqXcq0qdOnUKNKnUq1qtWrWLNq3cq1q9evYMOKHUu2rNmzaNOqdSkggNsAAtbKnUu37su2b/PGtcu3r9+/EvHmHQy4sOHDfQcrDoC4sePHYRcvhky5smWgguEqlKz4sufPoNlK3lswM2fNoVOrXr3RdOeCp1+znk279ubYBl2Pts27N+3Yb0sDd0vat/HjlYczhj0cufPniHUvLg5AOfTr2O0qd2sQePbv4LX+4qUufDj56pzDq18PVTJC6YrPA3Atn739+z7ho2bufaGA+vgFKOBN/fGH24AIJjiUdd0dqOCDEOrEYIPuRWjhhTLpp9d78WHI3n8ghijiiCSWaOKJKKao4oostujiizDGiOJD2y2X0H8ryajjjjz26OOPQPKYVJBEFmnkkUgWSeN2OCXp5JNQRpmkh6Fp+BaAVGapJUsTbunllyt1CeaYZIpUYJloptnaaViq6eabDFUI55x0QjRenXjmqeeefPbp55+ABirooIQWauihiCaq6KKMNuroo5BGKumklFZq6aWYZqrpppx26umnoIYq6qiklmrqqaimquqqrLbq6qsHsMYqq1wBAQAh+QQJBgAAACwAAAAAWAI8AIEAAABIZs/M1fEAAAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXr2DDih1LtqzZs2jTql3Ltq3bt3Djyp1Lt65DAQHyBhBgt6/fv3Lx6h3MF7Dhw4i9Ch7MOLHjx5CdMp4cILLly5h7UqacubPnzyw3TwZNurTpjYtF5y18urXrz6lXI1Q9+rXt249j62VNUPdm3riDC59Lu3JB35SBD1/OHC1ywgaL521OvbpVwcoLSjdOcLv17+CX/m5G+Jyx8uLh06sPWv78du7dRa+fTz8neu3vyU/OXr+//5Te9bYdfwMJQOB/CCYYUoDx3afggxCyVB50DdIWIXUGZqjhhhx26OGHIIYo4ogklmjiiSimqGKID70HHwAT7lXSijTWaOONOOaoo41J7ejjj0AGKeSPLeaHn2omDankkkw2OeSFl8Uom0HIHQjllVhixCCV+2Xp5ZcabQnmmGR+5GCZaKaJUXtqtukmReO9Keecd01J55145qnnnnz26eefgAYq6KCEFmrooYgmquiijDbq6KOQRirppJRWaumlmGaq6aacdurpp6CGKuqopJZq6qmopqrqqqy26uqrBbDG6lJAACH5BAkGAAAALAAAAABYAjwAgQAAAEhmz8zV8QAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzps2bOHPq3Mmzp8+fQIMKHUq0qNGjSJMqXcq0qdOnUKNKnUq1qtWrWLNq3cq1q9evYMOKHUu2rNmzaNOqXcu2rdu3cOPKnUu3rt27ePPq3cu3r9+/gAMLHnxUQIDDAQQQXsy4sU7DiCMrdky5smWTkCNrvsy5s2eLmkMH+Ey6tOmCokWfXs3acurQrWPLDpz59eHJs3Prrmsb9u7fwJdCxt1wuMLatokHX868Z2qGzw8if628ufXrMadLRqgdcXUAvRH+Yx9P3mV4hOcNhj9cvr17kutHo15/MP37+/g1xldPv/7r/AAGOFF3oRFHoGbfATBdggL+JcCDEEYo4YQUVmjhhRhmqOGGHHbo4YcghnjhQ/GxN1CJ8iX04EUitujiizDGKOOMLyZF44045qjjjjiSWCJBKJLE45BEFmkkjw3SFp+BSybp5JOg9QeklFBWaeVC+81n35Vcdnlib+iB6eWYXR6YoJlkpslldAqxqeabVRr3kJxw1mnnnXjmqeeefPbp55+ABirooIQWauihiCaq6KKMNuroo5BGKumklFZq6aWYZqrpppx26umnoIYq6qiklmrqqaimquqqrLbq6qsDGgUEACH5BAkGAAAALAAAAABYAjwAgQAAAEhmz8zV8QAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzps2bOHPq3Mmzp8+fQIMKHUq0qNGjSJMqXcq0qdOnUKNKnUq1qtWrWLNq3cq1q9evYMOKHUu2rNmzaNOqXcu2rdu3cOPKnUu3rt27ePPq3cu3r9+/gAMLHky4sOHDiBMrXsy4sePHkCNLnkxZq4AAmDMLqMy5c+PLmUNv9ky6dODQqDObXs36LujUolvLnq0U9GiHthfChk27t++fuxkGP/h6t+bfyJPPLJ76dkHmqJ0LNM5bufXrKaljRqg9gMHuobH+ix8PErz3guafm5dOvr17ienRg/8+/739+w2h73auH7b0+PgFJsCABBZo4IEIJqjgggw26OCDEEYo4YQUVrjgQ+ZtN1CG5w3UX2wQWSjiiCSWaOKJKJKYVIostujiizC2iGGGBHFIH3USxajjjjz2GGOAgH0YHUFCgqief0AmqeR09dXYpEHQsbfklO0BuOGTVGapJZM4HtTdlmBuKaSUAIwZ5plZDqeQmmi2uWRuD8Hp5px01mnnnXjmqeeefPbp55+ABirooIQWauihiCaq6KKMNuroo5BGKumklFZq6aWYZqrpppx26umnoIYq6qiklmrqqaimquqqrLaqUUAAIfkECQYAAAAsAAAAAFgCPACBAAAASGbPzNXxAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dw48qdS7eu3bt48+rdy7ev37+AAwseTLiw4cOIEytezLix48eQI0ueTLmy5cuYM2vezLmz58+gQ4seDVdAgAACIJpGrfp0atKwY+s8TZs2w9q1b+M+Lbu3b5erd7tGGFz4a4PFdx//zbw5SOG4EULPfXC6befYs2O0Tp0g9+vev/4H0E6+/EPx4wuiN7jevPv3BJNPXy4fOn30y+HvFcC/v///AAYo4IAEFmjggQgmqOCCDDboIIHnoZeeQBJOCECFqj2o4YYcdujhhyBumFSIJJZo4okolhhhexRKGB6LDaUo44w01piifn3VZ1x8+PEoXn44BskcjC1+x554QibpHJEXIqmek0pG2ZuR1XEnnZVSZhmbjsMdxCVrXloHpJZkfgadbruhGV2ZbJK22pgJvdkamG3WaeedeOap55589unnn4AGKuighBZq6KGIJqrooow26uijkEYq6aSUVmrppZhmqummnHbq6aeghirqqKSWauqpqKaq6qqstupqngIBAQAh+QQJBgAAACwAAAAAWAI8AIEAAABIZs/M1fEAAAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXr2DDih1LtqzZs2jTql3Ltq3bt3Djyp1Lt67du3jz6t3Lt6/fv4ADCx5MuLDhw4gTK17MuLHjx5AjS55MubLly5gza97MubPnz6BDix4NV0CAAAIgmkat+nRq0rBj6zxNmzbD2rVv4z4tu7dvl6t3u0YYXPhrg8V3H//NvDlI4bgRQs99cLpt59izY7ROnSD3696//gfQTr78Q/HjC6I3uN68+/cEk09fLh86ffTL4e8VwL+///8ABijggAQWaOCBCCao4IIMNugggeehl55AEk4IQIWqPajhhhx26OGHIG6YVIgklmjiiSiWGGF7FEoYHosNpSjjjDTWmKJ+fdVnXHz48ShefjgGyRyMLX7HnnhCJukckRciqZ6TSkbZm5HVcSedlVJmGZuOwx3EJWteWgeklmR+Bp1uu6EZXZlskrbamAm92RqYbdZp55145qnnnnz26eefgAYq6KCEFmrooYgmquiijDbq6KOQRirppJRWaumlmGaq6aacdurpp6CGKuqopJZq6qmopqrqqqy26mqeAgEBACH5BAkGAAAALAAAAABYAjwAgQAAAEhmz8zV8QAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzps2bOHPq3Mmzp8+fQIMKHUq0qNGjSJMqXcq0qdOnUKNKnUq1qtWrWLNq3cq1q9evYMOKHUu2rNmzaNOqXcu2rdu3cOPKnUu3rt27ePPq3cu3r9+/gAMLHky4sOHDiBMrXsy4sePHkCNLnky5suXLmDNr3sy5s+fPoEOLHg1XQIAAAiCaRq36dGrSsGPrPE2bNsPatW/jPi27t2+Xq3e7Rhhc+GuDxXcf/828OUjhuBFCz31wum3n2LNjtE6dIPfr3r/+B9BOvvxD8eMLoje43rz79wSTT18uHzp99Mvh7xXAv7///wAGKOCABBZo4IEIJqjgggw26CCB56GXnkASTghAhao9qOGGHHbo4YcgbphUiCSWaOKJKJYYYXsUShgeiw2lKOOMNNaYon591WdcfPjxKF5+OAbJHIwtfseeeEIm6RyRFyKpnpNKRtmbkdVxJ52VUmYZm47DHcQla15aB6SWZH4GnW67oRldmWySttqYCb3ZGpht1mnnnXjmqeeefPbp55+ABirooIQWauihiCaq6KKMNuroo5BGKumklFZq6aWYZqrpppx26umnoIYq6qiklmrqqaimquqqrLbqap4CAQEAIfkECQYAAAAsAAAAAFgCPACBAAAASGbPzNXxAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dw48qdS7eu3bt48+rdy7ev37+AAwseTLiw4cOIEytezLix48eQI0ueTLmy5cuYM2vezLmz58+gQ4seDVdAgAACIJpGrfp0atKwY+s8TZs2w9q1b+M+Lbu3b5erd7tGGFz4a4PFdx//zbw5SOG4EULPfXC6befYs2O0Tp0g9+vev/4H0E6+/EPx4wuiN7jevPv3BJNPXy4fOn30y+HvFcC/v///AAYo4IAEFmjggQgmqOCCDDboIIHnoZeeQBJOCECFqj2o4YYcdujhhyBumFSIJJZo4okolhhhexRKGB6LDaUo44w01piifn3VZ1x8+PEoXn44BskcjC1+x554QibpHJEXIqmek0pG2ZuR1XEnnZVSZhmbjsMdxCVrXloHpJZkfgadbruhGV2ZbJK22pgJvdkamG3WaeedeOap55589unnn4AGKuighBZq6KGIJqrooow26uijkEYq6aSUVmrppZhmqummnHbq6aeghirqqKSWauqpqKaq6qqstupqngIBAQAh+QQJBgAAACwAAAAAWAI8AIEAAABIZs/M1fEAAAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXr2DDih1LtqzZs2jTql3Ltq3bt3Djyp1Lt67du3jz6t3Lt6/fv4ADCx5MuLDhw4gTK17MuLHjx5AjS55MubLly5gza97MubPnz6BDix4NV0CAAAIgmkat+nRq0rBj6zxNmzbD2rVv4z4tu7dvl6t3u0YYXPhrg8V3H//NvDlI4bgRQs99cLpt59izY7ROnSD3696//gfQTr78Q/HjC6I3uN68+/cEk09fLh86ffTL4e8VwL+///8ABijggAQWaOCBCCao4IIMNugggeehl55AEk4IQIWqPajhhhx26OGHIG6YVIgklmjiiSiWGGF7FEoYHosNpSjjjDTWmKJ+fdVnXHz48ShefjgGyRyMLX7HnnhCJukckRciqZ6TSkbZm5HVcSedlVJmGZuOwx3EJWteWgeklmR+Bp1uu6EZXZlskrbamAm92RqYbdZp55145qnnnnz26eefgAYq6KCEFmrooYgmquiijDbq6KOQRirppJRWaumlmGaq6aacdurpp6CGKuqopJZq6qmopqrqqqy26mqeAgEBACH5BAkGAAAALAAAAABYAjwAgQAAAEhmz8zV8QAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzps2bOHPq3Mmzp8+fQIMKHUq0qNGjSJMqXcq0qdOnUKNKnUq1qtWrWLNq3cq1q9evYMOKHUu2rNmzaNOqXcu2rdu3cOPKnUu3rt27ePPq3cu3r9+/gAMLHky4sOHDiBMrXsy4sePHkCNLnky5suXLmDNr3sy5s+fPoEOLHg1XQIAAAiCaRq36dGrSsGPrPE2bNsPatW/jPi27t2+Xq3e7Rhhc+GuDxXcf/828OUjhuBFCz31wum3n2LNjtE6dIPfr3r/+B9BOvvxD8eMLoje43rz79wSTT18uHzp99Mvh7xXAv7///wAGKOCABBZo4IEIJqjgggw26CCB56GXnkASTghAhao9qOGGHHbo4YcgbphUiCSWaOKJKJYYYXsUShgeiw2lKOOMNNaYon591WdcfPjxKF5+OAbJHIwtfseeeEIm6RyRFyKpnpNKRtmbkdVxJ52VUmYZm47DHcQla15aB6SWZH4GnW67oRldmWySttqYCb3ZGpht1mnnnXjmqeeefPbp55+ABirooIQWauihiCaq6KKMNuroo5BGKumklFZq6aWYZqrpppx26umnoIYq6qiklmrqqaimquqqrLbqap4CAQEAIfkECQYAAAAsAAAAAFgCPACBAAAASGbPzNXxAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dw48qdS7eu3bt48+rdy7ev37+AAwseTLiw4cOIEytezLix48eQI0ueTFmmgACYMwuozLlz48ygM3seTVpw6NMBSqteffcyatCbWcuezfb16YWuYzvMTbu376C2Qyd8zZD47+PIaboOjln3wOWonROEflp68uvYSzIXXnA7Qu/Zw/6LB0ndtvTtmA2iTz2+vfuL69Wjlw/+vf37DeNPX++8/Gvr+PElwIAEFmjggQgmqOCCDDbo4IMQRijhhBRWuCBE/oV23nrsCcRhhw1ZKOKIJJZo4okokphUiiy26OKLMLYYUX0DfUiQjQ/FqOOOPPYYY4CDZQhghtXthx6AQCZ5X3lIAqDfjfMpKeWU+UUJJY1UZqmlh8x91+WWYGpJZABIjtlkmGjeZ5xCa6bpppS85djcm3TWaeedeOap55589unnn4AGKuighBZq6KGIJqrooow26uijkEYq6aSUVmrppZhmqummnHbq6aeghirqqKSWauqpqKaq6qqstuoqQgIBAQAh+QQJBgAAACwAAAAAWAI8AIEAAABIZs/M1fEAAAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXr2DDih1LtqzZs2jTql3Ltq3bt3Djyp1Lt67du3jz6t3Lt6/fv4ADCx78UUCAwwEEEF7MuLFOw4gjK3ZMubJlk5EzI77MubPnipA1S/5MurRpgqJFn17NunLo1Ignt55N2y9s1bVz67Z7W/Pu38Ddvr4t+yDk4gyPB1/OfOhw2MgHpmY4vbn16zh7bzb4fLRx4tjD/ot3qf3wQe0I0Y9fz76k+oLlAxiM376+/Y6305efv/++//8UPRedQN2JVlyBmg0IIF8CNOjggxBGKOGEFFZo4YUYZqjhhhx26OGHFVrU4ELxmSddiRCBqOKKLLbo4oswsphUjDTWaOONONY4UonynUjfQzkGKeSQROa44GoIZnZgfAoe6eSTDv2IWn9QVmkldVT62NuVXHbJX37nbenlmF0mqaCZZKbJZXUKsanmm1UqB+RhTcJp55145qnnnnz26eefgAYq6KCEFmrooYgmquiijDbq6KOQRirppJRWaumlmGaq6aacdurpp6CGKuqopJZq6qmopqrqqqy26uqrA68GBAA7\"></section>",
        "source": {
          "name": "SVG Spinners",
          "repo": "n3r4zzurr0/svg-spinners",
          "url": "https://github.com/n3r4zzurr0/svg-spinners",
          "sha": "abfa05c49acf005b8b1e0ef8eb25a67a7057eb20",
          "paths": [
            "svg-smil/3-dots-bounce.svg"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "保留动画，透明 GIF 转码，横线适配。"
      },
      {
        "id": "gif-bars-scale",
        "name": "声波律动",
        "group": "分割",
        "category": "动态",
        "theme": "纸本装饰",
        "keywords": [
          "GIF",
          "动态",
          "分割线",
          "bars-scale"
        ],
        "color": "#168c83",
        "parameters": {
          "text": false,
          "color": false
        },
        "defaultText": "",
        "html": "<section style=\"text-align:center;margin:12px 0\"><img alt=\"声波律动\" style=\"display:inline-block;width:100%;max-width:420px;height:auto;vertical-align:middle\" src=\"data:image/gif;base64,R0lGODlhWAI8APEAAAAAABaMg7/f3AAAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJBgAAACwAAAAAWAI8AAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0hZBljKdGnSp1CjSp1KlWfTplWzat3KtavXhVeZfh1LtqzZszfDOkXLtq3bt3Alqg0Qt67du3i/zs3Lt6/fvz73Ah5MuLBhkoIFJj7MuLFjxosXP55MuTLcyGota97M2SvmsJ1Dix5t9PNVgqaxDpRMurXr1w1Ti12dmTZo26dh697NG4DstYprB789PHfv48g5/6aLW3Vx576FJ59OHbL05aivS6/OvTtf7M1n/j8XH5249/Po34IfD7y8cffQ08ufr1e7+fXwydPfz38q/v/b9SfggEQBeJ997xGo4IJWIQidgQkyKOGEMkH4oIP6UajhhilZSB5+HIYoYkgetgfiiK8JoOKKLLbo4oswxijjjDTWaOONOOao4448yvhQicyxF2R+7THU45FIJqnkkkw2mWRSTkYp5ZRUVinljxiamOWQrClk5ZdghimmlSjuBmR2B5pX5ppsyrUlmu+d2OacdB50ZnhaqlnnnnveKSSc8fEpaJt+EsllgIMmOmKhcirqqIaMvvnopBxGmmaElGZKoKVxIqrpp/txeqGeoJYqn6gfemrqqtyhmiemV6zGOp2rh5Iq66290Qpohrj2qlujvgZLIbDCFqsgscYmyx+yyjabXpfORssgtNJWKyC11mY7H7badusdt96GO6uq4paLHLjmpqvuuuy26+678MYr760BAQAh+QQJBgAAACwAAAAAWAI8AIEAAAAWjIO/39wAAAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPnzgDCB0qFKjRo0iTKl3KlCZRok2jSp1KtapVpE+HXt3KtavXr2AlZi06UIDZs2bDql3Ltq3bmGMDEIz7tq7du3jzNqQ7kK/ev4ADC7bqF0DhwYgTK148s/BhxpAjS56c0fFYypgza95c0HJWzqBDixbs+eno06hThy0NVbXr17CVstba93Ltz7dNx97Nu3fE2WQFApebu7Xv48iTD59rW3hzw8+TS5+uenlx2s5xZ9dNvbt30Na3/huHrp089+/o00MOb348e/Xw4/9lTz+6/Pv42dYv/z6///9b7XdefwAWaOBSArr33GMHNuhgTwli156EDD5o4YWNLaghfxueh+GHILYUYXATklhhiCimCNKIxIlHoX0q9obWjDTWaOONOOao44489ujjj0AGKaSPD7HIHIflMTTkkkw26eSTUEbZZFRSVmnllVhmaWWRHSqI5IAwJqTlmGSWaaaWMSrX5YtfeulhmnDGSZGR15kYppx45okQnS7amaSegAbaZ4slEsqnoIjqeSiBiTaq4qJrkujopClC2qaElGb6oaVg/qnppw1y6uZ4oJZqoKhsvmnqqvih6qeqaKzGqp6rht4p663U0XokrLj2qualr46aKqm+Fosco8Ymu2mkhCrr7LLANvvstA4iS+21+VmL7bbwacvtt955C+64v3bKK7noHvucjem2292J7sabq63y1nscvPbmq+++/Pbr778AxxQQACH5BAkGAAAALAAAAABYAjwAgQAAABaMg7/f3AAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzZkoBOHPitMmzp8+fQIMKHUr0YICjSI8WXcq0qdOnUKPSTJqUIFWkUrNq3cq1q1eeV5UODBvgq9mzaNOqXWuQrNWwbOPKnUu3bky3Y+Ha3cu3r9+/DPEKFAy4sOHDiLsSJpy4sePHkGcu1hu5suXLmDlOvvqWc+bPoENX3ky1c2nRqFOr3ku6al7Pq2PLns21NdbXp2nr3s07qG2xgykD+F22t/HjyCsSN+06OOzhwpNLn07deW7oz5fjbl69u/fd2q3+cw//vbx51OTTRz/Pvj1k9dmFM3ZPvz5g+NfJ29/Pny7+8fKt19+ABH71323iIYjddQU26KBUBwK3IIDPPWjhhURFWFyCEs6H4YcgThVgfCTmJ2CIKKaokobMKeihijDGGBKL27l4oozH6aTjjjz26OOPQAYp5JBEFmnkkUgmWeRDNHK44YQKMqTklFRWaeWVWGZZZVZadunll2CG6SWTI5pYIoUMLiTmmmy26aaYOFbXJJQd3hjnnXhCNKd+efbp50J7lsndn4QWWmOdZ9qYqISGNupnoIs+6eikd0JqZpqUZqqipWgOqumnIXKqKKaglvqgqIiSauqqA6L65ItorMZqn6stMirrrfXReqikuPbKnq5O+ipse8DSyeuwyE43Z7LMOrhss9D292y01NI3bbXYmsdnttzyt2234Lr3bbjkljduuehSd2667B63brvw6vZuvPSuBmu9+CLXY7789uvvvwCfFxAAIfkECQYAAAAsAAAAAFgCPACBAAAAFoyDv9/cAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbNmSgEBcuoUYLOnz59AgwodSrToQZ1IAxBMqtOo06dQo0qdShUl05xLr1bdyrWr169ge15VOnBs2LNo06pdy9ag2bJaBwqYS3du27t48+rdW/KtQL8AAPMdTLiwYcKAE8c9zLix48dUFTPNOhmy5cuYM7+UnJRyZ82gQ4sebZEzUs+nSatezVq16aZwK7eeTbu24ddYY3+2zbu377O4yf5d/Lu48eNFg6OGPVx2YOLIo0ufXpq4ct2pm++mzr2796PWw/47v/69vPnp5J+PF7/9vPv3ttPLhw6/vn3R89frb3+/v//H+W2X3n8EFjhYgNmpJyB9BjboYFoIMqdggoI9aOGFXEWYm3YUMojhhyAmx16H+5HIX4gopijWiBJqKJyKMMYYk4vLbTihhDLmqONJNGLXooc7UlfXkEQWaeSRSCap5JJMNunkk1BGKaWTD/XI4Y/OMTTlllx26eWXYIbZ5VZilmnmmWimaWaVLNpoZUNqxinnnHSqGaR5bw545558XpRnmy/2KeigbJaI5YKG2kjoooy6BWiNL+rZ6KSE/plooJRm2qeliJ6o6ac6cmpigqCWmqOoh5Jq6qopouomkHusxvqgq5HCKuutBNIKKa68Wqirj4r2Kmx/v14Z7LDIvlfsjccm6+x3bz4rLYjRTmvtrI8Ci+m13OaarbHbdiuufdWOa66y3zIb7rnselduu/BS92689B6XnpH15oteuvr26y6//gYsnaQCF/wbTknxZPDCDDfs8MP/BQQAIfkECQYAAAAsAAAAAFgCPACBAAAAFoyDv9/cAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMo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kqShgv5tWCKJIaao4kcjtijgiprRJeOMNNZo44045qjjjjz26OOPQAbZ40MuVjciQ0ImqeSSTDbp5JNLJgXllFRWaeWVVBLZIYBGblkfkliGKeaYZF4JI2pFhudlgme26SZDaXKpZoVv1mknihJy2OWeHt7pZ5txTsinen8WumKges7Zp6GMYojoiUc2KumDjyII6YuTZjpgpXleSqemoL7HqYmWhmqqfqPiSeqprJaXaqRYrcY63KtrnijrrcHROuiXuPaqmq6KEurrsB9OVlhlnRKr7J0MLuvsh80+K62D0U5r7X41Xqvtttx26+234IYr7rjklmvuueimq+667Lbr7rvwxivvvCEGBAAh+QQJBgAAACwAAAAAWAI8AIEAAAAWjIO/39wAAAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXr2DDih1LtqzZs2jTql3Ltq3bt3Djyp1Lt67du3jz6t3Lt6/fuwECCw78t7Dhw0MFKF5ccPBgxJAjS3boWDDByoQHYg5wGXPnypNDiw69+bNj0481e1YNerTr135Lsz49O7VA2bdXw97Nmy5uAL+D6wY+vLfx42mFt869nHjz38ijSwernDZz686xQ5/OvbvV6raz/ocHb9m7+fNRyWe+Pn74dvTw4w9Vz7l2efb3xeeXz78/T/qo5QegfwQWaNOA+K2nn4LvGejggychuGB9CVI4IYQYZliShBwWp+GHIF7U4XPueRiiYYulqOKKLLbo4oswxijjjDTWaOONOOYo40MjaldicwzpKOSQRBZp5JFIEplUkkw26eSTUDbJ448+kmgldkFGqeWWXHYJ5YmR9djeleGBaeaZCYkpIJVloummm2oyyOZ+b9YJZpwWSmjnniDiGaCcQPIpKIR+2gcoloMmWmChFf5poaKQ9sfohYY+Guml6E2qJ6acdqfpnAp2Kqp0n5JJ56io8lZqlYim6qprRquO2eqrtEoW65qB1qorhCs2ZuKuwIbYYLDEFmvsscgmq+yyzDbr7LPQRivttNRWa+212Gar7bbcduvtt+CGK+645JZLbUAAIfkECQYAAAAsAAAAAFgCPACBAAAAFoyDv9/cAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dw48qdS7eu3bt48+rdy7ev37+AAwserFRAgMOIBRBezLixQsSQAxCMjHgyZckDL2MWqNmx58+LO2e+bJly6cinIYNezZqvaM6kR5uWjZq26ta4c8t9DYC379iwZ+seThztb+G9gSdHzru48+ddj9cOPn159ebQs2ufKv02de/Wwf5j306+fNLulW2n/74+fHvz8OMLRX84dXv6m+Xr368Tv/366gHInoD8FWhgTP4FmF+CBzboYEoMukdghA9WaKFHEWao3IUcdliRhswpN56Hfwlg4okopqjiiiy26OKLMMYo44w01mjjjTi6+BCI14m44UI5BinkkEQWaeSRQyaF5JJMNunkk0zu6GOIVPaIHENQZqnlllxCSSJhPIo3ZXVflmmmQWHeNyZ4Z7ZpZpoTrvmem3R2COeCchJY554W3vkfnlfyKeiBfir456CINljogICSmeij8C0qYaNsQmrpdpJSeOmmz2WaZ36chkqcp1VWKuqprJFqpaOotuqZqkViBurqrKF9eqihuNKqa5uGRabYrsAGK+ywxBZr7LHIJqvsssw26+yz0EYr7bTUVmvttdhmq+223Hbr7bfghivuuOSuFhAAIfkECQYAAAAsAAAAAFgCPACBAAAAFoyDv9/cAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dw48qdS9dqgLt479bdy7fv3rx5/QoeTNgsYLyFEytebPdwgJQCIktmTLmy5YuOHw/MTJDzZsedQV8eTbp0Qc8CUQNQzVq06dewF7c+HJr2Z9upXcfezfuv7tmAawe/Pby38eNugQcmvjw37tW6kUufPlY5YubXnReH/py69+9arf7rxT5ee3Pu28GrXx9VvGbz2dGfV82+vn2k7oXP/x39vv//PuVH3nvyxUcfgAgmWJOA8JVXoIMHKijhhCsx+CCBFlKo4YYkWehhfxyGKGJGHz6X4YiVSabiiiy26OKLMMYo44w01mjjjTjmqOOMD5W43YkK7SjkkEQWaeSRSBKZVJJMNunkk1A22SN/JlL5I4gJRanlllx2GSWKo/m4X5XdgWnmmQuJaaCV56Hp5psD6rcmmVeWCeedYKoJIZvx4enniHpiyKeDfxa6YaBy7mmnoYwiiGickDYqaYKPNijoopNmql6lFyZKoKagbjropXWW2maoqE7HKZCptsrbqk+juirrcbDSeeqsuJJWq6l95uqrZRGKxOKvxIaJZbHIHnpssswqGGyz0EYr7bTUVmvttdhmq+223Hbr7bfghivuuOSWa+656Kar7rrsShcQACH5BAkGAAAALAAAAABYAjwAgQAAABaMg7/f3AAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzps2bOHPq3Mmzp8+fQIMKHUq0qNGjSJMqXcq0qdOnUKNKnUq1qtWrLAVo3aoVq9evYMOKjRmgrNmyY9OqXcu2bcOzZ93KnUu3rlS4Zu3q3cu3b068aP0KHky48EfAAQwrXsy48UHEjiNLnqwXMuXLmDN7tay5s+fPSDkDEE0aMEHRoFOrXm2wNN7Tpge6hsu6tu3Us+PKji0wd97bwINP9h24N+/Rx1ELX87cL/HEu19Hpz1dd/Pr2Os+hy3deHfk37P+ix8vdnv1396pp7dOvr37qubXowevnj779/jzL41vfz5//QAGKBR/BB4n4IEI/pXcgt/9l+CDEL5UYIMM1hfhhRieNGF9Dmbo4YccbchehyB6xtWJKKao4oostujiizDGKOOMNNZoo4wPiehfhfctdOOPQAYp5JBEFhlkUkYmqeSSTDapZI487kjhlBb66OSVWGapZZMlrqZjcf2BqVyXZJb5VpRiogmdfGCa6eabranJHYdywmnnnV+uGaaeY97pJ4h5zjmigX8W6mGg56UZnqGMRogom3wS2uikBz66p6DzUappgJaSuOmn5HVaJ6ikuicqlT2Wqmpzp9K56KpTsAbX6qCvxmora7NKWeWtvOImaa/AltlnsMR+OGyxyDr6a7LMJnhss9Dq92y01LY3bbXYYndtttwKp2K34IYr7rjklmvuueimq+667Lbr7rssBQQAOw==\"></section>",
        "source": {
          "name": "SVG Spinners",
          "repo": "n3r4zzurr0/svg-spinners",
          "url": "https://github.com/n3r4zzurr0/svg-spinners",
          "sha": "abfa05c49acf005b8b1e0ef8eb25a67a7057eb20",
          "paths": [
            "svg-smil/bars-scale.svg"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "保留动画，透明 GIF 转码，横线适配。"
      },
      {
        "id": "gif-blocks-wave",
        "name": "方格涟漪",
        "group": "分割",
        "category": "动态",
        "theme": "纸本装饰",
        "keywords": [
          "GIF",
          "动态",
          "分割线",
          "blocks-wave"
        ],
        "color": "#8651ba",
        "parameters": {
          "text": false,
          "color": false
        },
        "defaultText": "",
        "html": "<section style=\"text-align:center;margin:12px 0\"><img alt=\"方格涟漪\" style=\"display:inline-block;width:100%;max-width:420px;height:auto;vertical-align:middle\" src=\"data:image/gif;base64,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Cx6ct+/VgYbVFh3MuLHjxzkL9+U7GaHVuJAza97MuaNkvZRBW66KubPp06hTD/zMNnTr0VRLq55Nu/Zf1mFd54Y9Vbbt38CDb8XdFnHlg5eFK1/OHClxq7qLHyzsu7n169ihGt5rXHT27+DD/r98XjU6dPHo06sHSZ77+vfw439sL1a+/fv4IdIPUD2///8ABijggAQWaOCBCCao4IIMNujgg08RB+GEFA52XIUYZojWhRp26KFWHBZ0nkLJfWjiiSKFGB1DJaIIn1EwxijjjDTWaOONOOao44489ugjUROp2F19JJJm0Y9IJqnkkkw26WSOWD0p5ZRUVmmlkkF6h1x5C7U40ZVghinmmE+6uJ6QAo2YkJdmtukmRGgCoCZvUvX35p14Dildnnz2maKWfgYqKEYSDmrooYgmquiijDbq6KOQRirppJRWaumlmGbq0oyadprhc56GCiGoopbaHHUscjldnKa2mppkWKm6ZxCprtZaG6xdqjorq7b2ChmuRcpaEK2+FssZsGvqOiyvxjZ725xbCusWs85WS5dRDGGLELHWdosdt96Gyxy14pZr7rnopqvuuuy26+678MYr77weBQQAIfkECQYAAAAsAAAAAFgCPACBAAAAhlG63c/rAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbNmSgEBcurcyVOnzZ9AgwodSrSo0aE9k/Y8yrSp06dQo0qNqbRqzqlYs2rdyrXrUatVBYL16bWs2bNo054dm1QsW7Vw48qdS9cl26UA7h5UKqCu37+AA9O9y9Pt2L1KBStezLgxU8I7DYNF3Nax5cuYM5uETFavwbCaQ4seTboh56t5335OXLq169eXTweQbJUyXti4c+uGK5s26IK/dwsfThxq79SHV1cuzry585rHPQNn/by69eslo6vGzr279+ynff5T/06+vHmKxwWoX8+e/fn38OPbJiy/vv3786Xj38+/v///AAYo4IAEDsdWXwUmqGBrBy7o4IOYNWhQe+tBaOGFZUlIEE5JIYjhhyA+peFAHPbkYYgophjUiAKVyNOJB5Wo4n0U1mjjjTjmqOOOPPbo449ABinkkO5FxCIALu4E44RkWUTkk1BGKeWUVFbpY1ZWZqnlllx2GaVERyap05IFyXiRl2imqeaaVs54Xph8LWSmm3TWyRGcHdqp554k4Wkin4AGutGRSNYo6KGITkRooow2CuZYZDoq6aSUVmrppZhmqummnHbq6aeghirqqKSWauqpgAaHkaqottocq1gWwerqrLvJumGFC9lK666u6SoZQ77yKmxowUaW63jDJktasU0mFKyy0C727EPTRmutX9Wahuy13ComJmoaxdntuOSWa+656Kar7rrstuvuu/DGK++8wgYEACH5BAkGAAAALAAAAABYAjwAgQAAAIZRut3P6wAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzZkoBAXLq3MlTp82fQIMKHUq0qNGhPZP2BCCgqdOnUAUcnUq1qtWrWLOCVMo1J4CuS7WKHUu2rNmzLcEq/arWJ9q3cOPKnQu37VK7XgmCpcu3r9+/gDvi3cnWLkGcXQMrXsy48d/BPgcf3uu4suXLmI1C9ip5IGKumUOLHk3a5OYAhdtOTly6tevXsBmeTq12NejYuHPrDj27s8DPa3cLH06cb2+8toMXX868+dXjhj1Tdk69unWa0FVLZ329u/fvJLP+195+G7z58+gpip+evr379xPXc4dPv779gfLL39/P//zs/gAGKOCABBbYH3DjGajggs4hyB6DEEaIm4PzUaiTVBJmqCFgFipHW1IbhihiXB2CiN+DI6aoolUlhiVQggb1hOGKNNbYUos86YXiiTvNaON9UQUp5JBEFmnkkUgmqeSSTDbp5JNPQYQjYTzqV5CMFkGp5ZZcdunll2AqOVaYZJZp5plocimlbx+6GCNPPkqU5px01mlnmD/CN6VbL+7YZ495BiooSHvm9aeVOgI66KKMZskmjI1GKqlGhaJWpYeTZqppRJUmh+WmoIa6UKeilmqqnGyequqqrLbq6qt1sMYq66y01mrrrRwRieuujfrJ668q+grssBsK6yZCnxKr7HfG5rhQsstGW12zVCoErbTYLkctnwldm+23u21raLdwgmuucOJaam2557Ybm7BRMRSvu/S6Jmy9+Hp3b7789uvvvwAHLPDABBds8MEIJ6wwgQEBACH5BAkGAAAALAAAAABYAjwAgQAAAIZRut3P6wAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzZkoBAXLq3Mmzp8+fNoMKHUq0qNGjSFP+XMqUqYCkUKNKnUq1qlWPTbNqDfD0qtevYMOKHbtyq9mfT3FmJcu2rdu3cKGenbszrda4ePPq3cuXI92/dtf2HUy4sOG8f+kGbnq4sePHkJEmnruYaeTLmDNrLjn5bOWlm0OLHk2aYWezn4GWXs26deTTW1P7dE27tm28sLXK7nm7t+/fVXNn3c0TuPHjyGsKb0p8Z/Ln0KNzXr60uU7p2LNrr0i9OgC1jLf+ix9PnmB3tN8FqF/Pfn359/Cln/fZNb79+9vn96yPv7//43/9J+CA5AVI4IEIPmfgVgk26GBmC9714IQUFhahYAW1516FHHYYHF0CMWgQaB6WaGJRF4ZXEIkntuhiTClaNqJqL+Kn4Y045qjjjjz26OOPQAYp5JBEFsneQzGyaB6NEhnp5JNQRinllFQC+VWVWGap5ZZcQokkiACIuCKTEXVp5ploplllje8lSWaIb7Ip55xYgSnmkrPRqeeeGrmZ55h/8inooF/OBSeGBOFI6KKMKuQnb41GKmmhZx2q4qSYZopnpZp26mlDBn4q6qiJBknqqaimquqqGfbI6qt6k+oG66yMykrrrXzamih6uPb6oK4DgccTf74WOyCwAglb10JHGuusdsh+x2tC4D1rrXzDGaSsTsRqe9214CIX7bY5dZvht+Gm69u406rrLrbMeUvfu/RGF22YgdarL3D37usvvE79K/DABBds8MEIJ6zwwgw37LBQAQEAIfkECQYAAAAsAAAAAFgCPACBAAAAhlG63c/rAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbNmSgEBcurcybOnz582gwodSrSo0aNIU/5cypSpgKdQo0p9mrSq1atYs2rd6rCp168BcIINy7Ws2bNo06rdOLZtT7FgBaydS7eu3btI3erNCferXLyAAwseTDjjXr19vf4tzLix48d3D7tN3HQx5MuYM2seKrktZaebQ4seTXpk57Gfl1ouzbq169cGT8f1DLu27duaZfuljbu37992dSvmDby48eNWhVcmjry58+cwlTtlDr269esfpaumjr279+9dtf77TP1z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5ppJpsnmmwpGFyKcdBIoZ1dD1alnfndyleeegMbXZ1R/BmqoeYNCVeihjG6X6FOLNiqpkcrh5OekmFL3qFORZuppcJsG1emnpOYWqlClpvrbqT+NquqrQKqx6pOrsNYqmqw90WrrrprhypOuvAYrma87ASvssYkRq5OxyDbrXqV4OistepV+OO21ilnKG7bcduvtt+DGFhAAIfkECQYAAAAsAAAAAFgCPACBAAAAhlG63c/rAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbNmSgEBcurcybOnz59AgQqwSbSo0aNIkypdajGo06dQgzKdSrWq1atYszKMyrWrU61gw4odS7asRq9o0+Y0y7at27dwlaqdyzWu3bt48+rNSLfv172AAwseDNevYZ+EEytezBjp4cc6G0ueTLmySMiQLWvezLlzQsyPPYseTXox6MOlU6te/fa0YdawY8uu6trv7Nu4c8us3Ve379/AL/OeG7y48eMShxNHzry5cwDK1T6fTt139LTVs2tnfR3t9u/gO/539xq+vPnG47ueX88ecPq67ePLd/s+6vz7+MPWh5q/v/+p+z3134AEEhXgXwUmqCBLB0q1IHUCRCjhhBRWaOGFGGao4YYcdujhhyCGKOKIGT7UIFAQkajiiiy26OKLMLIYVow01mjjjTjWaOKJiD2U449ABilkjg9Ox2OPRSapZEdH9rTkk1A21eROUVZpZUNTUnnlllwOlGVkXYZp5ZdriWnmk2QGcOaaSabJ5psKugnnnP/JSeed99mJ557s6cnnn+H5Ceig2QlK6KHOGYroosYpyuij1pEJ6aTFOUrppdxJiumms1nK6afiaQrqqKR5Suqp6ImK6qqVmcrqqxnuqQrrrIS5Suutb+GU5VC49urrr8AG21hAACH5BAkGAAAALAAAAABYAjwAgQAAAIZRut3P6wAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzZkoBAXLq3Mmzp8+fQIEKsEm0qNGjSJMqXWoxqNOnUIMynUq1qtWrWLMyjMq1q1OtYMOKHUu2rEavaNPmNMu2rdu3cJWqncs1rt27ePPqzUi379e9gAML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5JabWUAAIfkECQYAAAAsAAAAAFgCPACBAAAAhlG63c/rAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmTYMBcurcybOnz58CbgodSrSo0aNIk34U8LOpU6dKo0qdSrWq1asWmT7dyhWr169gw4oda5FrUK1c0/4ky7at27dwiZoFgFatXZ1x8+rdy7dv2a1n7wrO6bew4cOI3c6tOzht4seQI0seurjx3cmYM2veDLKyZbWcQ4seTfqg589dS6tezTrxadRPW8ueTbvta9hNa+vezTvqbdw+ewsfTjzmb+A8iytfzjzkceR4m0ufTh3ic+gBqmvfzp2ugO/gw/6Dp4t9bffz6NEzLk84vfv3rcXLn8++J/z7+DnXh52/v//H+6H234AE7hXgZwUmqCBZB1q24IMQWtVgYxFWaOFREw524YYc0pShYB2GKOJKH142Ynfzpajiiiy26OKLMMYo44w01mjjig+VaBdEN/bo449ABinkkDF6ReSRSCap5JI/5qijYw8xKeWUVFZJ5IncPQklllx2qZGWqXkp5pgRgbkVmWimqZCZsanp5ptsQvXmnGjGmRudeHppp3l59jninsH5KWiHgNo36KEWFpocoow+qOhOjUaa4KPRSWppf5S2d+mm8GWaHaegpudpqKR2N2qpqFJ3aqqsLrdqqzmwCvdqrLTWNmutuLJ2a668jrZrr8Bq9muwxEY2bLHIHnZssszytWyz0MK1np1BRWvttdhmq61kAQEAOw==\"></section>",
        "source": {
          "name": "SVG Spinners",
          "repo": "n3r4zzurr0/svg-spinners",
          "url": "https://github.com/n3r4zzurr0/svg-spinners",
          "sha": "abfa05c49acf005b8b1e0ef8eb25a67a7057eb20",
          "paths": [
            "svg-smil/blocks-wave.svg"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "保留动画，透明 GIF 转码，横线适配。"
      },
      {
        "id": "gif-wind-toy",
        "name": "旋转风车",
        "group": "分割",
        "category": "动态",
        "theme": "纸本装饰",
        "keywords": [
          "GIF",
          "动态",
          "分割线",
          "wind-toy"
        ],
        "color": "#e27739",
        "parameters": {
          "text": false,
          "color": false
        },
        "defaultText": "",
        "html": "<section style=\"text-align:center;margin:12px 0\"><img alt=\"旋转风车\" style=\"display:inline-block;width:100%;max-width:420px;height:auto;vertical-align:middle\" src=\"data:image/gif;base64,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SOKIJLJo441oXTebiSUCEBd//QWH45BERuXijqr1OCKEGgZZ5JNQ+rQcZ6BN5SNwTL4X5ZZc1vQbQzDKhaVtBcnY5ZloonSaQjlhpVOJ+yWJYpPypZlem3jmqeeefPbp55+ABirooIQWauihiAYaEZltuUdnlgIRGFGilFZq6aWYZqqppVlt6umnoIYq6qcQSSrZZs/lB9ecpo3q6qv+sMYqqp321akfcGGppqGACaFK66/AbpThqSfq6lZ7jgar7LKLOjljkFYpSeOttjJr7bWncsbkWFPxqCOj2IYrrrPbWnXss992KO66wDInp3w/XtkjulOya++191HLX6ROfnvvv8xaaeCw8t5n62nqAqxwl3HSC2SBC0ds74WqPvtovqVKrDHD5Z1IsGkNbywykXNuhySyIY+sMoslf1xvo9OuLPOHLdf57Zcz5wyiqejydSSkOgetYMcH3lyt0Ej7F9677v48b9JQA2imw8SeHPXV/31ccMz8sor11+pNzbS7YJftYbW+mq02hQenvfbbCcIIM7hw1z2f3FXvlbAa3XxLh6CIe/cteHduD2744YgnrvjijDeuUUAAIfkECQYAAAAsAAAAAFgCPACBAAAA4nc59tnIAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmTYUCAujcebOnz59AgwodSnTozqM6BRRdyrSp06dQo9ZEylOq1atYs2rd2jQnVa5gw4odS7YsRaoBzKpdy7at25gC4i5Ea1Dp27t48+rd6xWtXYNU/w4MIHiv4cOIEy9F6/dg4IJVFUueTLnyyb6MkRYGgFknYMKWQ4seTdph5tObv0JOWrq169eS/Z7eWfgxwaOwc+vebdbr5oGdcRMMvpo17+PIkzuVyzBz8cgCMSufTr061MaDkRaUbr279+826f5mFz7eM/jz6NNf1lzefHv18OPLTxgcdF3tAlW/n8+///n67N1GXoD7+WfggcjNRiAAA5KXH34IRihhaQraxmBkED7o4IQcdohYhdj1VZ5gxHlo4ol3gciYXVVleOFRv6Eo44xaARjji+a1SJuALtLo449RWTgXT6z1RaJ4wN0I5JJMyqTfQ57laFx7Uz7Y5JVYOrnhdpqxeOGLRwppZZZklrkedM9hlxaazhVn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bcXCxXq3r9+/gAM3dPu24FjBiBMrXvw1L1UBBfMynky5suWcjosaPHy5s+fPoB8OfXxVLGSCnEOrXs16MuGipw3rJei4te3buOVmJmwwc+TUuYMLH670NeHYAk3L5ku8ufPnM42/Rg4gLHLH1KFr387do3TjyGf+C8Tevbz58xLdHh26mzmA2gOVo0ZPv775vNmXp95v3XB++wAGaJt7DJGXHGnx9YdaAAI26CBrmkUEX3UIvidegg9mqGFlRFUUV1wUAjfVfxuWaOJcJL6H32awHRihixW6mOKJNNaoVnsVjijjQL4tN6ONQAYZFY7y8eXehTD+KOSSTPpEpHoHhrggiAm22OSVWP705HEUUhibfFO+mOWYZNYE3kFTqUjUlwqGKWaZcMap0msNncYgjATiWZic9bHn55+ABirooIQWauihiCaq6KKMNurooelB2Zt87eXn1kSPZqrpppx26umnmw4J6qiklmrqqaNGCpyeCGaW327+SvaG6qy01mrrqXzWd+lvsyWlJJ25Biusd6u6Op5R7L3J45nDNussRRMuy1mamm0p6bPYZitUVdT1aOFbEX4HprbklpskiyAaGaG1yprr7rNUhlhhWfNK9+695FLprbzHvjlajGjiK3CcOrq5J7/ftuvQwQM3fKWyF0qGZ6wLOmwxlhCnJnHCeSbU1sUgM3mntOmWPO6kAIessokjs+pmbETCvNvKNC9poJ60ictbzTzbGC3HB7O7as9EZ/jzvqwaV/TSLHOrn5UGc8n01Bm26TLK11KttYMi7opmyluHDeCqWYttNo1O5+z12WxvuHGVSLYtt4BpR93x3HifFy8p0NZRnPffuX2813eAF66d4IOvbfjiziWF0L9+My755JRXbvnlmGduUEAAIfkECQYAAAAsAAAAAFgCPACBAAAA4nc59tnIAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzYQCAugUcLOnz59AgwodSnSozqNIAxRdyrSp06dQo87MmRSp1KtYs2rdyrUp1aoIeXYdS7as2bNocVYNIJbgzrRw48qdS7fm2rYD39bdy7ev378Q1xo8ihew4cOIEwv9mrSwW7AFCSueTLmy5ZJrBRtkrDfv0cugQ4serZBzZsmRIXv+TLq169eGTZ9GPdB0Qcawc+vebVb2bNaPrabWybu48eNNkRYW4Jt4cNoClSOfTr16zM5hTxPkXDip9e/gw/6HVPrw7nO2w52LX8++fUjbq7Fzdk+/vv2K3uOTr53/vv//7H3lWHS09UegcAAmqKBxzS2HoIEAqLbghBSK1pyBD0KnWYUcdpjYb1WJ9VV86WEXoYcophgXiOZF6Bxu+qknUE4q1mgjVyxmxhNVB+4HgGndoXfjkEQyNduAMDoHXI9LEjhgkVBGKZNsTw53ootCMimjZ1VK6eWXJ4UIEY1KLSnbQdCBqeaaIkl4W4szZvnjhtulyaZ4zOWp55589unnn4AGKuighBZq6KGIJqpooIEh+OaRaMKZXkSLVmrppZhmqumml17F6aeghirqqKA+BONgOqI6W3aONkTqq/6wxiorqXe2N+JmmdUpIpbSsWpnrcAGS2mTc4oZJ3pl+sgQncI26+xCxJ7JH3E08rispM9mq+2Bqjp6q5K/XrjtuNtaO22vPTpZbI4QkutusHLyumSvrF2o3bv4CqssfMeqB5y9buYrMLwS9udojl0OrPCXxjIZn4P3LixxrW72d+pmzE2sMcFpWtzuxiDr2+p8MU6UcMgoKwghyf22WpqyKcdM4cqNnYcuQsTKrDOAF6/b5G94sbzz0Am6HDC7NROt9H83y7slwA0vLTV9PTPrM4hTZ23fyFHHiK3WYIvXccDnNh322eHdajPMaLetcrzSui3325EmPffdFeaK9xreCzbI99/++XYy4IRXR9XghSeu+OKMN25YQAA7\"></section>",
        "source": {
          "name": "SVG Spinners",
          "repo": "n3r4zzurr0/svg-spinners",
          "url": "https://github.com/n3r4zzurr0/svg-spinners",
          "sha": "abfa05c49acf005b8b1e0ef8eb25a67a7057eb20",
          "paths": [
            "svg-smil/wind-toy.svg"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "保留动画，透明 GIF 转码，横线适配。"
      },
      {
        "id": "gif-pulse-rings-2",
        "name": "同心波纹",
        "group": "分割",
        "category": "动态",
        "theme": "纸本装饰",
        "keywords": [
          "GIF",
          "动态",
          "分割线",
          "pulse-rings-2"
        ],
        "color": "#328ccb",
        "parameters": {
          "text": false,
          "color": false
        },
        "defaultText": "",
        "html": "<section style=\"text-align:center;margin:12px 0\"><img alt=\"同心波纹\" style=\"display:inline-block;width:100%;max-width:420px;height:auto;vertical-align:middle\" src=\"data:image/gif;base64,R0lGODlhWAI8APEAAAAAADKMy8ff8AAAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJBgAAACwAAAAAWAI8AAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXr2DDih1LtqzZs2jTql3Ltq3bt3Djyp1Lt67du3jz6t3Lt6/fv4ADCx5MuLDhw4gTK17MuLHjx5AjS55MubLly5gza97MubPnz6BDix5NurTp06hTq17NurXrpAICBBDwurbtobJzB7jNuzfO2QRj+x5O3OXugseLTxbAvLnz59CjS59Ovbr169iza9/Ovbt36iaFmCOnHf67+fPo06tfz/487Pbw48ufTx9++OQDgZevz7+////zKSeZeAThJ+CBCG6kn0AEJujggxTFlht5EFZo4UPMXajhhhx26OGHIIYo4ogklmjiiSimqOKKLLbo4oswxijjjDTWaOONOOao44489ujjj0AGKeSQRBZp5JFIJqnkkkw26eSTUEYp5ZRUVmnllVhmqeWWFwUEACH5BAkGAAAALAAAAABYAjwAgQAAADKMy8ff8AAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzps2bOHPq3Mmzp8+fQIMKHUq0qNGjSJMqXcq0qdOnUKNKnUq1qtWrWLNq3cq1q9evYMOKHUu2rNmzaNOqXcu2rdu3cOPKnUu3rt27ePPq3cu3r9+/gAMLHky4sOHDiBMrXsy4sePHkCNLnky5suXLmDNr3sy5s+fPoEOLHk26tOnTRwUIQM26ddYAsGO7nk2bqQDYqwHcDpC7tu/fP2EbFA68uHGbxIcHOM68eUveCG87p6y6uvXr2LNr3869u/fv4MOnix9Pvrz57iWXJ1RP8rz79/Djy59PH37S+vjz69/PP396heyN1N+ABBZoYH/TSQbdQdIl6OCDHTU4XG8QVmjhRMkNlOGFHHao0G7W4ebhiCQyGNuCJaao4oostujiizDGKOOMNNZo44045qjjjjz26OOPQAYp5JBEFmnkkUgmqeSSTDbp5JNQRinllFRWaeWVWGap5ZZcdunll2CGKeaYZJZp5plHBQQAIfkECQYAAAAsAAAAAFgCPACBAAAAMozLx9/wAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dw48qdS7eu3bt48+rdy7ev37+AAwseTLiw4cOIEytezLix48eQI0ueTLmy5cuYM2vezLmz58+gQ4seLVhAgNOoBZBezRos6teoW8ueXTV2Qdu0c+tGelr1QdMBdgsf/tO0b4S9iStfXvM0Q+fMo0tfCV1h9emQBWjfzr279+/gw7eLH0++vPnz6NOrX89e/MjryIOPbE+/vv37+PPrt590v///AAYo4H/vyWedgSENqOCCDDY4IHaRwXeQhBBWaOFFFN6G4IUcdgiRcQqB6OGIJC4kokEnlqjiigIlVxBwLMbIImywyWijisC9dtyNPPbo449ABinkkEQWaeSRSCap5JJMNunkk1BGKeWUVFZp5ZVYZqnlllx26eWXYIYp5phklmnmmWimqeaabLbp5ptwxinnnHSOGRAAIfkECQYAAAAsAAAAAFgCPACBAAAAMozLx9/wAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dw48qdS7eu3bt48+rdy7ev37+AAwseTLiw4cOIEytezLix48eQI0ueTLmy5cuYM2vezFmmAAEBQgf43Lm0abqgRasOLeC069doRbcumDoA7Nu4u8pGWDu3799SUzNkDby4caTEFwo/zrx5z+XDRzufTp1mcobQq2vfjjI0RO/cI8x/Hk++vPnz6NOrX8++vfv38OPLn09/fUjwDvF/rM+/v///AAYooH9JDWjggQgmqOCB99n2kH4eLSjhhBRWuGB4kEG4kIYYduihRdcpx+GHJJaI3YgGhWjiiiwepOJB2bUoo4wxuijdjDjKuBuMouXoY4uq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5cuYp8q9uDmz58+gg3bmvDe06dOoYY7GuDq169ewNbZmXTq27du4GdbuuDu379+xe/PeCry48dPCOSY/zry54eXKiTufTt0v9I3Xq2vf7jU7duncw/6Lv+pdNvjx6NM3LZ+Rvfr38HOeJzk/vv37ON23r4+/v3+y/IWk338EFmheVxIhGNGABnqm14MQRijhhBRWaOGFGGaYIWUBKqbgQwwKpOGIJJZo4okopghXUiq26OKLMMZoIYcfOsRgiADIqOOOPPZIYoO5hVijjR0CaeSRCRbpEY5INokkkzSi5eSUVC4EZZJDVqlllVeCqOSWYALZJZFZhmmmmF8eKOWZbB45ppVptiknfG96uOaceP5X50F75unnb30WFOifhNo2aI5xFqrodLORluiikB7XKEWTRmopo29WeummzFUWZZmchtqppgl5KuqpzjXmJamotorbii9wmurqrMaNSOutmFaI6665Qsjrr9TlBeywxBZr7LHIJqvsssw26+yz0EYr7UQBAQAh+QQJBgAAACwAAAAAWAI8AIEAAAAyjMvH3/AAAAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXr2DDih1LtqzZs2jTql3Ltq3bt3Djyp1Lt67du3jz6t3Lt6/fv4ADCx5MuLDhw4gTK17MuLHjx5AjS55MubLly5gza97MubPnz6BDix5NurTp06hTq17NurXr17Bjy55Nu/ZGAQECCLDNu7dL3QJx+64soLjx48iTK1/OvLnz59CjS59Ovbr1681RBiC4HSX27+DDg4sfT758+KTm06tfz769eu3cU7qfT7++fffDJwMHIDy///8e5ZYbgAQWaOCBCCao4IIMNujggxBGKOGEFFZo4YUYZqjhhhx26OGHIIYo4ogklmjiiSimqOKKLLbo4oswxijjjDTWaOONOOao44489ujjj0AGKeSQRBZp5JFIJqnkkgEBACH5BAkGAAAALAAAAABYAjwAgQAAADKMy8ff8AAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmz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o5EOQenklDMmJx2TVGYZn3ARWanlly32tpCYYJa5pZcIkWnmmuqltlpBraHJ5pzkpSYaZtHRqed4doqW556A8hnnY4EWauihiCaq6KKMNuroo5BGKumklFZq6aWYZqrpppx26umnoIYq6qiklmrqqaimquqqWgYEACH5BAkGAAAALAAAAABYAjwAgQAAADKMy8ff8AAAAAj+AAEIHEiwoMGDCBMqXMiwocOHECNKnEixosWLGDNq3Mixo8ePIEOKHEmypMmTKFOqXMmypcuXMGPKnEmzps2bOHPq3Mmzp8+fQIMKHUq0qNGjSJMqXcq0qdOnUKNKnUq1qtWrWLNq3cq1q9evYMOKHUu2rNmzaNOqXcu2rdu3cOPKnUu3rt27ePPSFcC3r96/gAOD7RugsOHCfgUrXsxYqYDDkCELaEy5smWcjw/33ZzZ8OTLoEOLJtk5wGeEpU+PXs269cPUDmG7nk17dme+EPl6rs279+XMqnMj9k28OGDgFpEbX84c7u3ku5tLn25WOXTT1LNr79pZY/Tt4MP+R7V+kbz48+iNmq+4Pr379zrbsy8Mv779m/Ip5r/Pvz/p4Rvt599vnBVo4IEIJqjgggw26OCDEEYo4YQSZiRgRBfGRuGGHHbo4YcghshhUiKWaOKJKKZoooUAapRhQyrGKOOMNKo4oGsvxtbijTz2GOCOGOXo45BEHgRkefQVqeSSMB6pn5NMRsmkkApRKeWV91mJGpRYdsmjlgWB6eWY4j03H5dkpmmfmACwqeab04HpJpx0LndbcAvphmadfIYnG0N/9imoe3qimRqegyZapmQGSqboo+8VGhmjkFZKqKSa4WbpppFyxumnoIYq6qiklmrqqaimquqqrLbq6qsUsMYq66y01mrrrbjmquuuvPY6akAAIfkECQYAAAAsAAAAAFgCPACBAAAAMozLx9/wAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dQBcidKxeu3bt480qky7evAL2AAwtm67cw38GIEyvGarjx4cWQI0smahhh5cmYM2uW6ddh582gQ4sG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\"></section>",
        "source": {
          "name": "SVG Spinners",
          "repo": "n3r4zzurr0/svg-spinners",
          "url": "https://github.com/n3r4zzurr0/svg-spinners",
          "sha": "abfa05c49acf005b8b1e0ef8eb25a67a7057eb20",
          "paths": [
            "svg-smil/pulse-rings-2.svg"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "保留动画，透明 GIF 转码，横线适配。"
      },
      {
        "id": "gif-gooey-balls-1",
        "name": "水滴融合",
        "group": "分割",
        "category": "动态",
        "theme": "纸本装饰",
        "keywords": [
          "GIF",
          "动态",
          "分割线",
          "gooey-balls-1"
        ],
        "color": "#da5274",
        "parameters": {
          "text": false,
          "color": false
        },
        "defaultText": "",
        "html": "<section style=\"text-align:center;margin:12px 0\"><img alt=\"水滴融合\" style=\"display:inline-block;width:100%;max-width:420px;height:auto;vertical-align:middle\" src=\"data:image/gif;base64,R0lGODlhWAI8APEAAAAAANpSdPTP2AAAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQJBgAAACwAAAAAWAI8AAAI/gABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iTKl3KtKnTp1CjSp1KtarVq1izat3KtavXr2DDih1LtqzZs2jTql3Ltq3bt3Djyp1Lt67du3jz6t3Lt69fqgICCBYs4K/hw4iZDl7MOEDix5Aj32xMebHky5gzk6zMmbDmz6BDR+xM2rHo06hFBy5NuuFq06ljy57LmnXCzrNz60Zbu7ZB37uDC9/au7hxwcOTK5d6vDnw5dCjF3VOvbT069h7Vt9euXD27+Bj9L7mTh55+PPoUZZfbz69+/ce2bOHT7++Rfnr7UMWwL+///8ABijggAQWaOCBCCao4IIMNugggQ/hVx5ED1Zo4YUYZqjhhhcmxeGHIIYo4oggRighdxSSqOKKLLY4on6JnYgijDTW+JuM1dmoo404UrfjjzT22ByQRNYnpHHeFakkekcWt+STTDZpHZRUfifheM9VqaV08xWU5ZZgLjchQriFaSZ0WA7J0GpJnummmD6+KaeRx7U5553pGYfnnvTZxuef9GFpJ6CEFmrooYgmquiijDbq6KOQRirppJRWaumlmGaq6aacdurpp6CGKuqopJZaZUAAIfkECQYAAAAsAAAAAFgCPACBAAAA2lJ09M/YAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dw48qdS5esgAB48+IVULev379y9QoWDLiw4cNeBysmjLix48dJF0tmDLmy5cs1J2vOi7mz588lN4sOALq06dMTR49Gzbq1awCqVb+eTdty7Ni1c+sGfBv37t/A2/a+bVBx8OPIrw5fPplv8ufQlTKfLjm69etBqWsfjL27d5t3t++LD+D8u/nzKserR8++/Uj148u7n0/fIvzx9TsL2M+/v///AAYo4IAEFmjggQgmqOCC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ePPqFRigr9+/ewMLHpz1r+HDAggrXsyYqIDDkA03nky5sszImCVb3sy5s8fMoP16Hk26dMPQqAOYXs2adOrUrWPLZvz69ezbuNE+/pv4YG3buYML5wq6N4Dfv4crXx51N/LnoJlLn44UuvXo1LNr53m9e+Tt4MPvz/RO3rBx8ejTmyzPvq/69/BBtmcfv759i/Pp358soL///wAGKOCABBZo4IEIJqjgggw26OCDBT6UX3kQQWjhhRhmqOGGHGKYVIcghijiiCSGKOGE3lVY4oostugiifs1hmKKMdZoo28zWnfjjjvmqCOPQO7n43NBFnnfkMkZqSR8SAK35JPiOdckZlBWiV5xA+Vo5ZbhIYbQhFyGWWN+YpZ5pH5mpskkeWq2ueZ1bsapHpxy1hklcnbmeWVq5+np53aY9fnnoIQWauihiCaq6KKMNuroo5BGKumklFZq6aWYZqrpppx26umnoIZ6aUAAIfkECQYAAAAsAAAAAFgCPACBAAAA2lJ09M/YAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27daBQgIIBeu3bt481YMwLev3756Awse/PavYcOEEytevPWwY8SMI0uebHTu48uAKWvezJkm5s99BXQeTbq0SNCo+Zpezbo1xNSpRbueTdu1Zdiga+ve3Rk3bN7Agyf2DVu28OPIw96mW3A58dzJo0u/6vy59dDTs2tver374e3gw/4P9U7er/jz6HNWL2/dePr38Fmynx+/vv2S6+c/v8+/P0f97PlHmlwEFmjggQgmqOCCDDbo4IMQRijhhBRWyOBDAJYHkYUcdujhhyCGKKKHSY1o4okopqjiiRhm6N2GK8Yo44w0qihgZ/m5mNqNPPbokI7X+SjkkAUBaR2RSA5ppG/uJelkf0vi9uSUAka5I5VY8mclZk1m6eV7lnUJwJJflikkkGKaqaZ9Oq7ppn85BvnmnPcBmCadeIanX558wlfenX0GOl2c0Alq6HlHHqooor8t6uh5hAL66KTZEUjppZhmqummnHbq6aeghirqqKSWauqpqKaq6qqsturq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y7ev37cC8goeHOCv4cOItQYmzDhv4seQIx9tTFmw5MuYM89cXLmz5s+gQ4fsTNqx6NOoUzsszbqw6tewU7duHbu27cucZ5O+zbt3270Jc+vuDNy38eNeGxccrhu58+dVmUsnDr269aTCp2u3fL2795/bw/4T/k6+vM3s4rUXN8++fcr08PG6n09fJPr40uvr358RP3z+mgkg4IAEFmjggQgmqOCCDDbo4IMQRijhhBQq+JB/6UFU4YYcdujhhyCG2CF2IpZo4okopljihRiGp6GKMMYo44wpAohZiy7aqOOOCuGoHY9ABimQj9MJaaSORDK33pFM0pdkc01GWd+TtElppXtUkrbklVx6d996RHYpJnsEInRfeFuOqeZ8Z/645pv6tckcnHRO+V+deGIpXp58tifnbn0Gal6RghZK3p+DGarooIAu6mh5uaX56KSUVmrppZhmqummnHbq6aeghirqqKSWauqpqKaq6qqsturqqwM4BQQAIfkECQYAAAAsAAAAAFgCPACBAAAA2lJ09M/YAAAACP4AAQgcSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dw48qdS7eu3bt48+rdy7ev37+AAwse7DOA4cOGCStezPgm4sePG0ueTFkk5MuIBVTezLnzQ8ygD3seTXovaIahUwcozbr1W9WrDwqAndq17dtjZ9OOPXC3atzAg2PV7bs4bc3Ckytvarw57eXQoxN1Tv239OvYcVbffjq79+8vue+Ljwy+vHmT49MnPs++/Ub16t3Lnz8Rfnr6hAXo38+/v///AAYo4IAEFmjggQgmqOCCDAr4mX3iQdTghBRWaOGFGGZYYVIadujhhyCG6OGDEG4noYgopqjiiiHiJ1iJ3Lko44wEwWgijTi6aCN1OfY4347N+Shke0AaN+SR5hXpG5JMfqckbE1GiR1xT16GnJRYLkeldb2Nl+WX0EEpW4xglqlcdwpVZ+aa+DnH5ps/+nYlnHSy91ydeLq3pWh59unnn4AGKuighBZq6KGIJqrooow26uijkEYq6aSUVmrppZhmqummnHbq6aeghspUQAA7\"></section>",
        "source": {
          "name": "SVG Spinners",
          "repo": "n3r4zzurr0/svg-spinners",
          "url": "https://github.com/n3r4zzurr0/svg-spinners",
          "sha": "abfa05c49acf005b8b1e0ef8eb25a67a7057eb20",
          "paths": [
            "svg-smil/gooey-balls-1.svg"
          ],
          "license": "MIT",
          "licenseFile": "LICENSE"
        },
        "adaptation": "保留动画，透明 GIF 转码，横线适配。"
      }
    ]
  };
})();
