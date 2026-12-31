const settings = {
  "name": "田村 維吹",
  "school": "ゲーム制作ポートフォリオ",
  "projectName": "3D Action Game",
  "personalPeriod": "８ヵ月",
  "personalRole": "戦闘カメラと攻撃の操作感の調整",
  "personalRoleDetail": "プレイヤーと敵の位置に応じたカメラの追従、攻撃の入力受付、モーションの再生速度を調整しています。",
  "externalLibraries": "Dear ImGui で攻撃調整用の画面を構成し、Effekseer で攻撃時と命中時のエフェクトを再生しています。",
  "externalAssets": "キャラクターのモデルとモーションを組み合わせ、攻撃の姿勢や武器の軌道を確認しています。",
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
    video.addEventListener("error", () => figure.replaceWith(feature));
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
      info.append("プレイ映像（1分41秒）", document.createElement("br"),
        "音楽　", song, " / Scott Buckley（", licence, "）", "　抜粋・音量調整・フェード");
      caption.replaceChildren(info);
    }
    if (video.poster) feature.replaceWith(figure);
    if (location.protocol === "file:") {
      video.src = path;
    } else {
      video.controls = false;
      const start = document.createElement("button");
      start.type = "button";
      start.textContent = "▶　プレイ映像を再生";
      start.setAttribute("aria-live","polite");
      Object.assign(start.style, {
        position:"absolute", inset:"0", margin:"auto", width:"fit-content", height:"fit-content",
        padding:"13px 21px", background:"rgba(15,24,35,.9)", color:"#fff", borderRadius:"28px",
        border:"1px solid rgba(255,255,255,.72)", cursor:"pointer", font:"inherit", fontSize:"14px"
      });
      stage.append(start);
      feature.replaceWith(figure);
      start.addEventListener("click", async () => {
        start.disabled = true;
        start.textContent = "読み込み中…";
        let completed = 0;
        try {
          const pieces = await Promise.all([1,2,3,4].map(async number => {
            const response = await fetch(path + ".part" + number + "?v=" + settings.videoVersion);
            if (!response.ok) throw Error("Video unavailable");
            const piece = await response.blob();
            if (!piece.size) throw Error("Empty video");
            start.textContent = "読み込み中　" + (++completed) + " / 4";
            return piece;
          }));
          const movie = new Blob(pieces, {type:"video/mp4"});
          if (movie.size !== settings.videoBytes) throw Error("Incomplete video");
          video.src = URL.createObjectURL(movie);
          video.controls = true;
          start.remove();
          video.play().catch(() => { if (video.error) figure.replaceWith(feature); });
        } catch {
          figure.replaceWith(feature);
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
