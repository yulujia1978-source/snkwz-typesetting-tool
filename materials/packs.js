(() => {
  "use strict";

  const storageKey = "snkwz.materials.v1";
  const packFormat = "snkwz-material-pack";
  const maxRecords = 1000;
  const maxFileBytes = 2_000_000;
  const encoder = new TextEncoder();
  const serialize = materials => JSON.stringify({ format: packFormat, version: 1, materials });
  const defaultColor = "#3859a5";
  const htmlTags = new Set("section div p span strong em b i u small br hr blockquote ol ul li dl dt dd table thead tbody tfoot tr th td h2 h3 h4".split(" "));
  const svgTags = new Set("svg g path circle ellipse line rect polygon polyline animate".split(" "));
  const svgAttributes = new Set("viewBox width height x y x1 x2 y1 y2 cx cy r rx ry d points fill stroke stroke-width stroke-linecap stroke-linejoin fill-rule clip-rule fill-opacity stroke-opacity opacity attributeName values dur repeatCount".split(" "));
  const svgAnimations = new Set(["opacity", "fill-opacity", "stroke-opacity", "x", "y", "cx", "cy", "r", "rx", "ry"]);
  const cssProperties = new Set((
    "color background-color background-image background-size background-repeat background-position " +
    "border border-top border-bottom border-left border-right border-radius border-collapse " +
    "width max-width min-width height max-height min-height box-sizing margin margin-top margin-right margin-bottom margin-left " +
    "padding padding-top padding-right padding-bottom padding-left " +
    "display font-size font-weight font-style font-family letter-spacing line-height list-style-type " +
    "text-align text-decoration overflow-wrap vertical-align writing-mode table-layout " +
    "box-shadow align-items justify-content flex flex-wrap gap"
  ).split(" "));

  function cleanStyle(input) {
    return input.split(";").flatMap(declaration => {
      const separator = declaration.indexOf(":");
      if (separator < 0) return [];
      const property = declaration.slice(0, separator).trim().toLowerCase();
      const value = declaration.slice(separator + 1).trim();
      if (!cssProperties.has(property) || !value || /[\\<>&@]|url\s*\(|var\s*\(|image\s*\(|image-set\s*\(|src\s*\(|expression\s*\(|attr\s*\(|\/\*/i.test(value)) return [];
      if (!/^[a-z0-9\s#(),.%+'"/{}_-]+$/i.test(value)) return [];
      if (property === "background-image" &&
          !/^(?:none|(?:repeating-)?(?:linear|radial|conic)-gradient\()/i.test(value)) return [];
      return [property + ":" + value];
    }).join(";");
  }

  function cleanMarkup(html) {
    const input = document.createElement("template");
    input.innerHTML = html;
    const output = document.createElement("template");
    function copy(node, parent) {
      if (node.nodeType === Node.TEXT_NODE) {
        parent.append(document.createTextNode(node.textContent));
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      const svg = node.namespaceURI === "http://www.w3.org/2000/svg";
      const name = node.localName;
      if (!(svg ? svgTags : htmlTags).has(name)) return;
      if (name === "animate" && !svgAnimations.has(node.getAttribute("attributeName"))) return;
      const el = svg ? document.createElementNS(node.namespaceURI, name) : document.createElement(name);
      for (const { name: attr, value } of node.attributes) {
        if (attr === "style") {
          const style = cleanStyle(value);
          if (style) el.setAttribute("style", style);
        } else if (svg && svgAttributes.has(attr) && /^[a-z0-9#\s.,+%{};-]+$/i.test(value)) {
          el.setAttribute(attr, value);
        } else if (attr === "aria-hidden" && value === "true") {
          el.setAttribute(attr, value);
        } else if (!svg && ["colspan", "rowspan"].includes(attr) && /^[1-9][0-9]?$/.test(value)) {
          el.setAttribute(attr, value);
        }
      }
      if (name === "svg") el.setAttribute("xmlns", node.namespaceURI);
      for (const child of node.childNodes) copy(child, el);
      parent.append(el);
    }
    for (const node of input.content.childNodes) copy(node, output.content);
    return output.innerHTML;
  }

  function escape(text) {
    return text.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function render(record, { shade, text }, customColor) {
    const palette = customColor ? shade : record.color;
    const value = /^#[\da-f]{6}$/i.test(palette || "") ? palette : defaultColor;
    const lightTint = "#" + value.slice(1).match(/../g).map(part =>
      Math.round(parseInt(part, 16) * .12 + 255 * .88).toString(16).padStart(2, "0")
    ).join("");
    const colors = {
      color: value,
      soft: !customColor && /^#[\da-f]{6}$/i.test(record.soft || "") ? record.soft : lightTint,
      softHue: value + "4d"
    };
    const applyColor = template => template.replace(/\{\{(color|soft|softHue)\}\}/g, (_, token) => colors[token]);
    if (record.group === "背景") return { name: record.name, group: record.group, style: applyColor(record.style) };
    const editable = record.parameters?.text !== false;
    const plain = editable && text.trim() ? text.trim() : record.defaultText || "";
    const html = applyColor(record.html).replaceAll("{{text}}", escape(plain).replace(/\r?\n/g, "<br>"));
    return { name: record.name, group: record.group, color: value, html };
  }

  const groupAliases = { body: "正文", guide: "引导", divider: "分割", background: "背景", "page-background": "背景", 分割线: "分割", 页面背景: "背景" };
  const categoryAliases = { "轴线/总结": "轴线/总结", border: "边框", timeline: "轴线/总结", quote: "引用", dialogue: "对话", vertical: "竖排", table: "表格", animation: "动态", list: "序号列表", others: "其他" };
  function inferGroup(record) {
    const rawGroup = typeof record.group === "string" ? record.group : "";
    const group = Object.hasOwn(groupAliases, rawGroup) ? groupAliases[rawGroup] : rawGroup;
    if (Object.hasOwn(WechatMaterialCatalog.categories, group)) return group;
    const category = normalizeCategory(record.category);
    if (record.style && !record.html) return "背景";
    for (const [candidate, choices] of Object.entries(WechatMaterialCatalog.categories)) {
      if (category !== "其他" && choices.includes(category)) return candidate;
    }
    const name = typeof record.name === "string" ? record.name : "";
    if (/分割|分隔/.test(name)) return "分割";
    if (/关注|二维码|引导/.test(name)) return "引导";
    return "正文";
  }

  function normalizeCategory(value) {
    if (typeof value !== "string") return "";
    return Object.hasOwn(categoryAliases, value) ? categoryAliases[value] : value;
  }

  function validate(record) {
    if (!record || typeof record !== "object" || Array.isArray(record) ||
        typeof record.name !== "string" || !record.name.trim() ||
        record.name.length > 100 || (record.html !== undefined && typeof record.html !== "string") ||
        (record.style !== undefined && typeof record.style !== "string") ||
        (record.html?.length || 0) > 32768 || (record.style?.length || 0) > 8192) return null;
    const group = inferGroup(record);
    const choices = WechatMaterialCatalog.categories[group];
    const category = normalizeCategory(record.category);
    const style = group === "背景" ? cleanStyle(record.style || "") : "";
    const html = group === "背景" ? "" : cleanMarkup(record.html || "");
    if (!html && !style) return null;
    const source = record.source && typeof record.source === "object" ? record.source : {};
    return {
      id: typeof record.id === "string" && /^[a-z0-9_-]{1,100}$/i.test(record.id) ? record.id : "",
      name: record.name.trim(), group, category: choices.includes(category) ? category : choices.includes("其他") ? "其他" : choices[0],
      theme: typeof record.theme === "string" ? record.theme.slice(0, 40) : "自定义",
      keywords: Array.isArray(record.keywords) ? record.keywords.filter(word => typeof word === "string").slice(0, 16).map(word => word.slice(0, 32)) : [],
      html, ...(style ? { style } : {}),
      color: typeof record.color === "string" && /^#[\da-f]{6}$/i.test(record.color) ? record.color : defaultColor,
      ...(/^#[\da-f]{6}$/i.test(record.soft || "") ? { soft: record.soft } : {}),
      parameters: { color: /\{\{(?:color|soft|softHue)\}\}/.test(style + html), text: group !== "背景" && html.includes("{{text}}") },
      defaultText: typeof record.defaultText === "string" ? record.defaultText.slice(0, 500) : "在这里输入正文内容。",
      source: {
        name: typeof source.name === "string" ? source.name.slice(0, 160) : "本地导入",
        license: typeof source.license === "string" ? source.license.slice(0, 100) : "由导入者确认",
        ...(typeof source.url === "string" && /^https:\/\//i.test(source.url) ? { url: source.url.slice(0, 300) } : {})
      }
    };
  }

  const signature = record => JSON.stringify([record.group, record.category, record.group === "背景" ? cleanStyle(record.style) : cleanMarkup(record.html)]);

  function editableFragment(html) {
    const template = document.createElement("template");
    template.innerHTML = cleanMarkup(html);
    const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement?.closest("svg,[aria-hidden='true']") || !node.textContent.trim()) continue;
      const defaultText = node.textContent.trim();
      node.textContent = "{{text}}";
      return { html: template.innerHTML, defaultText };
    }
    return { html: template.innerHTML };
  }

  function mount({ root, captureTemplate, message, onChange }) {
    const storage = globalThis.chrome?.storage;
    const builtIn = WechatMaterialCatalog.records;
    const builtInIds = new Set(builtIn.map(record => record.id));
    let records = [];
    let pending = false;
    let listening = false;
    let builtInSignatures;
    const ready = storage?.local.get(storageKey).then(value => {
      const local = value[storageKey];
      if (!listening && Array.isArray(local)) records = local.map(validate).filter(Boolean);
      onChange();
      return true;
    }).catch(() => {
      message("读取本地素材包失败。", true);
      return false;
    });
    storage?.onChanged?.addListener((changes, area) => {
      if (area !== "local" || !changes[storageKey]) return;
      listening = true;
      const stored = changes[storageKey].newValue;
      records = Array.isArray(stored) ? stored.map(validate).filter(Boolean) : [];
      onChange();
    });

    async function merge(incoming) {
      if (pending) return message("正在保存素材，请稍候。", true);
      if (!await ready) return message("本地素材存储不可用。", true);
      if (pending) return message("正在保存素材，请稍候。", true);
      pending = true;
      try {
        const commit = async () => {
          const snapshot = (await storage.local.get(storageKey))[storageKey];
          const existing = Array.isArray(snapshot) ? snapshot.map(validate).filter(Boolean) : [];
          builtInSignatures ??= builtIn.map(signature);
          const seen = new Set([...builtInSignatures, ...existing.map(signature)]);
          const ids = new Set([...builtInIds, ...existing.map(item => item.id)]);
          const next = [...existing];
          let bytes = encoder.encode(serialize(existing)).byteLength;
          let duplicates = 0;
          let invalid = 0;
          let overflow = 0;
          for (const entry of incoming) {
            // Bundled dividers never pass through the user HTML importer.
            if (entry?.id?.startsWith?.("gif-") && builtIn.some(item => item.id === entry.id && item.html === entry.html)) {
              duplicates++;
              continue;
            }
            const record = validate(entry);
            if (!record) { invalid++; continue; }
            const key = signature(record);
            if (seen.has(key)) { duplicates++; continue; }
            if (next.length >= maxRecords) { overflow++; continue; }
            if (!record.id || ids.has(record.id)) record.id = "local-" + crypto.randomUUID();
            const recordBytes = encoder.encode(JSON.stringify(record)).byteLength + Number(next.length > 0);
            if (bytes + recordBytes > maxFileBytes) { overflow++; continue; }
            bytes += recordBytes;
            seen.add(key);
            ids.add(record.id);
            next.push(record);
          }
          const added = next.length - existing.length;
          if (added) {
            await storage.local.set({ [storageKey]: next });
            records = next;
            onChange();
          }
          const extra = overflow ? `，超出本地容量 ${overflow} 款` : "";
          message(`已保存 ${added} 款，跳过重复 ${duplicates} 款、无效 ${invalid} 款${extra}。`, !added && !duplicates);
        };
        if (navigator.locks) await navigator.locks.request(storageKey, commit);
        else await commit();
      } catch {
        message("保存素材包失败。请检查 Chrome 存储空间后重试。", true);
      } finally {
        pending = false;
      }
    }

    root.innerHTML = `<summary>素材包管理</summary>
      <div class="oclaw-material-pack-actions">
        <label>导入 JSON 素材包 <input type="file" accept=".json,application/json"></label>
        <button type="button" data-export="builtin">导出内置素材</button>
        <button type="button" data-export="local">导出我的素材</button>
        <form><label>自定义名称 <input name="name" required maxlength="100"></label>
        <label>分类 <select name="category"></select></label>
        <button type="submit">保存当前正文为素材</button></form>
      </div>`;
    const file = root.querySelector('input[type="file"]');
    file.addEventListener("change", async () => {
      const picked = file.files[0];
      file.value = "";
      if (!picked) return;
      if (picked.size > maxFileBytes) return message("素材包超过 2 MB，请拆分后导入。", true);
      let pack;
      try {
        pack = JSON.parse(await picked.text());
      } catch {
        return message("素材包 JSON 无法读取。", true);
      }
      if (pack?.format !== packFormat || pack.version !== 1 || !Array.isArray(pack.materials) || pack.materials.length > maxRecords) {
        return message("素材包需要 SNKWZ v1 格式，每包最多 1,000 款。", true);
      }
      await merge(pack.materials);
    });

    for (const button of root.querySelectorAll("[data-export]")) {
      button.addEventListener("click", async () => {
        const isLocal = button.dataset.export === "local";
        if (isLocal) await ready;
        const url = URL.createObjectURL(new Blob([serialize(isLocal ? records : builtIn)], { type: "application/json" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "snkwz-materials-" + button.dataset.export + ".json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      });
    }

    const form = root.querySelector("form");
    for (const [group, choices] of Object.entries(WechatMaterialCatalog.categories)) {
      if (group === "背景") continue;
      const section = document.createElement("optgroup");
      section.label = group;
      for (const category of choices) section.append(new Option(category, group + "|" + category));
      form.elements.category.append(section);
    }
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const html = captureTemplate();
      if (!html) return;
      const [group, category] = form.elements.category.value.split("|");
      await merge([{
        name: form.elements.name.value, group, category, ...editableFragment(html), theme: "自定义",
        source: { name: "当前正文", license: "由保存者确认" }
      }]);
    });
    return { records: () => records };
  }

  globalThis.WechatMaterials = { mount, render };
})();
