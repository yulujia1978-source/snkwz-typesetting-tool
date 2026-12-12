(() => {
  "use strict";

  function colorInputValue(color, fallback) {
    if (/^#[0-9a-f]{6}$/i.test(color)) return color;
    const rgb = color?.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    return rgb ? "#" + rgb.slice(1, 4).map(channel => Number(channel).toString(16).padStart(2, "0")).join("") : fallback;
  }

  async function exportImage(node, name, message) {
    if (node.querySelector("img,svg,video,audio,iframe") || [node, ...node.querySelectorAll("[style]")].some(el => /url\(/i.test(el.getAttribute("style") || ""))) {
      return message("含图片、音视频或 SVG 的素材暂不支持转为 PNG。", true);
    }
    const bounds = node.getBoundingClientRect();
    const width = Math.ceil(bounds.width);
    const height = Math.ceil(bounds.height);
    if (!width || !height || width * height > 4_000_000) return message("素材尺寸超出 PNG 导出范围。", true);
    const view = node.ownerDocument.defaultView;
    const font = view.getComputedStyle(node);
    const wrapper = document.createElement("div");
    wrapper.style.cssText = "width:100%;height:100%;background:#fff;overflow:hidden;";
    wrapper.style.fontFamily = font.fontFamily;
    wrapper.style.fontSize = font.fontSize;
    wrapper.style.color = font.color;
    const clone = node.cloneNode(true);
    clone.style.margin = "0";
    clone.style.boxSizing = "border-box";
    wrapper.append(clone);
    const html = new XMLSerializer().serializeToString(wrapper);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject width="100%" height="100%">${html}</foreignObject></svg>`;
    const canvas = document.createElement("canvas");
    canvas.width = width * 2;
    canvas.height = height * 2;
    const image = new Image();

    try {
      image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      await image.decode();
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      const link = document.createElement("a");
      link.download = name.replace(/[<>:"/\\|?*]/g, "_") + ".png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      message("已下载 PNG，可通过公众号的图片入口上传。");
    } catch {
      message("浏览器未能生成 PNG。", true);
    }
  }

  function mount({ panel, imagePage, adjustMaterial, adjustImage, favoriteImage, message }) {
    const controls = document.createElement("section");
    controls.className = "oclaw-adjustment";
    controls.hidden = true;
    controls.setAttribute("aria-label", "样式调整");
    controls.innerHTML = `
      <strong>样式调整</strong> <span class="oclaw-adjustment-name"></span>
      <div class="oclaw-adjustment-row">
        <label>配色 <input type="color" data-color="color"></label>
        <label>底色 <input type="color" data-color="background"></label>
        <button type="button" data-action="background">透明底</button>
      </div>
      <div class="oclaw-adjustment-row">
        <button type="button" data-action="duplicate">复制一份</button>
        <button type="button" data-action="favorite">收藏当前样式</button>
        <button type="button" data-action="clear">清除样式</button>
        <button type="button" data-action="delete">删除素材</button>
        <button type="button" data-action="image">下载 PNG</button>
      </div>
      <div class="oclaw-adjustment-row">
        <button type="button" data-action="margin" data-value="4">增加边距</button>
        <button type="button" data-action="margin" data-value="-4">减少边距</button>
        <button type="button" data-action="margin" data-value="0">清空边距</button>
      </div>
      <div class="oclaw-adjustment-row">
        <button type="button" data-action="before">前加空行</button>
        <button type="button" data-action="after">后加空行</button>
        <button type="button" data-action="up">上移</button>
        <button type="button" data-action="down">下移</button>
      </div>`;
    panel.querySelector(".oclaw-title").after(controls);
    const imageControls = document.createElement("section");
    imageControls.className = "oclaw-adjustment oclaw-image-panel";
    imageControls.setAttribute("aria-label", "图片调整");
    imageControls.innerHTML = `
      <div class="oclaw-image-stage">
        <strong>图片预览</strong>
        <div class="oclaw-image-preview"><span>请选择正文中的图片</span><img alt="" hidden></div>
      </div>
      <div class="oclaw-image-editor">
        <strong>图片调整</strong>
        <form class="oclaw-image-controls">
          <div class="oclaw-image-field"><label>圆角 <input type="number" name="radius" min="0" max="200" value="0" required disabled> px</label><input type="range" min="0" max="200" value="0" aria-label="圆角滑块" disabled></div>
          <div class="oclaw-image-field"><label>阴影 <input type="number" name="shadow" min="0" max="100" value="0" required disabled></label><input type="range" min="0" max="100" value="0" aria-label="阴影滑块" disabled></div>
          <div class="oclaw-adjustment-row">
            <button type="button" data-favorite-image disabled>收藏为分割线</button>
            <button type="submit" class="oclaw-ui-primary" disabled>应用到图片</button>
          </div>
        </form>
        <p class="oclaw-image-status" aria-live="polite"></p>
      </div>`;
    imagePage.append(imageControls);
    const imageForm = imageControls.querySelector("form");
    const { radius, shadow } = imageForm.elements;
    const sliders = [...imageForm.querySelectorAll('input[type="range"]')];
    const previewPhoto = imageControls.querySelector("img");
    const previewHint = imageControls.querySelector(".oclaw-image-preview span");
    const saveImage = imageForm.querySelector("[data-favorite-image]");
    saveImage.addEventListener("click", favoriteImage);
    const imageStatus = imageControls.querySelector(".oclaw-image-status");
    function showImageStatus(text, error = false) {
      imageStatus.textContent = text;
      imageStatus.classList.toggle("error", error);
    }
    const imageSettings = () => ({ radius: radius.valueAsNumber, shadow: shadow.valueAsNumber });
    function updateImagePreview() {
      const settings = imageSettings();
      previewPhoto.style.borderRadius = `${settings.radius || 0}px`;
      previewPhoto.style.boxShadow = settings.shadow ? `0 4px ${Math.ceil(settings.shadow / 4)}px rgba(0,0,0,${settings.shadow / 200})` : "";
    }
    [radius, shadow].forEach((input, index) => {
      const slider = sliders[index];
      slider.addEventListener("input", () => { input.value = slider.value; updateImagePreview(); });
      input.addEventListener("input", () => { slider.value = input.value; updateImagePreview(); });
    });
    imageForm.addEventListener("submit", (event) => {
      event.preventDefault();
      adjustImage(imageSettings());
    });
    const name = controls.querySelector(".oclaw-adjustment-name");
    const colorInputs = [...controls.querySelectorAll("input")];
    for (const input of colorInputs) {
      input.addEventListener("change", () => adjustMaterial(input.dataset.color, input.value));
    }
    controls.addEventListener("click", (event) => {
      const action = event.target.closest("[data-action]");
      if (action) adjustMaterial(action.dataset.action, action.dataset.value === undefined ? null : Number(action.dataset.value));
    });

    return {
      showImage(settings) {
        for (const control of imageForm.elements) control.disabled = !settings;
        showImageStatus("");
        previewPhoto.hidden = !settings?.previewUrl;
        previewHint.hidden = !previewPhoto.hidden;
        if (settings?.previewUrl) previewPhoto.src = settings.previewUrl;
        else previewPhoto.removeAttribute("src");
        if (settings) {
          radius.value = Math.min(200, Math.round(settings.radius));
          shadow.value = settings.shadow;
          sliders[0].value = radius.value;
          sliders[1].value = shadow.value;
          updateImagePreview();
        }
      },
      imageStatus: showImageStatus,
      show(material) {
        controls.hidden = !material;
        if (!material) return;
        name.textContent = material.name;
        colorInputs[0].value = colorInputValue(material.color, "#3859a5");
        colorInputs[1].value = colorInputValue(material.background, "#ffffff");
      },
      image: (node, name) => exportImage(node, name, message)
    };
  }

  globalThis.WechatPersonalAdjustment = { mount };
})();
