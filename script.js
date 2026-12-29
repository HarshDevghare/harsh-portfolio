
// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {

  const open = nav.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(open));

  menuButton.textContent = open ? "×" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-link").forEach(link => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.textContent = "☰";

    document.querySelectorAll(".nav-link").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");

  });

});


// AUTOMATIC COPYRIGHT YEAR

document.querySelectorAll(".year").forEach(node => {

  node.textContent = new Date().getFullYear();

});


// SCROLL REVEAL ANIMATION

const revealObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      revealObserver.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(node => {

  revealObserver.observe(node);

});


// GOLDEN CURSOR GLOW EFFECT

const glow = document.querySelector(".cursor-glow");

if (window.matchMedia("(pointer:fine)").matches) {

  window.addEventListener("pointermove", event => {

    glow.style.left = event.clientX + "px";

    glow.style.top = event.clientY + "px";

  });

} else {

  glow.style.display = "none";

}


// AUTOMATIC ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll("main section[id]");

const navLinks = document.querySelectorAll(".nav-link");

const activeObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      navLinks.forEach(link => {

        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + entry.target.id
        );

      });

    }

  });

}, {
  rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {

  activeObserver.observe(section);

});
