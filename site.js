const projects = {
  mizunoki: {
    headline: "Everyday life. Extraordinary encounters.",
    about: "Settle into a town where people make plans, remember what happened, and carry on with their day. Build a life at your own pace and follow the stories that lead into a supernatural world.",
    ideas: ["Farming and everyday life", "Relationships and town stories", "Yōkai encounters"],
  },
  ownless: {
    headline: "Own less. Share more.",
    about: "Find useful things nearby, lend what you have, and coordinate pickup and return in one place. Ownless makes the most of what a community already owns.",
    ideas: ["Community sharing", "Borrowing and lending", "Pickup and return"],
    website: "https://ownless.co/",
  },
  "glowing-gdd": {
    headline: "From game design to production.",
    about: "Glowing GDD gives game teams a home for design documents, creative exploration, and production planning. Use AI to explore design decisions and turn them into features, stories, and tasks your team can act on.",
    ideas: ["Game design knowledge", "Design critique and exploration", "Features, stories, and tasks"],
    website: "https://glowing-gdd.com/",
  },
  "mountain-expedition": {
    headline: "The mountain is your business.",
    about: "Run an expedition outfit through a changing season. Read the terrain, prepare your teams, and choose when to push for the summit and when to turn back.",
    ideas: ["Seasonal expeditions", "Routes and supplies", "Reputation and progression"],
  },
  "star-jeweled": {
    headline: "Match gems. Command a battlefield.",
    about: "Every match gives your squad options. Choose which colors to collect and when to spend them as you balance puzzle combos with the needs of the fight.",
    ideas: ["Color-driven abilities", "Squad tactics", "Puzzle and strategy"],
  },
  "miniature-painting": {
    headline: "Small models. Big imagination.",
    about: "Get a miniature ready at your workbench, choose a color palette, and build up a finish. Give the finished piece a setting in a diorama of your own.",
    ideas: ["Miniature preparation", "Painting and finishing", "Diorama building"],
  },
  "doggy-day-care": {
    headline: "A delightful kind of chaos.",
    about: "An experiment in caring for dogs with distinct personalities. Arrange places to play and rest, watch friendships develop, and discover the small routines that make each dog happy.",
    ideas: ["Daily care routines", "Dog personalities", "Creating spaces for play"],
  },
  "museum-archaeology": {
    headline: "Discover pieces of the past.",
    about: "Survey the ground, uncover fragments, and work out how they fit together. Follow the work of archaeology through conservation and into a museum collection.",
    ideas: ["Excavation", "Artifact restoration", "Museum exhibitions"],
  },
  optiroute: {
    headline: "Make every delivery count.",
    about: "Load crates, juggle delivery priorities, and send trucks out on routes that make sense. Small packing choices can change the whole dispatch plan.",
    ideas: ["Crate management", "Truck routing", "Delivery priorities"],
  },
};

const siteTitle = "Ossan Studios";
const main = document.querySelector("main");
const home = document.querySelector("#home");
const routeView = document.querySelector("#route-view");
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
const featuredCards = home.querySelectorAll(".featured-grid .project-card");
const workshopCards = home.querySelectorAll(".workshop-grid .project-card");
const allCards = new Map(
  [...featuredCards, ...workshopCards].map((card) => [card.hash.split("/")[1], card]),
);
const filters = [
  ["all", "All"],
  ["games", "Games"],
  ["applications", "Applications"],
  ["creator-tools", "Creator tools"],
];

const projectAliases = {
  glowing: "glowing-gdd",
  mountain: "mountain-expedition",
  star: "star-jeweled",
  miniature: "miniature-painting",
  dogs: "doggy-day-care",
  museum: "museum-archaeology",
  opti: "optiroute",
};

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  nav.removeAttribute("data-open");
}

function readRoute() {
  const [page, arg = ""] = location.hash.slice(1).split("/");
  let slug = arg;

  try {
    slug = decodeURIComponent(arg).toLowerCase().replaceAll(" ", "-");
  } catch {
    slug = "";
  }

  if (page === "project") {
    if (!arg) slug = "mizunoki";
    return { page, slug: Object.hasOwn(projectAliases, slug) ? projectAliases[slug] : slug };
  }

  if (["work", "workshop", "studio", "contact"].includes(page)) {
    return { page, slug };
  }

  return { page: "home", slug: "" };
}

function copyCards(gridSelector, cards) {
  const grid = routeView.querySelector(gridSelector);

  for (const card of cards) {
    const copy = card.cloneNode(true);
    copy.removeAttribute("id");

    if (cards.length === 1) {
      copy.classList.add("project-card-wide");
    }

    grid.append(copy);
  }
}

function addContactBand() {
  const band = home.querySelector(".contact-band").cloneNode(true);
  band.removeAttribute("id");
  band.removeAttribute("aria-labelledby");
  band.querySelector("h2").removeAttribute("id");
  routeView.append(band);
}

function renderWork(filter) {
  const selected = filters.some(([slug]) => slug === filter) ? filter : "all";
  const links = filters.map(([slug, label]) => {
    const href = slug === "all" ? "#work" : "#work/" + slug;
    const current = slug === selected ? ' aria-current="true"' : "";
    return `<a class="filter" href="${href}"${current}>${label}</a>`;
  });
  const cards = [...featuredCards].filter((card) =>
    selected === "all" || card.querySelector(".tag").classList.contains(selected),
  );

  routeView.innerHTML = `
    <div class="wrap">
      <section class="page-head">
        <p class="eyebrow">Our work</p>
        <h1>Things we’re building.</h1>
        <p>Games, applications, and creator tools from Ossan Studios.</p>
      </section>
      <nav class="filters" aria-label="Filter featured projects">${links.join("")}</nav>
      <section class="section" aria-labelledby="work-results-title">
        <h2 class="visually-hidden" id="work-results-title">Featured projects</h2>
        <div class="featured-grid"></div>
      </section>
      <section class="section workshop-section">
        <div class="section-head">
          <div>
            <h2>What’s on the workbench?</h2>
            <p>Explore the ideas we’re prototyping in the Ossan Workshop.</p>
          </div>
          <a class="text-link" href="#workshop">Explore the workshop <span aria-hidden="true">→</span></a>
        </div>
        <div class="workshop-grid"></div>
      </section>
    </div>`;

  copyCards(".featured-grid", cards);

  if (selected === "all" || selected === "games") {
    copyCards(".workshop-grid", workshopCards);
  }

  addContactBand();
}

function renderWorkshop() {
  routeView.innerHTML = `
    <div class="wrap">
      <section class="page-head">
        <p class="eyebrow">The Ossan Workshop</p>
        <h1>Always making something.</h1>
        <p>A place for early ideas, playable experiments, and the projects that might become something bigger.</p>
      </section>
      <section class="section" aria-labelledby="workshop-results-title">
        <h2 class="visually-hidden" id="workshop-results-title">Workshop experiments</h2>
        <div class="workshop-grid"></div>
      </section>
    </div>`;
  copyCards(".workshop-grid", workshopCards);
  addContactBand();
}

function renderProject(slug) {
  const card = allCards.get(slug);

  if (!card) {
    routeView.innerHTML = `
      <div class="wrap page-head">
        <h1>Project not found.</h1>
        <a class="text-link" href="#work">← Browse our work</a>
      </div>`;
    return { title: "Project not found", active: "work" };
  }

  const project = projects[slug];
  const copy = card.querySelector(".project-info");
  const name = copy.querySelector("h3").firstChild.textContent.trim();
  const meta = copy.querySelector(".project-meta");
  const back = meta ? "work" : "workshop";
  const backLabel = meta ? "Our work" : "Workshop";
  const isGame = !meta || meta.querySelector(".tag").classList.contains("games");
  const projectMeta = meta?.innerHTML || '<span class="tag games">Games</span><span>Experiment</span>';
  const image = card.querySelector("img").cloneNode(true);
  image.removeAttribute("loading");

  routeView.innerHTML = `
    <div class="wrap">
      <a class="breadcrumb" href="#${back}"><span aria-hidden="true">←</span> ${backLabel}</a>
      <section class="detail">
        <div class="detail-copy">
          <h1></h1>
          <h2>${project.headline}</h2>
          <div class="project-meta">${projectMeta}</div>
          <p></p>
        </div>
        <figure>${isGame ? "<figcaption>Concept illustration</figcaption>" : ""}</figure>
      </section>
      <section class="section detail-body">
        <h2>About the project</h2>
        <p>${project.about}</p>
        <h3>What we’re exploring</h3>
        <ul class="pillars">${project.ideas.map((idea) => `<li>${idea}</li>`).join("")}</ul>
        ${project.website ? `<a class="button" href="${project.website}">Visit <span aria-hidden="true">↗</span></a>` : ""}
      </section>
    </div>`;

  routeView.querySelector("h1").textContent = name;
  routeView.querySelector(".detail-copy > p").textContent = copy.querySelector("p").textContent;
  routeView.querySelector("figure").prepend(image);

  if (project.website) {
    routeView.querySelector(".detail-body .button").firstChild.textContent = "Visit " + name + " ";
  }

  addContactBand();
  return { title: name, active: back };
}

let previousPage;

function render({ initial = false } = {}) {
  const { page, slug } = readRoute();
  const filtering = page === "work" && previousPage === "work" && document.activeElement.closest(".filters");
  let title = page.charAt(0).toUpperCase() + page.slice(1);
  let active = page;

  home.hidden = page !== "home";
  routeView.hidden = page === "home";
  routeView.replaceChildren();

  switch (page) {
    case "work":
      renderWork(slug);
      break;
    case "workshop":
      renderWorkshop();
      break;
    case "project":
      ({ title, active } = renderProject(slug));
      break;
    case "studio":
    case "contact":
      routeView.append(document.querySelector("#" + page + "-page").content.cloneNode(true));
      if (page === "studio") addContactBand();
      break;
  }

  closeMenu();
  for (const link of nav.querySelectorAll("a")) {
    if (link.hash === "#" + active) {
      link.setAttribute("aria-current", active === page && !slug ? "page" : "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  document.title = page === "home" ? siteTitle + " — Independent by design" : title + " | " + siteTitle;

  if (filtering) {
    routeView.querySelector(".filter[aria-current]").focus({ preventScroll: true });
  } else if (!initial || page !== "home") {
    window.scrollTo(0, 0);
    if (!initial) focusPageHeading();
  }

  previousPage = page;
}

function focusPageHeading() {
  const heading = (home.hidden ? routeView : home).querySelector("h1");
  heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
}

menu.hidden = false;
nav.dataset.collapsible = "";
menu.addEventListener("click", () => {
  const open = nav.toggleAttribute("data-open");
  menu.setAttribute("aria-expanded", String(open));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.hasAttribute("data-open") && menu.getClientRects().length) {
    closeMenu();
    menu.focus();
  }
});

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = event.target.closest('a[href^="#"]');
  if (link?.hash === "#main") {
    event.preventDefault();
    main.focus();
    window.scrollTo(0, 0);
  } else if (link && (link.hash === location.hash || (link.hash === "#home" && !location.hash))) {
    event.preventDefault();
    if (link.closest(".filters")) return;
    closeMenu();
    window.scrollTo(0, 0);
    focusPageHeading();
  } else if (!event.target.closest(".site-header")) {
    closeMenu();
  }
});

matchMedia("(min-width: 740px)").addEventListener("change", closeMenu);
window.addEventListener("hashchange", () => render());
render({ initial: true });
