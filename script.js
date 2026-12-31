const settings = {
  "name": "田村 維吹",
  "school": "ゲーム制作ポートフォリオ",
  "projectName": "3D Action Game",
  "personalPeriod": "8ヵ月",
  "personalRole": "カメラ・攻撃入力・動きの調整",
  "personalRoleDetail": "プレイヤーと敵の位置に応じたカメラの追従、攻撃の入力受付、モーションの再生速度を調整しています。",
  "externalLibraries": "Dear ImGui（攻撃調整用エディター）、Effekseer（斬撃・命中時のエフェクト）",
  "externalAssets": "外部の3Dモデルに攻撃モーションを適用し、キャラクターの姿勢と剣の軌道を確認しています。",
  "aiUsage": "エフェクト・UIアセットの制作にAIを使用",
  "personalVideo": "videos/action-demo.mp4",
  "videoVersion": "43dd2f25ae1d",
  "videoBytes": 46089111,
  "publishedMedia": true
};
function valueOf(key) {
  const value = settings[key];
  return typeof value === "string" ? value.trim() : "";
}
document.querySelectorAll("[data-field]").forEach(element => {
  const value = valueOf(element.dataset.field);
  if (value) element.textContent = value;
});

document.querySelectorAll("[data-still] img").forEach(image => {
  const hide = () => { image.closest("figure").hidden = true; };
  if (image.complete && !image.naturalWidth) hide();
  else image.addEventListener("error", hide, {once:true});
});

const feature = document.querySelector("[data-feature]");
const poster = feature?.querySelector("img");
if (feature) {
  const hideFeature = () => { feature.hidden = true; };
  if (!poster || (poster.complete && !poster.naturalWidth)) hideFeature();
  else poster.addEventListener("error", hideFeature, {once:true});
}

if (settings.publishedMedia) {
  const path = valueOf("personalVideo");
  if (feature && path) {
    const video = document.createElement("video");
    video.controls = true;
    if (poster && !feature.hidden) video.poster = poster.src;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label","3D Action Game のプレイ映像");
    const figure = document.createElement("figure");
    figure.className = "media-block";
    const stage = document.createElement("div");
    stage.className = "media-stage";
    const caption = document.createElement("figcaption");
    caption.textContent = "3D Action Game　開発中のプレイ映像";
    stage.append(video);
    figure.append(stage,caption);
    video.addEventListener("loadedmetadata", () => {
      if (video.videoWidth && video.duration > 0) feature.replaceWith(figure);
    }, {once:true});
    const restore = () => {
      if (!figure.isConnected) return;
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "video-retry";
      retry.textContent = "ページを再読み込み";
      retry.addEventListener("click", () => location.reload());
      const message = document.createElement("div");
      message.setAttribute("role","alert");
      message.append("動画を再生できませんでした。", retry);
      const fallback = feature.hidden ? figure : feature;
      if (feature.hidden) stage.remove();
      else figure.replaceWith(feature);
      fallback.append(message);
      if (video.src.startsWith("blob:")) URL.revokeObjectURL(video.src);
    };
    video.addEventListener("error", restore, {once:true});
    if (settings.videoVersion === "43dd2f25ae1d") {
      const info = document.createElement("span");
      const song = document.createElement("a");
      song.href = "https://www.scottbuckley.com.au/library/the-summoning/";
      song.textContent = "The Summoning";
      const licence = document.createElement("a");
      licence.href = "https://creativecommons.org/licenses/by/4.0/";
      licence.textContent = "CC BY 4.0";
      for (const link of [song, licence]) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.style.textDecoration = "underline";
      }
      const edits = document.createElement("span");
      edits.textContent = "抜粋・音量調整・フェード";
      edits.style.display = "inline-block";
      info.append("プレイ映像（1分41秒・約46 MB）", document.createElement("br"),
        "音楽　", song, " / Scott Buckley（", licence, "）", " ", edits);
      caption.replaceChildren(info);
    }
    if (video.poster) feature.replaceWith(figure);
    if (location.protocol === "file:") {
      video.src = path;
    } else {
      video.controls = false;
      const start = document.createElement("button");
      start.type = "button";
      start.textContent = "プレイ映像を再生";
      start.className = "video-start";
      start.setAttribute("aria-live","polite");
      stage.append(start);
      feature.replaceWith(figure);
      start.addEventListener("click", async () => {
        start.setAttribute("aria-disabled","true");
        start.textContent = "読み込み中…";
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 90000);
        let completed = 0;
        try {
          const pieces = await Promise.all([1,2,3,4].map(async number => {
            const response = await fetch(path + ".part" + number + "?v=" + settings.videoVersion, {signal:controller.signal});
            if (!response.ok) throw Error("Video unavailable");
            const piece = await response.blob();
            if (!piece.size) throw Error("Empty video");
            start.textContent = ++completed === 4 ? "動画を開いています…" : "読み込み中　" + completed + " / 4";
            return piece;
          }));
          const movie = new Blob(pieces, {type:"video/mp4"});
          if (movie.size !== settings.videoBytes) throw Error("Incomplete video");
          video.src = URL.createObjectURL(movie);
          video.controls = true;
          if (document.activeElement === start) video.focus({preventScroll:true});
          start.remove();
          video.play().catch(() => { if (video.error) restore(); });
        } catch {
          controller.abort();
          restore();
        } finally {
          clearTimeout(timeout);
        }
      }, {once:true});
    }
  }
  const descriptions = {
    camera: "戦闘カメラと敵の位置関係",
    combat: "攻撃の入力とコンボの接続",
    animation: "攻撃モーションの切り替え",
    tools: "攻撃調整用エディターとタイムライン",
    rendering: "ライティングと材質の描画",
    enemy: "敵の移動と攻撃",
    effects: "攻撃と命中時のエフェクト"
  };
  for (const [id,description] of Object.entries(descriptions)) {
    const section = document.getElementById(id);
    const path = valueOf(id+"Image");
    if (!section || !path) continue;
    const image = new Image();
    image.alt = description;
    image.addEventListener("load", () => {
      const figure = document.createElement("figure");
      figure.className = "evidence-block";
      const link = document.createElement("a");
      link.className = "evidence-image";
      link.href = path;
      link.append(image);
      const caption = document.createElement("figcaption");
      caption.textContent = description + "（開発中の画面）";
      figure.append(link,caption);
      section.append(figure);
    }, {once:true});
    image.src = path;
  }
}
