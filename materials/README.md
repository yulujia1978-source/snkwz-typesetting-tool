# 内置素材库

| 页面 | 分类 | v0.6.3 新增 | 当前内置 |
| --- | --- | ---: | ---: |
| 正文 | 边框 | 3 | 5 |
| 正文 | 底色 | 3 | 5 |
| 正文 | 轴线/总结 | 1 | 2 |
| 正文 | 引用 | 2 | 4 |
| 正文 | 对话 | 1 | 2 |
| 正文 | 序号列表 | 1 | 2 |
| 正文 | 其他 | 1 | 2 |
| 引导 | 其他 | 0 | 1 |
| 背景 | 斜纹 | 0 | 1 |
| 分割 | 动态 | 0 | 6 |
| | **总计** | **12** | **30** |

v0.6.4 新增 6 款 GIF。

记录包含固定 ID、分类、搜索词、编辑参数、来源、提交和许可。新增素材也记录作者及具体适配内容。 [素材来源和许可证](../docs/MATERIAL_SOURCES.md)
## 素材包 JSON

在侧栏选择 **素材包管理 → 导出内置素材** 可取得完整样例。包包含 `format: "snkwz-material-pack"`、`version: 1` 和 `materials` 数组。

```json
{
  "format": "snkwz-material-pack",
  "version": 1,
  "materials": [
    {
      "id": "custom-note",
      "name": "青色提示框",
      "group": "正文",
      "category": "边框",
      "theme": "自定义",
      "keywords": ["通知"],
      "color": "#237b82",
      "html": "<section style=\"border-left:3px solid {{color}};background-color:{{soft}};padding:10px\"><p>{{text}}</p></section>",
      "defaultText": "填写需要提醒的内容",
      "source": { "name": "自制", "license": "MIT" }
    }
  ]
}
```

`{{color}}` 是自定义颜色，`{{soft}}` 优先采用素材默认浅色，选色后计算对应浅色，`{{softHue}}` 为带透明度的主题色，`{{text}}` 用于替换文字。背景记录使用 `style` 保存样式。包内 HTML 和内联 CSS 使用允许列表，外链图片、脚本和事件属性会被清理。组别缺失时，按分类或名称推断。重复判断以清理后的样式、分组和分类为准。每包和本地素材库均限 2 MB、1,000 款，保证本地导出文件可以重新导入。

用 **导出我的素材** 可迁移导入和自定义素材。收藏、栏目预设及个人模板仍由各自的原有入口管理。



