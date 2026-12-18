const buttons = document.querySelectorAll(".filters button");
const papers = document.querySelectorAll(".papers li");
const empty = document.querySelector(".empty");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    buttons.forEach((item) => {
      item.setAttribute("aria-pressed", item === button ? "true" : "false");
    });
    let shown = 0;
    papers.forEach((paper) => {
      const visible = filter === "all" || paper.dataset.kind === filter;
      paper.hidden = !visible;
      if (visible) shown += 1;
    });
    empty.hidden = shown !== 0;
  });
});

const links = [...document.querySelectorAll(".nav a")];
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const mark = (id) => {
  links.forEach((link) => {
    const current = link.getAttribute("href") === `#${id}`;
    if (current) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
};

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) mark(visible.target.id);
    },
    { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
  );
  sections.forEach((section) => observer.observe(section));
}
