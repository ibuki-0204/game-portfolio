const settings = {
  "name": "ibuki-0204",
  "school": "ゲーム制作ポートフォリオ",
  "projectName": "3D Action Game",
  "personalPeriod": "８ヵ月",
  "personalRole": "",
  "personalRoleDetail": "",
  "externalLibraries": "Dear ImGui、Effekseer（バージョン・利用条件・学校提供基盤の詳細は要確認）",
  "externalAssets": "モデル・モーション・背景・音源等の入手元と提出・公開条件を確認中。",
  "aiUsage": "エフェクト・UIアセット（最終提出予定）",
  "personalVideoLabel": "準備中"
};
function valueOf(key) {
  const value = settings[key];
  return typeof value === "string" ? value.trim() : "";
}

document.querySelectorAll("[data-field]").forEach(element => {
  const value = valueOf(element.dataset.field);
  if (value) element.textContent = value;
});

const teamReady = ["teamName", "teamSummary", "teamRole", "teamSize", "teamPeriod", "teamEnvironment", "teamImplementation"].every(key => valueOf(key));
document.querySelectorAll("[data-team-ready]").forEach(element => { element.hidden = !teamReady; });

document.querySelectorAll("[data-link]").forEach(element => {
  const urlText = valueOf(element.dataset.link);
  const label = element.querySelector("[data-link-label]");
  try {
    const url = new URL(urlText);
    if (url.protocol !== "https:" || url.hostname !== "github.com") throw new Error("Invalid GitHub URL");
    element.href = url.href;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    element.removeAttribute("aria-disabled");
    if (label) label.textContent = element.dataset.readyLabel;
  } catch {
    element.removeAttribute("href");
    element.setAttribute("aria-disabled", "true");
    if (label) label.textContent = element.dataset.emptyLabel;
  }
});

document.querySelectorAll("[data-media]").forEach(stage => {
  const video = stage.querySelector("video[data-video]");
  const fallback = stage.querySelector(".media-fallback");
  const caption = stage.parentElement.querySelector("figcaption [data-field]");
  if (!video || !fallback) return;
  const path = valueOf(video.dataset.video);
  const showFallback = () => {
    video.hidden = true;
    fallback.hidden = false;
    if (caption) caption.textContent = path ? "動画未配置・再生不可" : "準備中";
  };
  const showVideo = () => {
    fallback.hidden = true;
    video.hidden = false;
  };
  video.addEventListener("error", showFallback);
  video.addEventListener("loadedmetadata", showVideo);
  if (!path) {
    video.removeAttribute("src");
    showFallback();
    return;
  }
  if (video.getAttribute("src") !== path) {
    video.src = path;
    video.load();
  } else if (video.error) {
    showFallback();
  } else if (video.readyState >= 1) {
    showVideo();
  }
});

document.querySelectorAll("[data-evidence]").forEach(figure => {
  const finalPath = valueOf(figure.dataset.evidence);
  const trialPath = valueOf(figure.dataset.evidenceFallback);
  let activePath = finalPath || trialPath;
  let trial = !finalPath && !!trialPath;
  if (!activePath) return;
  const img = figure.querySelector("img");
  const imageBox = figure.querySelector(".evidence-image");
  const placeholder = figure.querySelector(".evidence-placeholder");
  const caption = figure.querySelector("figcaption");
  if (!img || !imageBox || !placeholder) return;
  img.loading = "eager";
  img.addEventListener("load", () => {
    imageBox.hidden = false; placeholder.hidden = true;
    if (caption) {
      const finalCaption = caption.querySelector("[data-caption-final]");
      const trialCaption = caption.querySelector("[data-caption-trial]");
      const link = caption.querySelector("[data-evidence-link]");
      if (finalCaption) finalCaption.hidden = trial;
      if (trialCaption) trialCaption.hidden = !trial;
      if (link) link.href = activePath;
      caption.hidden = false;
    }
  });
  img.addEventListener("error", () => {
    if (!trial && trialPath && activePath !== trialPath) {
      trial = true; activePath = trialPath; img.src = activePath;
      return;
    }
    imageBox.hidden = true; placeholder.hidden = false;
    if (caption) caption.hidden = true;
  });
  img.src = activePath;
});
