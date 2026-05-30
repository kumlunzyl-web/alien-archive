const aliens = [
  {
    name: "灰人",
    latin: "Greys / Zeta Reticulans",
    group: "contactee",
    groupName: "接触者传说",
    homeworld: "传说中常指 Zeta Reticuli",
    accent: "#54d6c7",
    shape: { radius: "62% 62% 48% 48%", eyeW: "34px", eyeH: "48px" },
    look: "小个子、灰色皮肤、头部偏大、黑色杏仁状大眼睛，是现代 UFO 文化里最典型的外星人形象。",
    origin: "与外星绑架叙事、Roswell 想象和 Betty / Barney Hill 案例后的星图解释有关。",
    reliability: "流行文化原型，不是科学证据",
    source: "Grey alien - Wikipedia",
    url: "https://en.wikipedia.org/wiki/Grey_alien",
  },
  {
    name: "北欧人 / 昴宿星人",
    latin: "Nordics / Pleiadians",
    group: "contactee",
    groupName: "接触者传说",
    homeworld: "传说中常指 Pleiades 昴宿星团",
    accent: "#ffbe55",
    shape: { radius: "48% 48% 42% 42%", eyeW: "20px", eyeH: "16px" },
    look: "接近人类，常被描述为高挑、浅色头发、蓝眼睛、气质温和，像来自太空的理想化人类。",
    origin: "常见于 1950 年代以后的 UFO 接触者文学和灵性外星人叙事。",
    reliability: "接触者传说，缺少可验证证据",
    source: "Nordic aliens - Wikipedia",
    url: "https://en.wikipedia.org/wiki/Nordic_aliens",
  },
  {
    name: "爬虫人",
    latin: "Reptilian humanoids",
    group: "contactee",
    groupName: "阴谋论传说",
    homeworld: "传说中常被说成 Draco / Alpha Draconis",
    accent: "#c6f05d",
    shape: { radius: "44% 44% 58% 58%", eyeW: "38px", eyeH: "18px" },
    look: "半人半蜥蜴或蛇类特征，竖瞳、鳞片、强壮躯干，有时被设定为能伪装成人类。",
    origin: "现代说法常与 David Icke 的阴谋论文本、科幻和更早的蛇形人母题混合在一起。",
    reliability: "阴谋论与流行文化混合体",
    source: "Reptilian humanoid - Wikipedia",
    url: "https://en.wikipedia.org/wiki/Reptilian_humanoid",
  },
  {
    name: "弗拉特伍兹怪物",
    latin: "Flatwoods Monster",
    group: "folklore",
    groupName: "民间传说",
    homeworld: "未知；故事发生在美国西弗吉尼亚",
    accent: "#ff756f",
    shape: { radius: "18% 18% 62% 62%", eyeW: "18px", eyeH: "18px" },
    look: "常被画成高大的红脸、发光眼、头部像兜帽或黑桃形轮廓，身体像穿着深色裙甲。",
    origin: "源自 1952 年 9 月 12 日西弗吉尼亚 Flatwoods 的目击故事。",
    reliability: "地方传说和 UFO 民俗",
    source: "HISTORY - Flatwoods Monster",
    url: "https://www.history.com/news/flatwoods-monster-west-virginia",
  },
  {
    name: "火星人",
    latin: "Martians",
    group: "fiction",
    groupName: "科幻作品",
    homeworld: "Mars 火星",
    accent: "#ff8a4c",
    shape: { radius: "50% 50% 60% 60%", eyeW: "26px", eyeH: "26px" },
    look: "在 H. G. Wells 的传统里偏章鱼/软体生物想象，配合三脚战斗机器成为早期外星入侵模板。",
    origin: "《世界大战》把火星生命与帝国入侵焦虑结合，影响了后来的外星入侵叙事。",
    reliability: "文学设定",
    source: "Britannica - The War of the Worlds",
    url: "https://www.britannica.com/topic/The-War-of-the-Worlds-novel-by-Wells",
  },
  {
    name: "提列克人",
    latin: "Twi'leks",
    group: "fiction",
    groupName: "科幻作品",
    homeworld: "Ryloth",
    accent: "#bba2ff",
    shape: { radius: "48% 48% 44% 44%", eyeW: "20px", eyeH: "18px" },
    look: "近人形，肤色多样，头后有两条标志性的 lekku 头尾，可用于细微信号表达。",
    origin: "《星球大战》宇宙中的外星种族，官方资料设定其母星为 Ryloth。",
    reliability: "官方影视设定",
    source: "StarWars.com - Ryloth",
    url: "https://www.starwars.com/databank/ryloth",
  },
  {
    name: "伍基人",
    latin: "Wookiees",
    group: "fiction",
    groupName: "科幻作品",
    homeworld: "Kashyyyk",
    accent: "#d19b62",
    shape: { radius: "38% 38% 46% 46%", eyeW: "18px", eyeH: "18px" },
    look: "高大、多毛、力量惊人，但并非野蛮种族；他们有复杂社会、技术和飞行器。",
    origin: "《星球大战》宇宙中的种族，Chewbacca 是最著名的伍基人。",
    reliability: "官方影视设定",
    source: "StarWars.com - Wookiee",
    url: "https://www.starwars.com/databank/wookiee",
  },
  {
    name: "赫特人",
    latin: "Hutts",
    group: "fiction",
    groupName: "科幻作品",
    homeworld: "Nal Hutta",
    accent: "#7fd67a",
    shape: { radius: "60% 60% 36% 36%", eyeW: "24px", eyeH: "14px" },
    look: "大型软体、蛞蝓般体态，常被设定为长寿、权势强、与犯罪网络相关。",
    origin: "《星球大战》宇宙中的种族，官方资料将 Nal Hutta 描述为受赫特人控制的沼泽星球。",
    reliability: "官方影视设定",
    source: "StarWars.com - Nal Hutta",
    url: "https://www.starwars.com/databank/nal-hutta/",
  },
];

const catalog = document.querySelector("#catalog");
const sourceList = document.querySelector("#sourceList");
const searchInput = document.querySelector("#searchInput");
const filters = document.querySelectorAll(".filter");
let activeFilter = "all";

function renderAliens() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = aliens.filter((alien) => {
    const matchesFilter = activeFilter === "all" || alien.group === activeFilter;
    const haystack = `${alien.name} ${alien.latin} ${alien.homeworld} ${alien.look} ${alien.origin} ${alien.source}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });

  catalog.innerHTML = visible.length
    ? visible.map(cardTemplate).join("")
    : `<div class="empty">没有找到匹配档案，换个关键词试试。</div>`;
}

function cardTemplate(alien) {
  const style = `--accent:${alien.accent};--face-radius:${alien.shape.radius};--eye-w:${alien.shape.eyeW};--eye-h:${alien.shape.eyeH};`;
  return `
    <article class="alienCard" style="${style}">
      <div class="portrait" aria-hidden="true">
        <span class="orbit"></span>
        <span class="face">
          <span class="eye left"></span>
          <span class="eye right"></span>
          <span class="mouth"></span>
        </span>
      </div>
      <div class="cardBody">
        <div class="metaRow">
          <span class="pill">${alien.groupName}</span>
          <span class="pill">${alien.reliability}</span>
        </div>
        <h3>${alien.name}</h3>
        <p class="homeworld">${alien.homeworld}</p>
        <p>${alien.look}</p>
        <div class="facts">
          <span><strong>别名:</strong> ${alien.latin}</span>
          <span><strong>来源脉络:</strong> ${alien.origin}</span>
        </div>
        <a class="sourceLink" href="${alien.url}" target="_blank" rel="noreferrer">查看来源</a>
      </div>
    </article>
  `;
}

function renderSources() {
  sourceList.innerHTML = aliens
    .map(
      (alien) => `
        <li>
          <a href="${alien.url}" target="_blank" rel="noreferrer">${alien.source}</a>
          <span> - ${alien.name} / ${alien.homeworld}</span>
        </li>
      `,
    )
    .join("");
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderAliens();
  });
});

searchInput.addEventListener("input", renderAliens);

renderSources();
renderAliens();
