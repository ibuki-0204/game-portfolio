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
    video.src = path;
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
