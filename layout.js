(() => {
  "use strict";

  const categories = globalThis.WechatMaterialCatalog.categories;
  const previewCopy = {
    底色: "请提前确认活动时间及相关注意事项。",
    引用: "每一次旅行，都是一次新的发现。",
    对话: "报名后在哪里查看确认信息？"
  };
  const pageIcons = {
    正文: "▤", 引导: "◉", 分割: "☰", 背景: "▧", 我的收藏: "☆", 栏目预设: "▦", 个人模板: "▣", 图片调整: "◫"
  };
  function escape(text) {
    return text.replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function httpsUrl(text) {
    try {
      const url = new URL(text.trim());
      return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
    } catch { return ""; }
  }

  function gifDividerHtml(url, label) {
    const image = url
      ? `<img src="${escape(url)}" alt="${escape(label)}" style="display:inline-block;max-width:100%;height:auto;vertical-align:middle;">`
      : "填写 GIF 图片地址后预览";
    return `<section style="margin:12px 0;text-align:center;">${image}</section>`;
  }

  function mount({ toolName, panel, textarea, insert, changeBackground, applyPreset, adjustMaterial, adjustImage, favoriteImage, captureTemplate, message }) {
    const layout = document.createElement("section");
    layout.className = "oclaw-layout";
    layout.innerHTML = `
      <nav class="oclaw-layout-rail" aria-label="排版工具导航"></nav>
      <div class="oclaw-layout-main">
      <h2 class="oclaw-layout-hero"></h2>
      <nav class="oclaw-layout-tabs" aria-label="素材分类"></nav>
      <div class="oclaw-layout-filters"></div>
      <div class="oclaw-layout-fields">
        <input type="search" aria-label="搜索样式" placeholder="搜索样式">
        <label>配色 <input type="color" value="#3859a5"></label>
      </div>
      <textarea class="oclaw-layout-copy" aria-label="素材文字" placeholder="输入素材文字（可选）"></textarea>
      <input class="oclaw-layout-url" type="url" aria-label="素材链接">
      <div class="oclaw-material-tools" hidden>
        <label>设计风格 <select aria-label="设计风格"><option value="">全部风格</option></select></label>
        <details class="oclaw-material-pack"></details>
      </div>
      <div class="oclaw-layout-background" hidden>
        <label>背景颜色 <input type="color" value="#faf7f0"></label>
        <input type="url" aria-label="背景图片地址" placeholder="HTTPS 背景图片地址（可选）">
        <button type="button">应用自定义背景</button>
        <button type="button">清除背景</button>
        <button type="button" data-save-background hidden>收藏自定义背景</button>
      </div>
      <div class="oclaw-layout-gallery"></div>
      <div class="oclaw-material-pagination" hidden>
        <button type="button" data-page-step="-1">上一页</button>
        <span aria-live="polite"></span>
        <button type="button" data-page-step="1">下一页</button>
      </div>
      <div class="oclaw-library"></div>
      <div class="oclaw-image-page" hidden></div>
      <p class="oclaw-layout-hint"></p>
      </div>`;
    const title = panel.querySelector(".oclaw-title");
    panel.setAttribute("aria-label", toolName);
    const header = panel.previousElementSibling;
    const toolbar = document.createElement("div");
    toolbar.className = "oclaw-header-actions";
    const sourceActions = panel.querySelector(".oclaw-actions");
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "oclaw-layout-toggle";
    toolbar.append(toggle);
    const dock = panel.closest(".oclaw-dock");
    if (dock && header) {
      const size = document.createElement("button");
      size.type = "button";
      size.className = "oclaw-size-toggle";
      size.setAttribute("aria-label", "展开面板");
      size.setAttribute("aria-pressed", "false");
      size.title = "展开面板";
      size.textContent = "⤢";
      size.addEventListener("click", () => {
        const wide = dock.classList.toggle("oclaw-dock-wide");
        const label = wide ? "缩小面板" : "展开面板";
        size.setAttribute("aria-label", label);
        size.setAttribute("aria-pressed", String(wide));
        size.title = label;
        size.textContent = wide ? "⤡" : "⤢";
      });
      toolbar.append(size);
      header.append(toolbar);
      title.hidden = true;
    } else title.replaceChildren(toolName, toolbar);
    textarea.before(layout);

    const tabs = layout.querySelector(".oclaw-layout-tabs");
    const rail = layout.querySelector(".oclaw-layout-rail");
    const hero = layout.querySelector(".oclaw-layout-hero");
    const banner = globalThis.chrome?.runtime?.getURL?.("assets/ui/banner.png");
    if (banner) hero.style.setProperty("--oclaw-banner", `url("${banner}")`);
    const filters = layout.querySelector(".oclaw-layout-filters");
    const fields = layout.querySelector(".oclaw-layout-fields");
    const search = fields.querySelector("input[type=search]");
    const color = fields.querySelector("input[type=color]");
    const colorLabel = color.closest("label");
    const copy = layout.querySelector("textarea");
    const url = layout.querySelector(".oclaw-layout-url");
    const gallery = layout.querySelector(".oclaw-layout-gallery");
    const background = layout.querySelector(".oclaw-layout-background");
    const backgroundColor = background.querySelector("input[type=color]");
    const backgroundUrl = background.querySelector("input[type=url]");
    const hint = layout.querySelector(".oclaw-layout-hint");
    const imagePage = layout.querySelector(".oclaw-image-page");
    let tab = "正文";
    let filter = "全部";
    let galleryStarted = false;
    let galleryTimer = 0;
    let galleryKey;
    let linkTool;
    const catalog = globalThis.WechatMaterialCatalog;
    const materials = globalThis.WechatMaterials;
    const materialTools = layout.querySelector(".oclaw-material-tools");
    const styleFilter = materialTools.querySelector("select");
    const pagination = layout.querySelector(".oclaw-material-pagination");
    const pageLabel = pagination.querySelector("span");
    const pageButtons = [...pagination.querySelectorAll("button")];
    const batchSize = 24;
    const builtInIds = new Set(catalog?.records.map(record => record.id));
    let materialPage = 0;
    let chosenColor = false;
    const packGallery = document.createElement("div");
    packGallery.className = "oclaw-material-cards";
    const packs = materials?.mount({
      root: materialTools.querySelector("details"), captureTemplate, message,
      onChange() {
        if (galleryStarted && !gallery.hidden) renderGallery();
      }
    });
    for (const theme of [...(catalog?.themes || []), "自定义"]) styleFilter.add(new Option(theme, theme));
    styleFilter.addEventListener("change", () => {
      materialPage = 0;
      renderGallery();
    });
    for (const entry of pageButtons) {
      entry.addEventListener("click", () => {
        materialPage += Number(entry.dataset.pageStep);
        renderGallery();
        gallery.scrollTop = 0;
      });
    }

    function button(label, handler, selected) {
      const element = document.createElement("button");
      element.type = "button";
      if (selected !== undefined) element.setAttribute("aria-pressed", String(selected));
      element.textContent = label;
      element.addEventListener("click", handler);
      return element;
    }

    function preview(asset) {
      const element = document.createElement("span");
      element.className = "oclaw-layout-preview";
      element.inert = true;
      if (asset.style) {
        element.classList.add("oclaw-library-swatch");
        element.style.cssText = asset.style;
      } else {
        element.innerHTML = asset.html;
      }
      return element;
    }

    const library = globalThis.WechatPersonalLibrary?.mount({
      root: layout.querySelector(".oclaw-library"), insert, changeBackground, applyPreset, captureTemplate, message, button, preview
    });
    const adjustment = globalThis.WechatPersonalAdjustment?.mount({ panel, imagePage, adjustMaterial, adjustImage, favoriteImage, message });
    const libraryTabs = library ? ["我的收藏", "栏目预设", "个人模板"] : [];
    const pages = [...Object.keys(categories), ...libraryTabs, ...(adjustment ? ["图片调整"] : [])];

    function selectPage(name) {
      tab = name;
      filter = "全部";
      materialPage = 0;
      search.value = "";
      url.value = "";
      render();
    }

    for (const name of pages) {
      const tabButton = button(name, () => selectPage(name), false);
      tabButton.dataset.page = name;
      tabs.append(tabButton);
      const railButton = button(name, () => selectPage(name), false);
      const icon = document.createElement("span");
      icon.textContent = pageIcons[name];
      icon.setAttribute("aria-hidden", "true");
      railButton.prepend(icon);
      railButton.dataset.page = name;
      rail.append(railButton);
    }

    function wrapCard(card, name, getAsset) {
      const item = document.createElement("div");
      item.className = "oclaw-asset-card";
      card.classList.add("oclaw-card-main");
      const caption = document.createElement("span");
      caption.className = "oclaw-card-caption";
      caption.textContent = name;
      card.lastChild.replaceWith(caption);
      item.append(card);
      if (!library) return item;
      const save = button("☆", async () => {
        const asset = getAsset();
        if (!asset) return;
        save.disabled = true;
        const saved = await library.favorite(asset);
        save.disabled = false;
        save.textContent = saved ? "已收藏" : "收藏失败";
        save.classList.toggle("oclaw-saved", Boolean(saved));
      });
      item.addEventListener("focusout", () => {
        save.textContent = "☆";
        save.classList.remove("oclaw-saved");
      });
      save.setAttribute("aria-label", "收藏" + name);
      save.title = "收藏";
      save.className = "oclaw-card-star";
      item.append(save);
      return item;
    }

    function customBackground() {
      const address = httpsUrl(backgroundUrl.value);
      if (backgroundUrl.value.trim() && !address) {
        message("请输入有效的 HTTPS 图片地址。", true);
        return null;
      }
      const image = address ? `url("${address.replace(/["\\\n\r\f]/g, (char) => "%" + char.charCodeAt(0).toString(16).padStart(2, "0"))}")` : "none";
      return `background-color:${backgroundColor.value};background-image:${image};background-size:cover;background-position:center;`;
    }
    const [applyCustom, clear, saveCustom] = background.querySelectorAll("button");
    applyCustom.addEventListener("click", () => {
      const style = customBackground();
      if (style) changeBackground(style);
    });
    clear.addEventListener("click", () => changeBackground(""));
    if (library) {
      saveCustom.hidden = false;
      saveCustom.addEventListener("click", () => {
        const style = customBackground();
        if (style) library.favorite({ name: "自定义背景 " + backgroundColor.value, group: "背景", style });
      });
    }

    function buildLinkTool() {
      const gif = tab === "分割" && filter === "自定义 GIF";
      const guide = tab === "引导" && ["二维码", "阅读原文", "往期推荐"].includes(filter);
      if (!gif && !guide) return null;
      const name = gif ? "GIF 图片分割线" : filter === "二维码" ? "插入二维码图片" : "插入文章链接";
      const getAsset = () => {
        const { link, shade, text } = gallerySettings();
        if (!link) {
          message(gif ? "自定义 GIF 需要图片直链。" : "请先填写有效的 HTTPS 地址。", true);
          url.focus();
          return null;
        }
        const label = text.trim() || (gif ? "动态分割线" : filter);
        const address = escape(link);
        const html = gif ? gifDividerHtml(link, label) : filter === "二维码"
          ? `<p style="text-align:center;"><img src="${address}" alt="${escape(label)}" style="width:145px;max-width:100%;"></p>`
          : `<p><a href="${address}" style="color:${shade};">${escape(label)}</a></p>`;
        return { name, group: tab, html, color: shade };
      };
      const card = button(name, () => {
        const asset = getAsset();
        if (asset) insert(asset.html, asset);
      });
      return wrapCard(card, name, getAsset);
    }

    function gallerySettings() {
      const value = url.value.trim();
      const address = tab === "分割" && value.startsWith("//") ? "https:" + value : value;
      return { shade: color.value, text: copy.value, link: url.hidden ? "" : httpsUrl(address) };
    }

    const noResults = document.createElement("p");
    noResults.textContent = "没有匹配的样式。";

    function renderPackCards(keyword, settings) {
      const matches = [...(catalog?.records || []), ...(packs?.records() || [])].filter(record =>
        record.group === tab && (filter === "全部" || filter === record.category) &&
        (!styleFilter.value || (styleFilter.value === "自定义" ? !builtInIds.has(record.id) : record.theme === styleFilter.value)) &&
        [record.name, record.category, record.theme, ...record.keywords].join(" ").toLowerCase().includes(keyword)
      );
      const maximum = Math.max(0, Math.ceil(matches.length / batchSize) - 1);
      materialPage = Math.min(Math.max(0, materialPage), maximum);
      const start = materialPage * batchSize;
      const cards = matches.slice(start, start + batchSize).map(record => {
        const getAsset = () => materials.render(record, gallerySettings(), chosenColor && record.parameters.color);
        const text = settings.text.trim() || (builtInIds.has(record.id)
          ? record.previewText || previewCopy[record.category] || "在这里输入你的正文内容。"
          : "");
        const asset = materials.render(record, { ...settings, text }, chosenColor && record.parameters.color);
        const card = button(record.name, () => {
          const selected = getAsset();
          if (selected.style) changeBackground(selected.style);
          else insert(selected.html, selected);
        });
        card.setAttribute("aria-label", record.name);
        const sample = preview(asset);
        card.prepend(sample);
        const wrapped = wrapCard(card, record.name, getAsset);
        wrapped.dataset.materialId = record.id;
        return wrapped;
      });
      packGallery.replaceChildren(...cards);
      packGallery.hidden = !cards.length;
      pagination.hidden = !matches.length;
      pageLabel.textContent = matches.length ? `${start + 1}–${start + cards.length} / ${matches.length} 款` : "";
      pageButtons[0].disabled = materialPage === 0;
      pageButtons[1].disabled = materialPage === maximum;
      return cards.length;
    }

    function renderGallery() {
      clearTimeout(galleryTimer);
      galleryTimer = 0;
      const key = tab + "/" + filter;
      if (galleryKey !== key) {
        galleryKey = key;
        linkTool = buildLinkTool();
        gallery.replaceChildren(packGallery, ...(linkTool ? [linkTool] : []), noResults);
      }
      const keyword = search.value.trim().toLowerCase();
      if (linkTool) linkTool.hidden = Boolean(keyword && !linkTool.textContent.toLowerCase().includes(keyword));
      const count = renderPackCards(keyword, gallerySettings());
      noResults.hidden = count > 0 || Boolean(linkTool && !linkTool.hidden);
    }

    function render() {
      const isBackground = tab === "背景";
      const isLibrary = libraryTabs.includes(tab);
      const isImage = tab === "图片调整";
      const isMaterial = !isBackground && !isLibrary && !isImage;
      const filtersForTab = categories[tab] || [];
      const choices = tab === "分割" ? [...filtersForTab.slice(0, -1), "自定义 GIF", ...filtersForTab.slice(-1)] : filtersForTab;
      hero.textContent = "公众号图文排版 · " + tab;
      for (const entry of [...tabs.children, ...rail.children]) entry.setAttribute("aria-pressed", String(entry.dataset.page === tab));
      filters.replaceChildren(...(!choices.length ? [] : ["全部", ...choices].map((name) => button(name, () => {
        filter = name;
        materialPage = 0;
        render();
        filters.querySelector('[aria-pressed="true"]').focus();
      }, filter === name))));
      filters.hidden = !choices.length;
      gallery.hidden = hint.hidden = isLibrary || isImage;
      materialTools.hidden = !packs || isLibrary || isImage;
      if (gallery.hidden) pagination.hidden = true;
      fields.hidden = isImage;
      copy.hidden = !isMaterial;
      colorLabel.hidden = !(isMaterial || (isBackground && packs));
      search.placeholder = isLibrary ? "搜索" + tab : isBackground ? "搜索背景" : "搜索样式";
      search.setAttribute("aria-label", search.placeholder);
      background.hidden = !isBackground;
      imagePage.hidden = !isImage;
      const gifFilter = tab === "分割" && filter === "自定义 GIF";
      const guideFilter = tab === "引导" && ["二维码", "阅读原文", "往期推荐"].includes(filter);
      url.hidden = !gifFilter && !guideFilter;
      url.placeholder = gifFilter ? "自定义 GIF 的 HTTPS 图片地址"
        : filter === "二维码" ? "HTTPS 二维码图片地址" : "HTTPS 文章链接或二维码图片地址";
      url.setAttribute("aria-label", gifFilter ? "GIF 图片地址" : "素材链接");
      hint.textContent = isBackground
        ? "背景应用于整篇正文。可以换用另一款，或清除本工具添加的背景。"
        : gifFilter ? "输入自定义 GIF 的图片直链。如果 GIF 已在正文里，点图片后选择「收藏为分割线」。"
        : "先在正文点选插入位置，再点击素材预览。素材内的文字可在正文继续编辑。";
      library?.show(tab);
      library?.filter(search.value);
      if (galleryStarted && !gallery.hidden) renderGallery();
    }

    for (const field of [search, color, copy, url]) {
      field.addEventListener("input", () => {
        if (field === color) chosenColor = true;
        if (field === search) materialPage = 0;
        clearTimeout(galleryTimer);
        if (field === search && libraryTabs.includes(tab)) {
          library.filter(search.value);
          return;
        }
        galleryTimer = setTimeout(() => {
          galleryTimer = 0;
          if (!gallery.hidden) renderGallery();
        }, 80);
      });
    }

    function showSource(show) {
      toggle.textContent = show ? "排版素材" : "HTML 源码";
      layout.hidden = show;
      textarea.style.display = show ? "" : "none";
      panel.classList.toggle("oclaw-source-view", show);
      for (const control of sourceActions.querySelectorAll("button")) {
        const alwaysVisible = control.textContent.includes("恢复") || control.textContent === "收起";
        control.hidden = !show && !alwaysVisible;
      }
    }

    toggle.addEventListener("click", () => showSource(textarea.style.display === "none"));
    showSource(false);
    render();
    return {
      ...adjustment,
      showImage(settings) {
        adjustment?.showImage(settings);
        if (settings && adjustment && tab !== "图片调整" && !layout.hidden) selectPage("图片调整");
      },
      favorite: library?.favorite,
      favoriteDivider(url, name) {
        return library?.favorite({ name, group: "分割", html: gifDividerHtml(url, name) });
      },
      open() {
        if (galleryStarted) return;
        galleryStarted = true;
        if (!gallery.hidden) renderGallery();
      }
    };
  }

  globalThis.WechatPersonalLayout = { mount };
})();
