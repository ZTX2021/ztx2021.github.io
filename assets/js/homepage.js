// These records are site-authored. Titles, authors and roles may include HTML links.
function publicationRow(paper) {
  const media = paper.video
    ? `<video class="teaser" autoplay loop muted playsinline aria-label="${paper.title}">
         <source src="${paper.video}" type="video/mp4">
       </video>`
    : `<img class="teaser" src="${paper.image}" alt="">`;
  const links = { PDF: paper.pdf, Code: paper.code, Project: paper.project };
  const buttons = Object.entries(links)
    .filter(([, url]) => url)
    .map(([label, url]) => `<a class="btn" href="${url}" target="_blank" rel="noopener">${label}</a>`)
    .join(" ");

  return `<li class="pub-row">
    <div class="col-sm-3 abbr">
      ${media}
      <abbr class="badge">${paper.conference_short}</abbr>
    </div>
    <div class="col-sm-9">
      <div class="title"><a href="${paper.pdf}">${paper.title}</a></div>
      <div class="author">${paper.authors}</div>
      <div class="periodical"><em>${paper.conference}</em></div>
      <div class="links">${buttons}</div>
    </div>
  </li>`;
}

function experienceRow(entry) {
  return `<li class="pub-row">
    <div class="col-sm-3 abbr organization"><img src="${entry.logo}" alt=""></div>
    <div class="col-sm-9">
      <div class="title">${entry.title}</div>
      <div class="author">${entry.role}</div>
      <div class="periodical"><em>${entry.period}</em></div>
      <div class="focus">${entry.focus}</div>
    </div>
  </li>`;
}

function renderList(id, entries, row) {
  const section = document.createElement("div");
  section.className = "publications";
  section.innerHTML = `<ol class="bibliography">${entries.map(row).join("")}</ol>`;
  for (const link of section.querySelectorAll('a[target="_blank"]')) link.rel = "noopener";
  document.getElementById(id).replaceWith(section);
  section.id = id;
}

if (typeof publications !== "undefined") renderList("papers", publications, publicationRow);
if (typeof experience !== "undefined") {
  renderList("academic", experience.academic, experienceRow);
  renderList("industry", experience.industry, experienceRow);
}

const heading = document.getElementById("name");
const names = ["周天行", "Tianxing Zhou"];
let current = 0;
setInterval(() => {
  current = (current + 1) % names.length;
  heading.textContent = names[current];
}, 5000);
