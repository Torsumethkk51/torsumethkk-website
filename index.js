// Go to section by section
function goToSection(id) {
  const element = document.getElementById(id);

  if (element) {
    element.scrollIntoView({
      behavior: "smooth"
    });
  }
}

const slideDuration = 2.5;
const titlesParent = document.getElementById("home-titles");
const tset = ["Torsumethkk", "Sumeth Kaewkatechadaporn"];
let tsetIndex = 1;
function slideText() {
  if (tsetIndex >= tset.length) {
    tsetIndex = 0;
  }
  
  const oldTitle = titlesParent.firstElementChild;
  if (!oldTitle) return;

  const newTitle = document.createElement("h1");
  newTitle.id = "current-title";
  newTitle.textContent = tset[tsetIndex];
  titlesParent.appendChild(newTitle);
  
  const offset = oldTitle.offsetHeight;

  requestAnimationFrame(() => {
    oldTitle.style.transition = `${slideDuration * 0.4}s ease-out`;
    oldTitle.style.marginTop = `-${offset}px`; // Dynamic offset
    oldTitle.style.opacity = "0";
  });

  oldTitle.addEventListener("transitionend", () => {
    oldTitle.remove();
  });

  tsetIndex++;
}
setInterval(slideText, slideDuration*1000);

// Navigation tab showing
const haeder = document.getElementById("header");
const navigationTab = document.getElementById("navigation-tab");
const observer = new IntersectionObserver(
(entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) {
      header.style.marginTop = "0px";
      const navigationTab = document.getElementById("navigation-tab");
      if (!navigationTab) return;
      for (let i = 0; i < navigationTab.childElementCount; i++) {
        const el = document.getElementById(navigationTab.children[i].id);
        requestAnimationFrame(() => {
          el.style.transition = `${0.5*(i+1)}s`
          el.style.marginTop = "0px";
        });
      }
    } else {
      header.style.marginTop = "-200px";
      if (!navigationTab) return;
      for (let i = 0; i < navigationTab.childElementCount; i++) {
        const el = document.getElementById(navigationTab.children[i].id);
        el.style.marginTop = "-100px";
      }
    }
  }) 
}, {
  threshold: 0.9
})
.observe(document.getElementById("home"));

// Active link
const contentSections = document.querySelectorAll(".content-section");
const sectionObserver = new IntersectionObserver(
(entries, observer) => {
  entries.forEach(entry => {
    const targetNavLink = document.getElementById(`go-${entry.target.id}`);
    if (!targetNavLink) return;

    if (entry.isIntersecting) {
      const { width, height } = targetNavLink.getBoundingClientRect();
      const transform = targetNavLink.offsetLeft - getComputedStyle(navigationTab).paddingLeft.split("p")[0];

      navigationTab.style.setProperty("--widthJS", `${width}px`);
      navigationTab.style.setProperty("--heightJS", `${height}px`);
      navigationTab.style.setProperty("--transformJS", `${transform}px`);
    }
  })
}, {
  threshold: 0.5
})

contentSections.forEach((el) => {
  if (el) {
    sectionObserver.observe(el);
  }
})