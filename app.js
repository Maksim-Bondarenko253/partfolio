const menuButton = document.querySelector(".menu-button");
      const mobileNav = document.querySelector("#mobile-nav");
      const nav = document.querySelector(".nav");
      if (menuButton && mobileNav && nav) {
        mobileNav.innerHTML = nav.innerHTML;
        menuButton.addEventListener("click", () => {
          const open = menuButton.getAttribute("aria-expanded") === "true";
          menuButton.setAttribute("aria-expanded", String(!open));
          mobileNav.hidden = open;
          menuButton.setAttribute("aria-label", open ? "Открыть меню" : "Закрыть меню");
        });
        mobileNav.querySelectorAll("a").forEach((link) =>
          link.addEventListener("click", () => {
            mobileNav.hidden = true;
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Открыть меню");
          }),
        );
      }
      const items = document.querySelectorAll(".reveal");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || !("IntersectionObserver" in window))
        items.forEach((item) => item.classList.add("visible"));
      else {
        const observer = new IntersectionObserver(
          (entries) =>
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
              }
            }),
          { threshold: 0.12 },
        );
        items.forEach((item) => observer.observe(item));
      }