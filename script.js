
/* ==========================================================
   MUHAMMAD ALTHARIQ — PORTOFOLIO
   INTERACTIVE MOTION EDITION

   File: script.js
   No external animation libraries are required.
   Designed for the existing index.html and style.css.
   ========================================================== */

// Shared scroll gate: update when near the viewport, or once when leaving it.
const althariqScrollGate = (section, callback) => {
  let lastSide = null;
  return () => {
    if (document.hidden || !section) return;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const side = rect.bottom < -vh * .5 ? -1 : rect.top > vh * 1.5 ? 1 : 0;
    if (side === 0 || side !== lastSide) callback();
    lastSide = side;
  };
};

(() => {
  'use strict';

  const start = () => {
    const $ = (selector, root = document) =>
      root.querySelector(selector);

    const $$ = (selector, root = document) =>
      Array.from(root.querySelectorAll(selector));

    const clamp = (value, min = 0, max = 1) =>
      Math.min(max, Math.max(min, value));

    const ease = (value) => {
      const p = clamp(value);
      return p * p * (3 - 2 * p);
    };

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    );

    const motionAllowed = !prefersReducedMotion.matches;

    const nav =
      $('#floatingPanel') || $('.floating-panel');

    const intro = $('#intro');

    const introMotion =
      $('#introMotion') || $('.intro-motion');

    const identity = $('#identity');

    const portrait =
      $('#profilePortrait') || $('.identity-portrait');

    const about = $('#about');

    const photoShell = $('.about-photo-shell');

    const mainPhoto =
      $('#aboutMainPhoto') || $('.about-main-photo');

    const experience = $('#experience');

    const sectionLinks = $$('.floating-panel .panel-btn[href^="#"]');

    const journeyPanels = $$('.journey-panel');


    /* ======================================================
       01. ADD INTERACTIVE ANIMATION STYLES

       Only additional animations are inserted.
       Existing style.css remains unchanged.
       ====================================================== */

    const motionStyles = document.createElement('style');

    motionStyles.id = 'althariq-interactive-motion';

    motionStyles.textContent = `

      /* ------------------------------------------
         CINEMATIC INTRO
         ------------------------------------------ */

      html.motion-enhanced .intro-sticky {
        perspective: 1200px;
      }

      html.motion-enhanced .intro-motion {
        backface-visibility: hidden;
        transform-style: preserve-3d;
      }


      /* ------------------------------------------
         INTERACTIVE NAVIGATION BUTTONS
         ------------------------------------------ */

      html.motion-enhanced .panel-btn {
        isolation: isolate;
      }

      html.motion-enhanced .panel-btn::before {
        content: '';

        position: absolute;
        inset: 0;
        z-index: -1;

        pointer-events: none;
        border-radius: inherit;

        background: linear-gradient(
          110deg,
          transparent 20%,
          rgba(255, 224, 235, .15) 47%,
          transparent 74%
        );

        transform: translateX(-145%);

        transition:
          transform .75s
          cubic-bezier(.22, 1, .36, 1);
      }

      html.motion-enhanced .panel-btn:hover::before,
      html.motion-enhanced .panel-btn:focus-visible::before {
        transform: translateX(145%);
      }

      html.motion-enhanced .panel-btn:active,
      html.motion-enhanced .about-cv-button:active {
        scale: .97;
      }


      /* ------------------------------------------
         INTERACTIVE TIMELINE DOTS
         ------------------------------------------ */

      html.motion-enhanced
      .journey-item .journey-dot {
        transition:
          transform .5s ease,
          box-shadow .5s ease,
          background .5s ease;
      }

      html.motion-enhanced
      .journey-item.is-current .journey-dot {
        background: #ffd4e0;

        box-shadow:
          0 0 0 6px rgba(255, 178, 205, .17),
          0 0 21px rgba(255, 166, 198, .30);

        animation:
          althariq-dot-breathe
          2.8s ease-in-out infinite;
      }


      /* ------------------------------------------
         EXPERIENCE TEXT INTERACTIONS
         ------------------------------------------ */

      html.motion-enhanced
      .journey-item .journey-item-title {
        transition:
          color .45s ease,
          transform .5s
          cubic-bezier(.22, 1, .36, 1);
      }

      html.motion-enhanced
      .journey-item.is-current .journey-item-title {
        color: #fff2f5;
      }

      html.motion-enhanced
      .journey-item:hover .journey-item-title {
        transform: translateX(3px);
      }


      /* ------------------------------------------
         EDUCATION / EXPERIENCE HEADINGS
         ------------------------------------------ */

      html.motion-enhanced
      .journey-column-heading h2 {
        transition:
          transform .55s
          cubic-bezier(.22, 1, .36, 1),
          text-shadow .55s ease;

        transform-origin: left center;
      }

      html.motion-enhanced
      .journey-column:hover
      .journey-column-heading h2 {
        transform: translateX(6px);

        text-shadow:
          0 0 27px rgba(255, 177, 207, .12);
      }


      /* ------------------------------------------
         SKILL TAGS
         ------------------------------------------ */

      html.motion-enhanced
      .journey-tags span {
        transition:
          transform .35s
          cubic-bezier(.22, 1, .36, 1),
          background .35s ease,
          border-color .35s ease;
      }

      html.motion-enhanced
      .journey-tags span:hover {
        transform: translateY(-3px);

        background:
          rgba(255, 205, 224, .13);

        border-color:
          rgba(255, 205, 224, .40);
      }


      /* ------------------------------------------
         GPA HIGHLIGHT
         ------------------------------------------ */

      html.motion-enhanced
      .journey-highlight {
        transition:
          border-color .4s ease,
          background .4s ease,
          transform .5s ease;
      }

      html.motion-enhanced
      .journey-highlight:hover {
        transform: translateY(-3px);

        border-color:
          rgba(255, 216, 231, .47);

        background:
          rgba(255, 211, 229, .11);
      }




      /* ------------------------------------------
         FOOTER MICRO-INTERACTION
         ------------------------------------------ */

      html.motion-enhanced
      .journey-footer span:last-child {
        transition:
          letter-spacing .4s ease,
          color .4s ease;
      }

      html.motion-enhanced
      .journey-footer:hover span:last-child {
        letter-spacing: .19em;
        color: #ffe5ed;
      }


      /* ------------------------------------------
         PAUSE MOTION WHEN TAB IS INACTIVE
         ------------------------------------------ */

      html.motion-enhanced.is-page-hidden
      .marquee-track,

      html.motion-enhanced.is-page-hidden
      .intro-title,

      html.motion-enhanced.is-page-hidden
      .intro-welcome {
        animation-play-state: paused !important;
      }


      /* ------------------------------------------
         TIMELINE GLOW ANIMATION
         ------------------------------------------ */

      @keyframes althariq-dot-breathe {

        0%, 100% {
          box-shadow:
            0 0 0 5px rgba(255, 178, 205, .13),
            0 0 12px rgba(255, 166, 198, .16);
        }

        50% {
          box-shadow:
            0 0 0 9px rgba(255, 178, 205, .06),
            0 0 22px rgba(255, 166, 198, .35);
        }
      }


      /* ------------------------------------------
         ACCESSIBILITY
         ------------------------------------------ */

      @media (prefers-reduced-motion: reduce) {

        html.motion-enhanced *,
        html.motion-enhanced *::before,
        html.motion-enhanced *::after {
          animation-duration: .01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: .01ms !important;
        }
      }
    `;

    document.head.appendChild(motionStyles);

    document.documentElement.classList.add(
      'motion-enhanced'
    );


    /* ======================================================
       02. LIVE SCROLL ANIMATIONS

       Updates continuously while scrolling:
       - Intro text
       - Profile portrait
       - Name marquee
       - Navigation progress
       - About photo movement
       ====================================================== */

    let introPointerX = 0;
    let introPointerY = 0;


    let scrollFrame = 0;
    let introFrame = 0;
    let introLastTime = 0;
    let introProgress = null;
    let introTarget = 0;

    // Smooth only the scroll transition; leave pointer response and layout intact.
    const paintIntro = (time) => {
      introFrame = 0;
      if (document.hidden) { introLastTime = 0; return; }
      const dt = introLastTime ? Math.min((time - introLastTime) / 1000, .05) : 1 / 60;
      introLastTime = time;
      introProgress += (introTarget - introProgress) * (1 - Math.exp(-15 * dt));
      if (Math.abs(introTarget - introProgress) < .0003) introProgress = introTarget;
      const exit = ease(introProgress);
      const mouseX = introPointerX * 8 * (1 - exit);
      const mouseY = introPointerY * 6 * (1 - exit);
      introMotion.style.opacity = String(1 - exit);
      introMotion.style.transform = `translate3d(${mouseX.toFixed(1)}px, ${(-42 * exit + mouseY).toFixed(1)}px, 0) scale(${(1 + .055 * exit).toFixed(4)}) rotateX(${(-1.8 * introPointerY * (1 - exit)).toFixed(2)}deg) rotateY(${(1.8 * introPointerX * (1 - exit)).toFixed(2)}deg)`;
      if (introProgress !== introTarget) introFrame = requestAnimationFrame(paintIntro);
      else introLastTime = 0;
    };

    const getScrollY = () =>
      window.scrollY || window.pageYOffset || 0;


    /* ACTIVE NAVIGATION */

    // One owner of active navbar state; read all geometry before changing styles.
    const navigationSections = ['identity','about','portfolio','contact'].map(id => document.getElementById(id));
    let previousActive = null;
    const updateActiveNavigation = rects => {
      if (!sectionLinks.length) return;
      const vh = window.innerHeight || 800;

      const [profileRect, aboutRect, portfolioRect, contactRect] = rects;
      const reached = rect => rect && rect.top <= vh * .45 && rect.bottom > vh * .3;
      const active = reached(contactRect) ? '#contact'
        : reached(portfolioRect) ? '#portfolio'
        : aboutRect && aboutRect.top <= vh * .42 ? '#about'
        : profileRect && profileRect.top <= vh * .42 && profileRect.bottom >= vh * .42 ? '#identity' : '';
      if (active === previousActive) return;
      previousActive = active;
      for (const link of sectionLinks) {
        const selected = link.getAttribute('href') === active;
        link.classList.toggle('panel-btn-active', selected);
        if (selected) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      }
    };


    /* MAIN SCROLL ANIMATION */

    const updateLiveMotion = () => {

      scrollFrame = 0;

      const scrollY = getScrollY();

      const viewportHeight =
        window.innerHeight || 800;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight -
        viewportHeight
      );


      // Read the section geometry once, before any scroll-driven style writes.
      const rects = navigationSections.map(section => section?.getBoundingClientRect());
      const introHeight = intro && introMotion && motionAllowed ? intro.offsetHeight : 0;

      /* NAVIGATION */

      if (nav) {

        const revealAt = 0

        nav.classList.toggle(
          'is-visible',
          scrollY >= revealAt
        );

        nav.style.setProperty(
          '--scroll-progress',
          clamp(scrollY / maxScroll).toFixed(4)
        );
      }


      /* INTRO CINEMATIC TRANSITION */

      if (
        intro &&
        introMotion &&
        motionAllowed
      ) {

        const previousTarget = introTarget;
        introTarget = clamp(scrollY / Math.max(1, introHeight * .78));
        if (introProgress === null) introProgress = introTarget;
        if (!introFrame && (previousTarget !== introTarget || introProgress !== introTarget || introTarget < 1)) {
          paintIntro(performance.now());
        }
      }


      /* PROFILE PHOTO TRANSITION */

      if (
        identity &&
        motionAllowed
      ) {

        const rect = rects[0];

        const fadeStart =
          viewportHeight * .78;

        const fadeDistance =
          viewportHeight * .67;

        const leaving = ease(
          (fadeStart - rect.bottom) /
          fadeDistance
        );

        const visible =
          rect.bottom > 0 &&
          rect.top < viewportHeight;

        identity.classList.toggle(
          'is-visible',
          visible
        );

        identity.classList.toggle(
          'is-exiting',
          leaving > .03
        );

        // Module 20 owns the interpolated profile values when initialized.
        if (!identity.classList.contains('is-cinematic-ready')) {
          identity.style.setProperty('--identity-exit-opacity', (1 - leaving).toFixed(3));
          identity.style.setProperty('--identity-exit-y', `${(leaving * 55).toFixed(1)}px`);
          identity.style.setProperty('--marquee-exit-y', `${(leaving * -28).toFixed(1)}px`);
        }
      }



      updateActiveNavigation(rects);
    };


    /* REQUEST ANIMATION FRAME */

    const scheduleLiveMotion = () => {

      if (scrollFrame) return;

      scrollFrame = requestAnimationFrame(
        updateLiveMotion
      );
    };


    window.addEventListener(
      'scroll',
      scheduleLiveMotion,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      scheduleLiveMotion,
      { passive: true }
    );


    /* ======================================================
       03. INTERACTIVE WELCOME TEXT

       Slight 3D response to mouse movement.
       ====================================================== */

    if (
      intro &&
      motionAllowed &&
      finePointer.matches
    ) {

      intro.addEventListener(
        'pointermove',
        (event) => {

          const rect =
            intro.getBoundingClientRect();

          introPointerX = clamp(
            (
              (event.clientX - rect.left) /
              rect.width
            ) * 2 - 1,
            -1,
            1
          );

          introPointerY = clamp(
            (
              (event.clientY - rect.top) /
              Math.max(1, rect.height)
            ) * 2 - 1,
            -1,
            1
          );

          scheduleLiveMotion();
        },
        { passive: true }
      );

      intro.addEventListener(
        'pointerleave',
        () => {

          introPointerX = 0;
          introPointerY = 0;

          scheduleLiveMotion();
        }
      );
    }

    /* ======================================================
       04. REPEATING SCROLL REVEALS

       Animation can run again whenever
       an element leaves and re-enters
       the visible area.
       ====================================================== */

    const revealElements = $$('.about-reveal').filter(element => !element.closest('#about, #experience'));

    if (
      motionAllowed &&
      'IntersectionObserver' in window
    ) {

      document.documentElement.classList.add(
        'motion-enabled'
      );

      const revealObserver =
        new IntersectionObserver(
          (entries) => {

            entries.forEach((entry) => {

              if (entry.isIntersecting) {

                entry.target.classList.add(
                  'is-visible'
                );

              } else {

                entry.target.classList.remove(
                  'is-visible'
                );
              }
            });

          },
          {
            threshold: 0.065,

            rootMargin:
              '2% 0px -4% 0px'
          }
        );

      revealElements.forEach(
        (element) => {
          revealObserver.observe(element);
        }
      );

    } else {

      revealElements.forEach(
        (element) => {
          element.classList.add(
            'is-visible'
          );
        }
      );
    }


    /* 05 — Decorative magnetic tracking removed. */

    // Portrait flip is handled by Module 60. Keep image fallback below.
    if (photoShell && mainPhoto) {
      /* PHOTO FALLBACK */

      mainPhoto.addEventListener(
        'error',
        () => {

          const fallback = $(
            '#aboutPhotoFallback'
          );

          if (fallback) {
            fallback.hidden = false;
          }
        }
      );
    }


    /* ======================================================
       07. EDUCATION & EXPERIENCE TIMELINE

       - Continuous scroll response
       - Automatic bottom fade
       - Active timeline highlight
       - Smooth interaction
       ====================================================== */

    const panelHandlers = [];

    journeyPanels.forEach(
      (panel) => {

        const scroller = $(
          '.journey-scroll',
          panel
        );

        if (!scroller) return;

        const items = $$(
          '.journey-item',
          scroller
        );

        let frame = 0;


        /* UPDATE PANEL */

        const updatePanel = () => {

          frame = 0;

          const remaining =
            scroller.scrollHeight -
            scroller.clientHeight -
            scroller.scrollTop;

          const hasMore =
            remaining > 8;


          /* BOTTOM GRADIENT */

          panel.classList.toggle(
            'has-more',
            hasMore
          );

          panel.classList.toggle(
            'is-at-bottom',
            !hasMore
          );

          panel.classList.toggle(
            'has-above',
            scroller.scrollTop > 10
          );


          /* ACTIVE TIMELINE ITEM */

          if (!items.length) return;

          const scrollRect =
            scroller.getBoundingClientRect();

          const focus =
            scrollRect.top +
            scrollRect.height * .34;

          let closest = null;
          let closestDistance = Infinity;

          items.forEach(
            (item) => {

              const rect =
                item.getBoundingClientRect();

              const intersects =
                rect.bottom > scrollRect.top &&
                rect.top < scrollRect.bottom;

              const distance = Math.abs(
                rect.top +
                Math.min(
                  rect.height * .18,
                  32
                ) -
                focus
              );

              if (
                intersects &&
                distance < closestDistance
              ) {

                closest = item;

                closestDistance = distance;
              }
            }
          );


          /* HIGHLIGHT CURRENT ITEM */

          items.forEach(
            (item) => {

              item.classList.toggle(
                'is-current',
                item === closest
              );
            }
          );
        };


        /* ANIMATION FRAME */

        const schedulePanel = () => {

          if (frame) return;

          frame = requestAnimationFrame(
            updatePanel
          );
        };


        /* SCROLL EVENTS */

        scroller.addEventListener(
          'scroll',
          schedulePanel,
          { passive: true }
        );

        window.addEventListener(
          'resize',
          schedulePanel,
          { passive: true }
        );

        panelHandlers.push(
          schedulePanel
        );


        /* WATCH CONTENT SIZE */

        if (
          'ResizeObserver' in window
        ) {

          const resizeObserver =
            new ResizeObserver(
              schedulePanel
            );

          resizeObserver.observe(
            scroller
          );

          items.forEach(
            (item) => {

              resizeObserver.observe(
                item
              );
            }
          );
        }

        updatePanel();
      }
    );


    /* REFRESH AFTER FONTS LOAD */

    if (
      document.fonts &&
      document.fonts.ready
    ) {

      document.fonts.ready.then(
        () => {

          panelHandlers.forEach(
            (refresh) => {
              refresh();
            }
          );

          scheduleLiveMotion();
        }
      ).catch(() => {});
    }


    /* ======================================================
       08. SMOOTH SECTION NAVIGATION
       ====================================================== */

    // Navbar travel uses the browser's native smooth scrolling. Do not write
    // scrollTop on every JS frame while the section effects are rendering.
    const navigationRoot = document.documentElement;
    let navTravel = null;
    let navIdle = 0;
    let manualIdle = 0;
    const destinationY = (target, offset) => Math.max(0, Math.min(
      document.documentElement.scrollHeight - window.innerHeight,
      target.getBoundingClientRect().top + getScrollY() - offset
    ));
    const stopNavTravel = (cancel = false) => {
      if (navTravel && cancel) window.scrollTo({top:getScrollY(),behavior:'instant'});
      clearTimeout(navIdle); navIdle = 0; navTravel = null;
      navigationRoot.classList.remove('ma-nav-travelling');
    };
    const finishNavTravel = () => {
      if (!navTravel) return;
      const trip = navTravel;
      const y = destinationY(trip.target,trip.offset);
      if (Math.abs(y-getScrollY()) > 3 && trip.corrections < 1) {
        trip.corrections++;
        window.scrollTo({top:y,behavior:'smooth'});
        clearTimeout(navIdle); navIdle=setTimeout(finishNavTravel,1400);
      } else stopNavTravel();
    };
    const travelFromNavbar = (target, offset) => {
      stopNavTravel();
      const to = destinationY(target, offset);
      if (!motionAllowed || prefersReducedMotion.matches || Math.abs(to-getScrollY()) < 2) {
        window.scrollTo({top:to,behavior:'instant'}); return;
      }
      navTravel={target,offset,corrections:0};
      navigationRoot.classList.add('ma-nav-travelling');
      window.scrollTo({top:to,behavior:'smooth'});
      navIdle=setTimeout(finishNavTravel,1400);
    };
    const endManualScroll = () => {
      clearTimeout(manualIdle); manualIdle=0;
      navigationRoot.classList.remove('ma-scroll-busy');
    };
    window.addEventListener('scroll', () => {
      if (navTravel) { clearTimeout(navIdle); navIdle=setTimeout(finishNavTravel,650); }
      if (!motionAllowed || prefersReducedMotion.matches || document.hidden) return;
      if (!navigationRoot.classList.contains('ma-scroll-busy')) navigationRoot.classList.add('ma-scroll-busy');
      clearTimeout(manualIdle); manualIdle=setTimeout(endManualScroll,180);
    },{passive:true});
    // The native scrollend event confirms arrival, rather than guessing from elapsed time.
    window.addEventListener('scrollend', () => {
      if (navTravel && Math.abs(destinationY(navTravel.target,navTravel.offset)-getScrollY())<=3) stopNavTravel();
    },{passive:true});
    // Native wheel, touch and keyboard scrolling stay unmodified.
    window.addEventListener('wheel', () => stopNavTravel(true), {passive:true,capture:true});
    window.addEventListener('touchstart', () => stopNavTravel(true), {passive:true,capture:true});
    window.addEventListener('keydown', event => {
      if (!navTravel || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target instanceof Element && event.target.closest('input,textarea,select,[contenteditable="true"]')) return;
      if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ','Escape'].includes(event.key)) stopNavTravel(true);
    });
    window.addEventListener('pagehide', () => {stopNavTravel();endManualScroll();});
    document.addEventListener('visibilitychange', () => {if(document.hidden){stopNavTravel();endManualScroll();}});

    $$('a[href^="#"]').forEach(
      (link) => {

        link.addEventListener(
          'click',
          (event) => {

            const hash =
              link.getAttribute('href');

            if (
              !hash ||
              hash === '#'
            ) {
              return;
            }

            const target =
              document.getElementById(
                hash.slice(1)
              );

            if (!target) return;

            event.preventDefault();


            /* NAVBAR OFFSET */

            const distanceFromTop =
              target.getBoundingClientRect().top +
              getScrollY();

            const headerOffset =
              target.id === 'intro'
                ? 0
                : (
                  target.id === 'identity'
                    ? 0
                    : 85
                );


            if (nav && nav.contains(link) && link.matches('.panel-btn, .panel-brand')) {
              travelFromNavbar(target, headerOffset);
            } else {
              // Keep non-navbar anchors on their original behaviour.
              stopNavTravel();
              window.scrollTo({
                top: Math.max(0, distanceFromTop - headerOffset),
                behavior: motionAllowed ? 'smooth' : 'auto'
              });
            }


            /* UPDATE URL */

            if (
              window.history &&
              window.history.replaceState
            ) {

              window.history.replaceState(
                null,
                '',
                hash
              );
            }
          }
        );
      }
    );


    /* ======================================================
       09. PERFORMANCE

       Pause animations in inactive browser tabs.
       ====================================================== */

    document.addEventListener(
      'visibilitychange',
      () => {

        document.documentElement.classList.toggle(
          'is-page-hidden',
          document.hidden
        );
      }
    );


    /* ACCESSIBILITY SETTINGS */

    if (
      prefersReducedMotion.addEventListener
    ) {

      prefersReducedMotion.addEventListener(
        'change',
        () => {
          window.location.reload();
        }
      );
    }


    /* ======================================================
       11. GLASS NAVIGATION + DAY / NIGHT MODE
       Navbar only; existing page interactions are preserved.
       ====================================================== */

    const initializeGlassNavigation = () => {
      if (!nav) return;

      const themeStyles = document.createElement('style');
      themeStyles.id = 'althariq-glass-navigation-theme';
      themeStyles.textContent = `
        /* Compact floating wet-glass navigation */
        html .floating-panel {
          --glass-x: 50%;
          --glass-y: 50%;
          width: max-content !important;
          max-width: calc(100% - 106px) !important;
          min-height: 70px !important;
          padding: 8px !important;
          gap: 0 !important;
          overflow: visible !important;
          isolation: isolate;
          background:
            linear-gradient(145deg, rgba(210,220,230,.09), rgba(12,14,18,.045)) padding-box,
            linear-gradient(128deg, rgba(255,255,255,.43), rgba(255,255,255,.075) 48%, rgba(255,255,255,.30)) border-box !important;
          border: 1px solid transparent !important;
          border-radius: 24px !important;
          box-shadow:
            0 12px 32px rgba(0,0,0,.16),
            0 0 20px rgba(255,255,255,.035),
            inset 0 1px 0 rgba(255,255,255,.20),
            inset 0 -1px 0 rgba(255,255,255,.03) !important;
          backdrop-filter: blur(5px) saturate(110%) !important;
          -webkit-backdrop-filter: blur(5px) saturate(110%) !important;
        }
        html .floating-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          z-index: 0;
          background:
            radial-gradient(ellipse 185px 105px at var(--glass-x) var(--glass-y), rgba(255,255,255,.10), transparent 80%),
            linear-gradient(155deg, rgba(255,255,255,.055) 0%, transparent 35%, transparent 62%, rgba(255,255,255,.02) 100%);
          opacity: .9;
          transition: opacity .35s ease;
        }
        html .floating-panel::after {
          content: none !important;
          display: none !important;
        }
        html .floating-panel .panel-brand {
          display: none !important;
        }
        html .floating-panel .panel-menu {
          position: relative;
          z-index: 1;
          display: flex;
          flex: 0 0 auto;
          width: max-content;
          gap: 7px;
          align-items: center;
          justify-content: center;
        }
        html .floating-panel .panel-menu .panel-btn {
          --btn-x: 50%;
          --btn-y: 50%;
          flex: 0 0 auto;
          min-width: 120px !important;
          min-height: 52px !important;
          padding: 11px 16px !important;
          border-radius: 16px !important;
          border: 1px solid rgba(255,255,255,.20) !important;
          color: #e8e8e8 !important;
          background: linear-gradient(150deg, rgba(255,255,255,.025), rgba(255,255,255,.005)) !important;
          text-shadow: 0 1px 12px rgba(255,255,255,.06);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.09), 0 3px 12px rgba(0,0,0,.025) !important;
          transition:
            background .28s ease,
            box-shadow .32s ease,
            border-color .28s ease,
            color .28s ease,
            transform .22s ease !important;
        }
        html .floating-panel .panel-menu .panel-btn:hover,
        html .floating-panel .panel-menu .panel-btn:focus-visible {
          color: #fff !important;
          border-color: rgba(255,255,255,.34) !important;
          background:
            radial-gradient(circle at var(--btn-x) var(--btn-y), rgba(255,255,255,.10), rgba(255,255,255,.035) 53%, rgba(255,255,255,.008)) !important;
          box-shadow:
            0 0 12px rgba(255,255,255,.045),
            0 8px 20px rgba(0,0,0,.10),
            inset 0 1px 0 rgba(255,255,255,.18),
            inset 0 -1px 0 rgba(255,255,255,.05) !important;
        }
        html .floating-panel .panel-menu .panel-btn.panel-btn-active,
        html .floating-panel .panel-menu .panel-btn.panel-btn-active:hover,
        html .floating-panel .panel-menu .panel-btn.panel-btn-active:focus-visible {
          color: #fff !important;
          border-color: rgba(255,255,255,.62) !important;
          background: linear-gradient(145deg, rgba(148,155,166,.42), rgba(85,95,108,.36)) !important;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.36), 0 5px 18px rgba(0,0,0,.12) !important;
        }
        html .panel-theme-toggle {
          position: fixed !important;
          top: 55px;
          left: 0;
          right: auto !important;
          z-index: 1001;
          display: grid;
          place-items: center;
          width: 49px;
          height: 49px;
          padding: 0;
          border-radius: 17px;
          border: 1px solid rgba(255,255,255,.26);
          color: #f3f3f3;
          background: linear-gradient(145deg, rgba(180,188,198,.15), rgba(130,137,148,.07));
          box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 9px 22px rgba(0,0,0,.13);
          backdrop-filter: blur(5px) saturate(110%) !important;
          -webkit-backdrop-filter: blur(5px) saturate(110%) !important;
          transform: translateY(-50%);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: opacity .28s ease, visibility .28s ease, background .28s ease, border-color .28s ease, box-shadow .28s ease, transform .28s ease;
          cursor: pointer;
        }
        html .panel-theme-toggle.is-visible {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }

        html .panel-theme-toggle svg {
          width: 22px;
          height: 22px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
          pointer-events: none;
        }
        html .panel-theme-toggle:hover {
          transform: translateY(-50%) scale(1.07);
          border-color: rgba(255,255,255,.34);
          background: linear-gradient(145deg, rgba(210,218,230,.21), rgba(150,160,175,.095));
          box-shadow: 0 0 12px rgba(255,255,255,.045), 0 8px 20px rgba(0,0,0,.10), inset 0 1px 0 rgba(255,255,255,.18);
        }

        /* Always preserve the original colors of both portraits. */
        html .identity-portrait {
          filter: grayscale(0) drop-shadow(0 18px 30px rgba(0,0,0,.35)) !important;
        }
        html .about-main-photo,
        html .about-hover-photo {
          filter: grayscale(0) drop-shadow(0 12px 20px rgba(0,0,0,.16)) !important;
        }

        /* Day theme: light editorial surfaces throughout the website. */
        html.theme-day { color-scheme: light; }
        html.theme-day body {
          background: #f1f1f1 !important;
          background-image: none !important;
          color: #151515 !important;
        }
        html.theme-day .intro,
        html.theme-day .intro-sticky,
        html.theme-day .identity { background: #f1f1f1 !important; }
        html.theme-day .about-section { background: #ffffff !important; }
        html.theme-day .journey-section { background: #1a1a1a !important; }
        html.theme-day .portfolio-section {
          background: linear-gradient(150deg, #fafafa 0%, #eaeaea 100%) !important;
        }
        html.theme-day .contact-section { background: #f0f0f0 !important; }
        html.theme-day .intro-title,
        html.theme-day .marquee-text {
          background: linear-gradient(180deg, #080808, #333333 80%, #6c6c6c) !important;
          -webkit-background-clip: text !important;
          background-clip: text !important;
          color: transparent !important;
        }
        html.theme-day .intro-welcome { color: #444 !important; }
        html.theme-day .intro-welcome::before,
        html.theme-day .intro-welcome::after { background: rgba(0,0,0,.32) !important; }

        /* Light wet glass navigation */
        html.theme-day .floating-panel {
          background:
            linear-gradient(145deg, rgba(255,255,255,.12), rgba(214,214,214,.05)) padding-box,
            linear-gradient(135deg, rgba(255,255,255,.58), rgba(100,100,100,.13), rgba(255,255,255,.49)) border-box !important;
          box-shadow:
            0 12px 28px rgba(0,0,0,.085),
            0 0 14px rgba(255,255,255,.14),
            inset 0 1px 0 rgba(255,255,255,.52) !important;
        }
        html.theme-day .floating-panel::before {
          background:
            radial-gradient(ellipse 185px 105px at var(--glass-x) var(--glass-y), rgba(255,255,255,.26), transparent 76%),
            linear-gradient(150deg, rgba(255,255,255,.10), transparent 55%);
        }
        html.theme-day .floating-panel .panel-menu .panel-btn {
          border-color: rgba(0,0,0,.10) !important;
          color: #282828 !important;
          background: linear-gradient(145deg, rgba(255,255,255,.075), rgba(230,230,230,.015)) !important;
          text-shadow: none;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.55), 0 5px 14px rgba(0,0,0,.04) !important;
        }
        html.theme-day .floating-panel .panel-menu .panel-btn:hover,
        html.theme-day .floating-panel .panel-menu .panel-btn:focus-visible {
          border-color: rgba(0,0,0,.20) !important;
          color: #070707 !important;
          background: radial-gradient(circle at var(--btn-x) var(--btn-y), rgba(255,255,255,.22), rgba(223,223,223,.06)) !important;
          box-shadow: 0 0 16px rgba(255,255,255,.30), 0 10px 27px rgba(0,0,0,.08), inset 0 1px 0 rgba(255,255,255,.70) !important;
        }
        html.theme-day .floating-panel .panel-menu .panel-btn.panel-btn-active,
        html.theme-day .floating-panel .panel-menu .panel-btn.panel-btn-active:hover,
        html.theme-day .floating-panel .panel-menu .panel-btn.panel-btn-active:focus-visible {
          color: #fff !important;
          border-color: rgba(32,38,47,.50) !important;
          background: linear-gradient(145deg, rgba(68,76,87,.77), rgba(40,46,56,.68)) !important;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.24), 0 5px 16px rgba(0,0,0,.10) !important;
        }
        html.theme-day .panel-theme-toggle {
          color: #181818;
          border-color: rgba(0,0,0,.10);
          background: linear-gradient(145deg, rgba(255,255,255,.22), rgba(224,227,235,.095));
          box-shadow: inset 0 1px 0 rgba(255,255,255,.75), 0 5px 14px rgba(0,0,0,.055);
          backdrop-filter: blur(5px) saturate(110%) !important;
          -webkit-backdrop-filter: blur(5px) saturate(110%) !important;
        }
        html.theme-day .panel-theme-toggle:hover {
          border-color: rgba(0,0,0,.20);
          background: rgba(255,255,255,.22);
          box-shadow: 0 0 16px rgba(255,255,255,.30), 0 10px 27px rgba(0,0,0,.08), inset 0 1px 0 rgba(255,255,255,.70);
        }
        html.theme-day .floating-panel::after {
          content: none !important;
          display: none !important;
        }

        /* About Me: ink on white */
        html.theme-day .about-photo-shell {
          background-color: #fff !important;
          background-image: none !important;
        }
        html.theme-day .about-name,
        html.theme-day .about-right-title { color: #101010 !important; }
        html.theme-day .about-name span { color: #5b5b5b !important; }
        html.theme-day .about-eyebrow,
        html.theme-day .about-role { color: #323232 !important; }
        html.theme-day .about-location,
        html.theme-day .about-copy p,
        html.theme-day .about-signature { color: #545454 !important; }
        html.theme-day .about-copy p:hover { color: #111 !important; }
        html.theme-day .about-right-title em { color: #474747 !important; }
        html.theme-day .eyebrow-line,
        html.theme-day .signature-line { background: rgba(0,0,0,.44) !important; }
        html.theme-day .about-cv-button {
          border-color: rgba(0,0,0,.38) !important;
          color: #111 !important;
          background: rgba(0,0,0,.035) !important;
        }
        html.theme-day .about-cv-button:hover { background: rgba(0,0,0,.095) !important; }
        html.theme-day .cv-arrow { color: #fff !important; background: #111 !important; }

        /* Education & Experience: inverted graphite panel */
        html.theme-day .journey-column-heading h2,
        html.theme-day .journey-column-heading h3,
        html.theme-day .journey-item-title,
        html.theme-day.motion-enhanced .journey-item.is-current .journey-item-title {
          color: #f7f7f7 !important;
        }
        html.theme-day .journey-period { color: #bcbcbc !important; }
        html.theme-day .journey-item-title span,
        html.theme-day .journey-organization { color: #dedede !important; }
        html.theme-day .journey-description { color: #c5c5c5 !important; }
        html.theme-day .journey-description strong { color: #fff !important; }
        html.theme-day .journey-item + .journey-item { border-top-color: rgba(255,255,255,.22) !important; }
        html.theme-day .journey-rail::before {
          background: linear-gradient(to bottom, rgba(255,255,255,.57), rgba(255,255,255,.09)) !important;
        }
        html.theme-day .journey-dot,
        html.theme-day.motion-enhanced .journey-item.is-current .journey-dot {
          background: #f2f2f2 !important;
          box-shadow: 0 0 0 5px rgba(255,255,255,.09) !important;
        }
        html.theme-day .journey-tags span {
          color: #e9e9e9 !important;
          background: rgba(255,255,255,.07) !important;
          border-color: rgba(255,255,255,.22) !important;
        }
        html.theme-day .journey-tags span:hover {
          background: rgba(255,255,255,.14) !important;
        }
        html.theme-day .journey-highlight {
          background: linear-gradient(135deg, #303030, #242424) !important;
          border-color: rgba(255,255,255,.27) !important;
        }
        html.theme-day .journey-highlight-label { color: #c5c5c5 !important; }
        html.theme-day .journey-highlight-value { color: #fff !important; }
        html.theme-day .journey-highlight-value small { color: #d0d0d0 !important; }
        html.theme-day.motion-enhanced .journey-highlight:hover { background: #343434 !important; }
        html.theme-day .journey-scroll { scrollbar-color: rgba(255,255,255,.40) transparent !important; }
        html.theme-day .journey-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,.38) !important; }

        /* Portfolio: graphite ink, fine grey outlines */
        html.theme-day .portfolio-project-name,
        html.theme-day .portfolio-training-card h3,
        html.theme-day .portfolio-tech-card h3 { color: #111 !important; }
        html.theme-day .portfolio-project-subtitle,
        html.theme-day .portfolio-training-provider,
        html.theme-day .portfolio-tech-card > span:last-child { color: #494949 !important; }
        html.theme-day .portfolio-project-description,
        html.theme-day .portfolio-intro-copy { color: #505050 !important; }
        html.theme-day .portfolio-index,
        html.theme-day .portfolio-project-type,
        html.theme-day .portfolio-project-tags span,
        html.theme-day .portfolio-tab,
        html.theme-day .portfolio-tab-icon { color: #343434 !important; }
        html.theme-day .portfolio-tabs {
          background: #e5e5e5 !important;
          border-color: rgba(0,0,0,.16) !important;
        }
        html.theme-day .portfolio-tab:hover { background: rgba(0,0,0,.085) !important; }
        html.theme-day .portfolio-tab.is-active {
          color: #fff !important;
          background: #111 !important;
          border-color: #111 !important;
        }
        html.theme-day .portfolio-tab.is-active .portfolio-tab-icon { color: #fff !important; }
        html.theme-day .portfolio-featured-project,
        html.theme-day .portfolio-training-card,
        html.theme-day .portfolio-tech-card {
          background: linear-gradient(145deg, #fff, #ededed) !important;
          border-color: rgba(0,0,0,.18) !important;
        }
        html.theme-day .portfolio-featured-project:hover,
        html.theme-day .portfolio-training-card:hover,
        html.theme-day .portfolio-tech-card:hover {
          border-color: rgba(0,0,0,.42) !important;
          box-shadow: 0 16px 35px rgba(0,0,0,.10) !important;
        }
        html.theme-day .portfolio-project-tags span,
        html.theme-day .portfolio-project-type { border-color: rgba(0,0,0,.20) !important; }
        html.theme-day .portfolio-tech-symbol {
          color: #242424 !important;
          background: rgba(0,0,0,.045) !important;
          border-color: rgba(0,0,0,.14) !important;
        }
        html.theme-day .portfolio-project-visual {
          background: radial-gradient(circle at center, #292929, #101010 75%) !important;
        }

        /* Contact: clean white contact cards */
        html.theme-day .contact-title,
        html.theme-day .contact-form-heading,
        html.theme-day .contact-social-name { color: #141414 !important; }
        html.theme-day .contact-title em { color: #505050 !important; }
        html.theme-day .contact-eyebrow,
        html.theme-day .contact-description,
        html.theme-day .contact-form-description,
        html.theme-day .contact-form-note,
        html.theme-day .contact-social-detail { color: #575757 !important; }
        html.theme-day .contact-social-heading,
        html.theme-day .contact-form-field label,
        html.theme-day .contact-bottom { color: #424242 !important; }
        html.theme-day .contact-availability {
          color: #242424 !important;
          border-color: rgba(0,0,0,.20) !important;
          background: rgba(0,0,0,.035) !important;
        }
        html.theme-day .contact-availability-dot { background: #444 !important; }
        html.theme-day .contact-social,
        html.theme-day .contact-form-card {
          background: linear-gradient(140deg, #fff, #e9e9e9) !important;
          border-color: rgba(0,0,0,.17) !important;
        }
        html.theme-day .contact-social[href]:hover { border-color: rgba(0,0,0,.43) !important; }
        html.theme-day .contact-social-icon {
          background: rgba(0,0,0,.055) !important;
          border-color: rgba(0,0,0,.15) !important;
          color: #1d1d1d !important;
        }
        html.theme-day .contact-form-field input,
        html.theme-day .contact-form-field textarea {
          background: #f8f8f8 !important;
          color: #161616 !important;
          border-color: rgba(0,0,0,.22) !important;
        }
        html.theme-day .contact-form-field input::placeholder,
        html.theme-day .contact-form-field textarea::placeholder { color: #777 !important; }
        html.theme-day .contact-form-field input:focus,
        html.theme-day .contact-form-field textarea:focus {
          background: #fff !important;
          border-color: #3e3e3e !important;
          box-shadow: 0 0 0 3px rgba(0,0,0,.06) !important;
        }
        html.theme-day .contact-submit {
          color: #fff !important;
          border-color: #111 !important;
          background: #161616 !important;
        }
        html.theme-day .contact-submit-arrow { background: rgba(255,255,255,.13) !important; }
        html.theme-day .contact-bottom { border-top-color: rgba(0,0,0,.18) !important; }
        html.theme-day .contact-bottom a:hover { color: #070707 !important; }

        /* The theme button stays outside the four-button capsule. */
        @media (max-width: 700px) {
          html .floating-panel {
            top: 13px !important;
            left: 10px !important;
            width: calc(100% - 76px) !important;
            max-width: none !important;
            min-height: 57px !important;
            padding: 5px !important;
            border-radius: 19px !important;
            transform: translate3d(0,-20px,0) scale(.98) !important;
          }
          html .floating-panel.is-visible {
            transform: translate3d(0,0,0) scale(1) !important;
          }
          html .floating-panel .panel-menu {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            width: 100%;
            gap: 3px;
          }
          html .floating-panel .panel-menu .panel-btn {
            min-width: 0 !important;
            min-height: 45px !important;
            padding: 6px 2px !important;
            border-radius: 13px !important;
            font-size: clamp(9px, 2.4vw, 12px) !important;
          }
          html .panel-theme-toggle {
            width: 43px;
            height: 43px;
            border-radius: 14px;
          }
        }
        @media (max-width: 390px) {
          html .floating-panel .panel-menu .panel-btn {
            font-size: 9px !important;
            letter-spacing: -.02em;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          html .floating-panel .panel-menu .panel-btn,
          html .panel-theme-toggle { transition: none !important; }
        }


        /* ====================================================
           UNIFIED MONOCHROME THEME
           Night: all sections dark. Day: all sections light.
           Existing sizing, movement and glass navigation remain.
           ==================================================== */

        html:not(.theme-day) {
          background: #0b0b0b !important;
          color-scheme: dark;
        }
        html:not(.theme-day) body,
        html:not(.theme-day) .intro,
        html:not(.theme-day) .intro-sticky,
        html:not(.theme-day) .identity,
        html:not(.theme-day) .about-section,
        html:not(.theme-day) .journey-section,
        html:not(.theme-day) .portfolio-section,
        html:not(.theme-day) .contact-section {
          background: #0b0b0b !important;
          background-image: none !important;
          color: #f5f5f5 !important;
        }
        html:not(.theme-day) .about-photo-shell {
          background-color: #0b0b0b !important;
          background-image: none !important;
        }

        /* Night timeline: white lettering on dark ground. */
        html:not(.theme-day) .journey-column-heading h2,
        html:not(.theme-day) .journey-column-heading h3,
        html:not(.theme-day) .journey-item-title,
        html:not(.theme-day).motion-enhanced .journey-item.is-current .journey-item-title,
        html:not(.theme-day) .journey-description strong {
          color: #f5f5f5 !important;
        }
        html:not(.theme-day) .journey-period,
        html:not(.theme-day) .journey-item-title span,
        html:not(.theme-day) .journey-organization,
        html:not(.theme-day) .journey-description,
        html:not(.theme-day) .journey-highlight-label {
          color: #bdbdbd !important;
        }
        html:not(.theme-day) .journey-item + .journey-item {
          border-top-color: rgba(255,255,255,.17) !important;
        }
        html:not(.theme-day) .journey-rail::before {
          background: linear-gradient(to bottom, rgba(255,255,255,.48), rgba(255,255,255,.06)) !important;
        }
        html:not(.theme-day) .journey-dot,
        html:not(.theme-day).motion-enhanced .journey-item.is-current .journey-dot {
          background: #f1f1f1 !important;
          box-shadow: 0 0 0 5px rgba(255,255,255,.09) !important;
        }
        html:not(.theme-day) .journey-tags span {
          color: #e2e2e2 !important;
          background: rgba(255,255,255,.055) !important;
          border-color: rgba(255,255,255,.23) !important;
        }
        html:not(.theme-day) .journey-tags span:hover {
          background: rgba(255,255,255,.12) !important;
          border-color: rgba(255,255,255,.44) !important;
        }
        html:not(.theme-day) .journey-highlight {
          background: #171717 !important;
          border-color: rgba(255,255,255,.24) !important;
        }
        html:not(.theme-day) .journey-highlight-value,
        html:not(.theme-day) .journey-highlight-value small {
          color: #f2f2f2 !important;
        }
        html:not(.theme-day).motion-enhanced .journey-highlight:hover {
          background: #202020 !important;
        }
        html:not(.theme-day) .journey-scroll {
          scrollbar-color: rgba(220,220,220,.43) transparent !important;
        }
        html:not(.theme-day) .journey-scroll::-webkit-scrollbar-thumb {
          background: rgba(220,220,220,.43) !important;
        }
        html:not(.theme-day) .portfolio-featured-project,
        html:not(.theme-day) .portfolio-training-card,
        html:not(.theme-day) .portfolio-tech-card,
        html:not(.theme-day) .contact-social,
        html:not(.theme-day) .contact-form-card {
          background: #171717 !important;
          border-color: rgba(255,255,255,.19) !important;
        }
        html:not(.theme-day) .portfolio-tabs {
          background: #161616 !important;
        }
        html:not(.theme-day) .contact-form-field input,
        html:not(.theme-day) .contact-form-field textarea {
          background: #111 !important;
          color: #f5f5f5 !important;
        }

        /* Day surfaces: the same ivory-grey across all sections. */
        html.theme-day {
          background: #f5f5f5 !important;
          color-scheme: light;
        }
        html.theme-day body,
        html.theme-day .intro,
        html.theme-day .intro-sticky,
        html.theme-day .identity,
        html.theme-day .about-section,
        html.theme-day .journey-section,
        html.theme-day .portfolio-section,
        html.theme-day .contact-section {
          background: #f5f5f5 !important;
          background-image: none !important;
          color: #151515 !important;
        }
        html.theme-day .about-photo-shell {
          background-color: #f5f5f5 !important;
          background-image: none !important;
        }

        /* Day timeline: graphite lettering on light ground. */
        html.theme-day .journey-column-heading h2,
        html.theme-day .journey-column-heading h3,
        html.theme-day .journey-item-title,
        html.theme-day.motion-enhanced .journey-item.is-current .journey-item-title,
        html.theme-day .journey-description strong {
          color: #141414 !important;
        }
        html.theme-day .journey-period,
        html.theme-day .journey-item-title span,
        html.theme-day .journey-organization,
        html.theme-day .journey-description,
        html.theme-day .journey-highlight-label {
          color: #515151 !important;
        }
        html.theme-day .journey-item + .journey-item {
          border-top-color: rgba(0,0,0,.15) !important;
        }
        html.theme-day .journey-rail::before {
          background: linear-gradient(to bottom, rgba(0,0,0,.42), rgba(0,0,0,.05)) !important;
        }
        html.theme-day .journey-dot,
        html.theme-day.motion-enhanced .journey-item.is-current .journey-dot {
          background: #272727 !important;
          box-shadow: 0 0 0 5px rgba(0,0,0,.075) !important;
        }
        html.theme-day .journey-tags span {
          color: #303030 !important;
          background: rgba(0,0,0,.035) !important;
          border-color: rgba(0,0,0,.17) !important;
        }
        html.theme-day .journey-tags span:hover {
          background: rgba(0,0,0,.085) !important;
          border-color: rgba(0,0,0,.37) !important;
        }
        html.theme-day .journey-highlight {
          background: #fff !important;
          border-color: rgba(0,0,0,.19) !important;
        }
        html.theme-day .journey-highlight-value,
        html.theme-day .journey-highlight-value small {
          color: #141414 !important;
        }
        html.theme-day.motion-enhanced .journey-highlight:hover {
          background: #ededed !important;
        }
        html.theme-day .journey-scroll {
          scrollbar-color: rgba(65,65,65,.4) transparent !important;
        }
        html.theme-day .journey-scroll::-webkit-scrollbar-thumb {
          background: rgba(65,65,65,.4) !important;
        }

        /* Day: portfolio, project labels and contact stay readable. */
        html.theme-day .portfolio-title,
        html.theme-day .portfolio-project-name,
        html.theme-day .portfolio-training-card h3,
        html.theme-day .portfolio-tech-card h3,
        html.theme-day .contact-title,
        html.theme-day .contact-form-heading,
        html.theme-day .contact-social-name,
        html.theme-day .contact-form-field label {
          color: #141414 !important;
        }
        html.theme-day .portfolio-title em,
        html.theme-day .contact-title em {
          color: #424242 !important;
          -webkit-text-fill-color: #424242 !important;
        }
        html.theme-day .portfolio-eyebrow,
        html.theme-day .portfolio-intro-copy,
        html.theme-day .portfolio-project-subtitle,
        html.theme-day .portfolio-project-description,
        html.theme-day .portfolio-training-provider,
        html.theme-day .portfolio-training-provider-alt,
        html.theme-day .portfolio-tech-card > span:last-child,
        html.theme-day .contact-eyebrow,
        html.theme-day .contact-description,
        html.theme-day .contact-form-description,
        html.theme-day .contact-form-note,
        html.theme-day .contact-social-heading,
        html.theme-day .contact-social-detail,
        html.theme-day .contact-bottom,
        html.theme-day .contact-form-status {
          color: #505050 !important;
        }
        html.theme-day .portfolio-eyebrow-line,
        html.theme-day .contact-eyebrow::before {
          background: rgba(0,0,0,.38) !important;
        }
        html.theme-day .portfolio-index,
        html.theme-day .portfolio-project-type,
        html.theme-day .portfolio-project-tags span {
          color: #333 !important;
        }
        html.theme-day .portfolio-training-number {
          color: rgba(0,0,0,.10) !important;
        }
        html.theme-day .portfolio-featured-project,
        html.theme-day .portfolio-training-card,
        html.theme-day .portfolio-tech-card,
        html.theme-day .contact-social,
        html.theme-day .contact-form-card {
          background: #fff !important;
          border-color: rgba(0,0,0,.17) !important;
        }
        html.theme-day .portfolio-tabs {
          background: #e7e7e7 !important;
        }
        html.theme-day .portfolio-tab.is-active {
          color: #fff !important;
          background: #242424 !important;
          border-color: #242424 !important;
        }
        html.theme-day .portfolio-tab.is-active .portfolio-tab-icon {
          color: #fff !important;
        }
        html.theme-day .portfolio-project-tags span,
        html.theme-day .portfolio-project-type {
          background: rgba(0,0,0,.025) !important;
        }
        html.theme-day .portfolio-tech-symbol,
        html.theme-day .contact-social-icon {
          background: #f2f2f2 !important;
          border-color: rgba(0,0,0,.16) !important;
          color: #242424 !important;
        }
        html.theme-day .portfolio-project-visual {
          background: linear-gradient(140deg, #f2f2f2, #e1e1e1) !important;
        }
        html.theme-day .portfolio-project-grid {
          background-image:
            linear-gradient(rgba(0,0,0,.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,.06) 1px, transparent 1px) !important;
        }
        html.theme-day .portfolio-intersection {
          border-color: rgba(0,0,0,.28) !important;
        }
        html.theme-day .portfolio-road {
          background: rgba(0,0,0,.17) !important;
        }
        html.theme-day .portfolio-visual-top,
        html.theme-day .portfolio-visual-bottom {
          color: #414141 !important;
        }
        html.theme-day .contact-form-field input,
        html.theme-day .contact-form-field textarea {
          background: #f7f7f7 !important;
          border-color: rgba(0,0,0,.2) !important;
          color: #151515 !important;
        }
        html.theme-day .contact-form-status.is-error { color: #a32635 !important; }
        html.theme-day .contact-form-status.is-success { color: #23643a !important; }
        html.theme-day .contact-submit {
          color: #fff !important;
          background: #242424 !important;
          border-color: #242424 !important;
        }
        html.theme-day .contact-submit-arrow {
          background: rgba(255,255,255,.15) !important;
        }
        html.theme-day .contact-availability {
          background: #fff !important;
          border-color: rgba(0,0,0,.2) !important;
          color: #333 !important;
        }
        html.theme-day .contact-bottom {
          border-top-color: rgba(0,0,0,.2) !important;
        }
      `;
      document.head.appendChild(themeStyles);

      const themeToggle = document.createElement('button');
      themeToggle.className = 'panel-theme-toggle';
      themeToggle.type = 'button';
      document.body.appendChild(themeToggle);

      // Navbar rim only: keep a fixed ring mask and rotate a pre-painted gradient.
      // This avoids repainting an animated conic-gradient angle on every scroll frame.
      const attachLiveRim = (host) => {
        const rim = document.createElement('span');
        rim.className = 'ma-live-rim';
        rim.setAttribute('aria-hidden', 'true');
        const rotor = document.createElement('span');
        rotor.className = 'ma-live-rim-rotor';
        rim.appendChild(rotor);
        host.appendChild(rim);
        host.classList.add('ma-live-rim-ready');
        return rim;
      };
      attachLiveRim(nav);
      nav.querySelectorAll('.panel-menu .panel-btn').forEach(attachLiveRim);
      const themeLiveRim = attachLiveRim(themeToggle);


      // The toggle lives outside the blurred navbar so its glass
      // samples the actual page instead of the navbar's backdrop root.
      const syncThemeToggle = () => {
        const rect = nav.getBoundingClientRect();
        const mobile = window.innerWidth <= 700;
        const buttonWidth = mobile ? 43 : 49;
        const gap = mobile ? 12 : 16;
        const left = Math.max(8, Math.min(
          window.innerWidth - buttonWidth - 8,
          rect.right + gap
        ));
        themeToggle.style.left = `${left.toFixed(2)}px`;
        themeToggle.style.top = `${(rect.top + rect.height / 2).toFixed(2)}px`;
        themeToggle.classList.toggle('is-visible',
          nav.classList.contains('is-visible')
        );
      };

      let themeSyncFrame = 0;
      const queueThemeSync = () => {
        if(themeSyncFrame) return;
        themeSyncFrame=requestAnimationFrame(()=>{themeSyncFrame=0;syncThemeToggle();});
      };
      let navVisible = nav.classList.contains('is-visible');
      new MutationObserver(() => {
        const visible = nav.classList.contains('is-visible');
        if(visible !== navVisible){navVisible=visible;queueThemeSync();}
      }).observe(nav,{attributes:true,attributeFilter:['class']});
      if('ResizeObserver' in window) new ResizeObserver(queueThemeSync).observe(nav);
      nav.addEventListener('transitionend',e=>{if(e.target===nav && e.propertyName==='transform')queueThemeSync();});
      window.addEventListener('resize', queueThemeSync, { passive: true });
      syncThemeToggle();

      const sunIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42 1.42"></path></svg>';
      const moonIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 13.2A8.6 8.6 0 0 1 10.8 3.5a8.7 8.7 0 1 0 9.7 9.7Z"></path></svg>';

      const setTheme = (theme, save = false) => {
        const isDay = theme === 'day';
        document.documentElement.classList.toggle('theme-day', isDay);
        document.documentElement.style.colorScheme = isDay ? 'light' : 'dark';
        themeToggle.innerHTML = isDay ? moonIcon : sunIcon;
        themeToggle.appendChild(themeLiveRim);
        themeToggle.setAttribute('aria-label', isDay ? 'Aktifkan mode malam' : 'Aktifkan mode siang');
        themeToggle.setAttribute('aria-pressed', String(isDay));
        themeToggle.title = isDay ? 'Mode malam' : 'Mode siang';
        if (save) {
          try { window.localStorage.setItem('althariq-theme', theme); } catch (_) {}
        }
      };

      let savedTheme = 'night';
      try {
        savedTheme = window.localStorage.getItem('althariq-theme') === 'day' ? 'day' : 'night';
      } catch (_) {}
      setTheme(savedTheme);

      themeToggle.addEventListener('click', () => {
        setTheme(document.documentElement.classList.contains('theme-day') ? 'night' : 'day', true);
      });


    };

    initializeGlassNavigation();

    /* ======================================================
       10. INITIALIZE
       ====================================================== */

    updateLiveMotion();
    if (nav) window.dispatchEvent(new Event('resize'));

  };


  /* START AFTER HTML IS READY */

  if (
    document.readyState === 'loading'
  ) {

    document.addEventListener(
      'DOMContentLoaded',
      start,
      { once: true }
    );

  } else {

    start();
  }

})();












/* ==========================================================
   MODULE 12 — COSMIC CINEMATIC MOTION
   GLOBAL BACKGROUND EDITION

   - One cosmic background across all six pages
   - Original natural star distribution
   - Original crystal-shaped stars
   - Original meteor animation
   - Smooth cursor interaction
   - Interactive click particles
   - Pure black Night Mode
   - Original clouds Day Mode
   - Responsive dual canvas
   - Performance optimization
   ========================================================== */

(() => {

  'use strict';


  /* ========================================================
     12.01 — GLOBAL BACKGROUND INITIALIZATION
     ======================================================== */

  const initializeCosmos = () => {

    const root = document.documentElement;

    const intro = document.querySelector('#intro');

    const originalStage = intro?.querySelector('.intro-sticky');

    if (
      !originalStage ||
      document.getElementById('althariq-cosmos') ||
      document.getElementById('globalCosmic149')
    ) return;


    const stage = document.createElement('div');

    stage.id = 'globalCosmic149';

    stage.setAttribute('aria-hidden', 'true');

    document.body.prepend(stage);


    /* ======================================================
       12.02 — ORIGINAL DAY MODE CLOUDS
       ====================================================== */

    const cloudBack = document.createElement('div');

    cloudBack.className =
      'cosmic149-cloud cosmic149-cloud-back';

    const cloudFront = document.createElement('div');

    cloudFront.className =
      'cosmic149-cloud cosmic149-cloud-front';

    stage.append(cloudBack, cloudFront);


    // Pre-softened day clouds: horizontal CSS drift, two smooth vertical depths.
    let cloudFrame=0, cloudPosition=0, cloudTarget=0, cloudTime=0;
    let cloudHeight=window.innerHeight||800, cloudMax=1, cloudGeometryDirty=true;
    const readCloudTarget=()=>{
      if(cloudGeometryDirty){
        cloudHeight=window.innerHeight||800;
        cloudMax=Math.max(1,document.documentElement.scrollHeight-cloudHeight);
        cloudGeometryDirty=false;
      }
      cloudTarget=Math.max(0,window.scrollY||0);
    };
    const paintCloudScroll=now=>{
      cloudFrame=0;
      if(!root.classList.contains('theme-day')||document.hidden||reducedMotion.matches){cloudTime=0;return;}
      const dt=cloudTime?Math.min((now-cloudTime)/1000,.05):1/60;
      cloudTime=now;
      cloudPosition+=(cloudTarget-cloudPosition)*(1-Math.exp(-11*dt));
      if(Math.abs(cloudTarget-cloudPosition)<.04)cloudPosition=cloudTarget;
      const period=cloudHeight*1.3;
      stage.style.setProperty('--cloud-back-y',`${(-(cloudPosition*.16%period)).toFixed(2)}px`);
      stage.style.setProperty('--cloud-front-y',`${(-(cloudPosition*.32%period)).toFixed(2)}px`);
      if(cloudPosition!==cloudTarget)cloudFrame=requestAnimationFrame(paintCloudScroll);else cloudTime=0;
    };
    const queueCloudScroll=()=>{
      if(!root.classList.contains('theme-day')||document.hidden||reducedMotion.matches)return;
      readCloudTarget();
      if(!cloudFrame)cloudFrame=requestAnimationFrame(paintCloudScroll);
    };
    const syncOriginalClouds=()=>{
      if(cloudFrame)cancelAnimationFrame(cloudFrame);
      cloudFrame=0;cloudTime=0;cloudGeometryDirty=true;
      if(!root.classList.contains('theme-day'))return;
      readCloudTarget();cloudPosition=cloudTarget;queueCloudScroll();
    };
    if('ResizeObserver' in window){
      const cloudResize=new ResizeObserver(()=>{cloudGeometryDirty=true;queueCloudScroll();});
      cloudResize.observe(document.body);
    }

    /* ======================================================
       12.03 — ACCESSIBILITY PREFERENCES
       ====================================================== */

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const precisePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    );


    /* ======================================================
       12.04 — ORIGINAL COSMIC LAYERS
       ====================================================== */

    const canvas = document.createElement('canvas');

    canvas.id = 'althariq-cosmos';

    canvas.setAttribute('aria-hidden', 'true');


    const nebula = document.createElement('div');

    nebula.id = 'althariq-cosmos-nebula';

    nebula.setAttribute('aria-hidden', 'true');


    const starCanvas = document.createElement('canvas');

    starCanvas.id = 'althariq-cosmos-stars';

    starCanvas.setAttribute('aria-hidden', 'true');


    stage.prepend(nebula, starCanvas, canvas);


    const ctx = canvas.getContext('2d', {

      alpha: true

    });


    const starCtx = starCanvas.getContext('2d', {

      alpha: true

    });


    if (!ctx || !starCtx) {

      stage.remove();

      return;

    }


    root.classList.add('cosmic149-global-ready');

    syncOriginalClouds();


    /* ======================================================
       12.05 — ORIGINAL INTRO AND REVEAL ANIMATIONS
       ====================================================== */

    const styles = document.createElement('style');

    styles.id = 'althariq-cosmos-styles';

    styles.textContent = `

      #intro .intro-sticky {

        isolation: isolate !important;

        overflow: hidden !important;

      }


      #intro .intro-sticky > .intro-motion {

        position: relative !important;

        z-index: 3 !important;

      }


      html.cosmic-ready #intro .intro-welcome {

        animation:

          althariq-cosmic-intro-kicker
          1.1s cubic-bezier(.2,.85,.2,1)
          both !important;

      }


      html.cosmic-ready #intro .intro-title {

        animation:

          althariq-cosmic-intro-title
          1.65s cubic-bezier(.16,1,.3,1)
          .18s both !important;

        transform-origin: center center;

        will-change: opacity, filter;

      }


      @keyframes althariq-cosmic-intro-kicker {

        0% {

          opacity: 0;

          translate: 0 18px;

          letter-spacing: .56em;

          filter: blur(8px);

        }

        100% {

          opacity: 1;

          translate: 0 0;

          letter-spacing: inherit;

          filter: blur(0);

        }

      }


      @keyframes althariq-cosmic-intro-title {

        0% {

          opacity: 0;

          translate: 0 70px;

          scale: .93;

          filter: blur(26px) brightness(1.45);

        }

        48% {

          opacity: .85;

          filter: blur(3px) brightness(1.18);

        }

        100% {

          opacity: 1;

          translate: 0 0;

          scale: 1;

          filter: blur(0) brightness(1);

        }

      }


      html.cosmic-ready .cosmic-reveal {

        opacity: 0;

        translate: 0 32px;

        filter: blur(8px);

        transition:

          opacity .88s cubic-bezier(.2,.9,.25,1),

          translate 1.05s cubic-bezier(.16,1,.3,1),

          filter .95s ease;

        transition-delay:

          var(--cosmic-delay, 0ms);

      }


      html.cosmic-ready
      .cosmic-reveal.cosmic-shown {

        opacity: 1;

        translate: 0 0;

        filter: blur(0);

      }


      html.cosmic-ready
      .cosmic-reveal.cosmic-shown:hover {

        transition-delay: 0ms;

      }


      @media (max-width: 700px) {

        html.cosmic-ready .cosmic-reveal {

          translate: 0 20px;

        }

      }


      @media (prefers-reduced-motion: reduce) {

        html.cosmic-ready #intro .intro-title,

        html.cosmic-ready #intro .intro-welcome {

          animation: none !important;

        }

        html.cosmic-ready .cosmic-reveal,

        html.cosmic-ready
        .cosmic-reveal.cosmic-shown {

          opacity: 1 !important;

          translate: none !important;

          filter: none !important;

          transition: none !important;

        }

      }

    `;


    document.head.appendChild(styles);


    const revealSelectors = [

      '#portfolio .portfolio-heading-row',

      '#portfolio .portfolio-featured-project',

      '#portfolio .portfolio-training-card',

      '#portfolio .portfolio-tech-card',


    ];


    const reveals = [

      ...document.querySelectorAll(
        revealSelectors.join(',')
      )

    ];


    if (
      !reducedMotion.matches &&
      'IntersectionObserver' in window
    ) {

      const observer = new IntersectionObserver(

        entries => {

          entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            entry.target.classList.add('cosmic-shown');

            observer.unobserve(entry.target);

          });

        },

        {

          threshold: .08,

          rootMargin: '0px 0px -5% 0px'

        }

      );


      reveals.forEach((element, index) => {

        element.classList.add('cosmic-reveal');

        element.style.setProperty(

          '--cosmic-delay',

          `${(index % 3) * 85}ms`

        );

        observer.observe(element);

      });

    }


    root.classList.add('cosmic-ready');


    /* ======================================================
       12.06 — GLOBAL CANVAS STATE
       ====================================================== */

    const TAU = Math.PI * 2;

    const STAR_INTERVAL = 1000 / 30;

    const MAX_METEORS = 4;

    const spriteCache = new Map();


    let width = 1;

    let height = 1;

    let dpr = 1;

    // Independent high-resolution star canvas; meteor resolution is unchanged.
    let starDpr = 1;


    let stars = [];

    let meteors = [];

    let sparks = [];


    let pointerX = 0;

    let pointerY = 0;

    let targetX = 0;

    let targetY = 0;


    let frame = 0;

    let lastTime = 0;

    let nextMeteor = 0;

    let pendingMeteor = null;

    let resizeTimer = 0;

    let animationTime = 0;

    let lastStarFrame = -Infinity;

    let scrollPosition = window.scrollY || 0;

    let introVisible = true;

    let currentTheme = root.classList.contains('theme-day');


    const random = (a, b) =>

      a + Math.random() * (b - a);


    const clamp = (value, min = 0, max = 1) =>

      Math.min(max, Math.max(min, value));


    const smoothstep = value => {

      const t = clamp(value);

      return t * t * (3 - 2 * t);

    };


    /* ======================================================
       12.07 — ORIGINAL STAR SIZE AND COMPOSITION
       ====================================================== */

    const makeStar = kind => {

      let size;

      let brightness;

      let frequency;

      let type;

      let twinkleBoost;


      if (kind === 'large') {

        size = random(1.2, 1.9);

        brightness = random(.62, .92);

        frequency = random(.00022, .00042);

        type = Math.random() < .68
          ? 'radiant'
          : 'crystal';

        twinkleBoost = random(1.10, 1.24);

      }

      else if (kind === 'medium') {

        size = random(.74, 1.18);

        brightness = random(.36, .72);

        frequency = random(.00026, .00056);

        type = Math.random() < .30
          ? 'radiant'
          : 'crystal';

        twinkleBoost = random(1.08, 1.20);

      }

      else {

        size = random(.18, .62);

        brightness = random(.18, .52);

        frequency = random(.00032, .00082);

        type = Math.random() < .10
          ? 'crystal'
          : 'point';

        twinkleBoost = random(1.12, 1.28);

      }


      return {

        x: 0,

        y: 0,

        px: 0,

        py: 0,

        size,

        brightness,

        frequency,

        type,

        kind,

        twinkleBoost,

        phase: random(0, TAU),

        secondaryPhase: random(0, TAU),

        shimmerPhase: random(0, TAU),

        depth: random(.16, 1),

        rotation: random(-.12, .12),

        daySprite: null,

        nightSprite: null

      };

    };


    /* ======================================================
       12.08 — NATURAL STAR DISTRIBUTION
       ====================================================== */

    const createNaturalField = totalCount => {

      const largeCount = Math.max(
        8,
        Math.round(totalCount * .022)
      );

      const mediumCount = Math.max(
        46,
        Math.round(totalCount * .16)
      );

      const smallCount =
        totalCount - largeCount - mediumCount;


      const pool = [

        ...Array.from(
          { length: largeCount },
          () => makeStar('large')
        ),

        ...Array.from(
          { length: mediumCount },
          () => makeStar('medium')
        ),

        ...Array.from(
          { length: smallCount },
          () => makeStar('small')
        )

      ];


      const clusters = Array.from(

        {

          length: Math.max(

            6,

            Math.min(
              11,
              Math.round(totalCount / 130)
            )

          )

        },

        () => ({

          x: random(.06, .94),

          y: random(.06, .94),

          rx: random(.06, .16),

          ry: random(.05, .15)

        })

      );


      const cellSize = 48;

      const spatialGrid = new Map();

      const placed = [];


      const gridKey = (x, y) => `${x}:${y}`;


      const insertStar = star => {

        const gx = Math.floor(star.px / cellSize);

        const gy = Math.floor(star.py / cellSize);

        const key = gridKey(gx, gy);


        if (!spatialGrid.has(key)) {

          spatialGrid.set(key, []);

        }

        spatialGrid.get(key).push(star);

      };


      const sampleCandidate = star => {

        const clusterChance =

          star.kind === 'small'
            ? .44
            : star.kind === 'medium'
              ? .26
              : .15;


        if (Math.random() < clusterChance) {

          const cluster = clusters[

            Math.floor(Math.random() * clusters.length)

          ];

          const angle = random(0, TAU);

          const radius = Math.sqrt(Math.random());


          const x =

            cluster.x +

            Math.cos(angle) * radius * cluster.rx;


          const y =

            cluster.y +

            Math.sin(angle) * radius * cluster.ry;


          if (
            x > .01 &&
            x < .99 &&
            y > .02 &&
            y < .98
          ) {

            return {

              x,

              y,

              px: x * width,

              py: y * height

            };

          }

        }


        const x = random(.01, .99);

        const y = random(.02, .98);


        return {

          x,

          y,

          px: x * width,

          py: y * height

        };

      };


      pool.forEach(star => {

        const attempts =

          star.kind === 'small' ? 10 : 28;


        const minSpacing =

          star.kind === 'large'
            ? 24
            : star.kind === 'medium'
              ? 11
              : 2.8;


        let best = null;

        let bestScore = -Infinity;


        for (let attempt = 0; attempt < attempts; attempt++) {

          const candidate = sampleCandidate(star);

          const gx = Math.floor(candidate.px / cellSize);

          const gy = Math.floor(candidate.py / cellSize);


          let nearest = Infinity;

          let nearestSame = Infinity;

          let nearestLarge = Infinity;

          let tooClose = false;


          for (
            let dx = -1;
            dx <= 1 && !tooClose;
            dx++
          ) {

            for (
              let dy = -1;
              dy <= 1 && !tooClose;
              dy++
            ) {

              const bucket = spatialGrid.get(

                gridKey(gx + dx, gy + dy)

              );


              if (!bucket) continue;


              for (const other of bucket) {

                const deltaX = candidate.px - other.px;

                const deltaY = candidate.py - other.py;


                const distanceSquared =

                  deltaX * deltaX + deltaY * deltaY;


                let required = minSpacing;


                if (
                  star.kind === 'small' &&
                  other.kind === 'small'
                ) {

                  required = 1.5;

                }


                if (
                  star.kind === 'small' &&
                  other.kind === 'medium'
                ) {

                  required = 4.2;

                }


                if (distanceSquared < required * required) {

                  tooClose = true;

                  break;

                }


                nearest = Math.min(
                  nearest,
                  distanceSquared
                );


                if (other.kind === star.kind) {

                  nearestSame = Math.min(
                    nearestSame,
                    distanceSquared
                  );

                }


                if (other.kind === 'large') {

                  nearestLarge = Math.min(
                    nearestLarge,
                    distanceSquared
                  );

                }

              }

            }

          }


          if (tooClose) continue;


          const centerX = (candidate.x - .5) / .26;

          const centerY = (candidate.y - .54) / .17;

          const titleField =

            centerX * centerX + centerY * centerY;


          let score =

            Math.min(Math.sqrt(nearest) / 16, 1.15) +

            Math.min(Math.sqrt(nearestSame) / 13, 1);


          if (star.kind === 'large') {

            score += Math.min(

              Math.sqrt(nearestLarge) / 32,

              1.35

            );

            if (titleField < 1.05) {

              score -= 1.25;

            }

          }

          else if (star.kind === 'medium') {

            if (titleField < .88) {

              score -= .18;

            }

          }

          else {

            if (titleField < .45) {

              score -= .06;

            }

          }


          score += random(

            0,

            star.kind === 'small' ? .9 : .24

          );


          if (score > bestScore) {

            bestScore = score;

            best = candidate;

          }

        }


        if (!best) {

          best = sampleCandidate(star);

        }


        star.x = best.x;

        star.y = best.y;

        star.px = best.px;

        star.py = best.py;


        placed.push(star);

        insertStar(star);

      });


      return placed;

    };


    /* ======================================================
       12.09 — ORIGINAL CRYSTAL STAR SHAPE
       ====================================================== */

    const drawCrystal = (

      context,

      x,

      y,

      horizontal,

      vertical,

      inner,

      rotation = 0

    ) => {

      context.save();

      context.translate(x, y);

      context.rotate(rotation);

      context.beginPath();

      context.moveTo(0, -vertical);

      context.lineTo(inner, -inner);

      context.lineTo(horizontal, 0);

      context.lineTo(inner, inner);

      context.lineTo(0, vertical);

      context.lineTo(-inner, inner);

      context.lineTo(-horizontal, 0);

      context.lineTo(-inner, -inner);

      context.closePath();

      context.fill();

      context.restore();

    };


    /* ======================================================
       12.10 — PERFORMANCE OPTIMIZED STAR SPRITES
       ====================================================== */

    const createStarSprite = (star, isDay) => {

      const sizeBucket = Math.max(

        .05,

        Math.round(star.size * 20) / 20

      );


      const rotationBucket =

        Math.round(star.rotation * 20) / 20;


      const key = [

        isDay ? 'day' : 'night',

        star.kind,

        star.type,

        sizeBucket,

        rotationBucket,

        starDpr

      ].join(':');


      if (spriteCache.has(key)) {

        return spriteCache.get(key);

      }


      const sprite = document.createElement('canvas');


      const spriteSize =

        star.kind === 'large'
          ? 42
          : star.kind === 'medium'
            ? 28
            : 12;


      sprite.width = Math.ceil(spriteSize * starDpr);

      sprite.height = Math.ceil(spriteSize * starDpr);


      const sctx = sprite.getContext('2d');

      if (!sctx) return null;


      sctx.setTransform(sprite.width / spriteSize, 0, 0, sprite.height / spriteSize, 0, 0);


      const center = spriteSize / 2;

      const size = sizeBucket;

      const color = isDay
        ? '74,83,99'
        : '250,252,255';


      sctx.fillStyle = `rgb(${color})`;

      sctx.strokeStyle = `rgba(${color},.76)`;


      sctx.shadowColor = isDay

        ? 'rgba(67,79,98,.24)'

        : 'rgba(209,224,255,.48)';


      if (
        star.kind === 'small' &&
        star.type === 'point'
      ) {

        sctx.shadowBlur = 0;

        sctx.beginPath();

        sctx.arc(center, center, size, 0, TAU);

        sctx.fill();

      }

      else if (star.kind === 'small') {

        sctx.shadowBlur = isDay ? .5 : 1.5;


        drawCrystal(

          sctx,

          center,

          center,

          size * 1.35,

          size * 1.9,

          size * .16,

          rotationBucket

        );

      }

      else if (star.kind === 'medium') {

        const radiant = star.type === 'radiant';


        sctx.shadowBlur = isDay

          ? radiant ? 2.1 : 1.1

          : radiant ? 4.2 : 2.35;


        drawCrystal(

          sctx,

          center,

          center,

          size * (radiant ? 1.85 : 1.58),

          size * (radiant ? 2.55 : 2.22),

          size * .19,

          rotationBucket

        );


        sctx.shadowBlur = 0;


        if (radiant) {

          sctx.lineWidth = .45;

          sctx.beginPath();

          sctx.moveTo(center - size * 3, center);

          sctx.lineTo(center + size * 3, center);

          sctx.moveTo(center, center - size * 3.8);

          sctx.lineTo(center, center + size * 3.8);

          sctx.stroke();

        }

      }

      else {

        sctx.shadowBlur = isDay ? 3.6 : 7;


        drawCrystal(

          sctx,

          center,

          center,

          size * 2.22,

          size * 3.05,

          size * .23,

          rotationBucket

        );


        sctx.shadowBlur = 0;

        sctx.lineWidth = .55;

        sctx.beginPath();

        sctx.moveTo(center - size * 3.5, center);

        sctx.lineTo(center + size * 3.5, center);

        sctx.moveTo(center, center - size * 4.35);

        sctx.lineTo(center, center + size * 4.35);

        sctx.stroke();

      }


      const result = {

        image: sprite,

        size: spriteSize

      };


      spriteCache.set(key, result);


      return result;

    };


    // Small distant stars use cached raster layers; near stars twinkle individually.
    let staticStarLayers = [];
    let animatedStars = [];
    const starOverscan = 44;
    const prepareSprites = () => {

      stars.forEach(star => {

        // Day mode hides this canvas; no unused day sprite allocation.

        star.nightSprite = createStarSprite(star, false);

      });

    };


    const rebuildStarLayers = () => {
      const span = height + starOverscan * 2;
      staticStarLayers = [.30, .58, .86].map(depth => {
        const image = document.createElement('canvas');
        image.width = Math.max(1, Math.round(width * starDpr));
        image.height = Math.max(1, Math.round(span * starDpr));
        const paint = image.getContext('2d');
        if (paint) paint.setTransform(image.width / width, 0, 0, image.height / span, 0, 0);
        return { depth, image, paint };
      });
      animatedStars = [];
      stars.forEach((star, index) => {
        if (star.kind !== 'small' || index % 8 === 0 || !star.nightSprite) {
          animatedStars.push(star);
          return;
        }
        const band = Math.min(2, Math.floor((star.depth - .16) / .28));
        const layer = staticStarLayers[Math.max(0, band)];
        if (!layer.paint) { animatedStars.push(star); return; }
        const sprite = star.nightSprite;
        // Approximate time-averaged brightness of the original twinkle curve.
        const peak = Math.min(.96, .96 * (.66 + star.brightness * .64) * star.twinkleBoost);
        layer.paint.globalAlpha = .22 + (peak - .22) * .56;
        const x = star.px - sprite.size / 2;
        const y = star.py + starOverscan - sprite.size / 2;
        layer.paint.drawImage(sprite.image, x, y, sprite.size, sprite.size);
      });
    };

    /* ==========================================================
   12.11 — HIGH DENSITY RESPONSIVE GLOBAL CANVAS

   - Increased star population
   - Enhanced cosmic atmosphere
   - Responsive star density
   - Preserve original star distribution
   - Optimized canvas resolution
   ========================================================== */

// 12.11.01 — Adaptive star density and Retina-resolution budget
const getStarRenderConfig = (w, h, deviceRatio) => {
  const area = Math.max(1, w * h);
  const mobile = w <= 700 || (w <= 1024 && Math.min(w, h) <= 550);
  const tablet = !mobile && w <= 1024;
  const count = mobile
    ? Math.min(850, Math.max(350, Math.round(area / 570)))
    : tablet
      ? Math.min(1450, Math.max(650, Math.round(area / 650)))
      : Math.min(2600, Math.max(1000, Math.round(area / 620)));
  // Limit the pixel budget per cached layer, including vertical overscan.
  const maxPixels = mobile ? 2000000 : 4000000;
  const resolution = Math.min(mobile ? 2.25 : 2, deviceRatio || 1,
    Math.sqrt(maxPixels / Math.max(1, w * (h + starOverscan * 2))));
  return { count, resolution, tier: mobile ? 'mobile' : tablet ? 'tablet' : 'desktop' };
};

let starDensityTier = '';

const resize = () => {
  const rect = stage.getBoundingClientRect();
  const nextWidth = Math.max(1, Math.round(rect.width));
  const nextHeight = Math.max(1, Math.round(rect.height));
  const deviceRatio = window.devicePixelRatio || 1;
  // Original meteor canvas resolution and pixel budget.
  const nextDpr = Math.min(1.15, deviceRatio,
    Math.sqrt(2100000 / (nextWidth * nextHeight)));
  const config = getStarRenderConfig(nextWidth, nextHeight, deviceRatio);
  const nextStarDpr = config.resolution;

  if (stars.length && nextWidth === width && nextHeight === height &&
      Math.abs(nextDpr - dpr) < .001 &&
      Math.abs(nextStarDpr - starDpr) < .001) return;

  const previousWidth = width;
  const previousHeight = height;
  const previousStarDpr = starDpr;
  const hadStars = stars.length > 0;
  width = nextWidth;
  height = nextHeight;
  dpr = nextDpr;
  starDpr = nextStarDpr;

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  starCanvas.width = Math.max(1, Math.round(width * starDpr));
  starCanvas.height = Math.max(1, Math.round(height * starDpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  starCtx.setTransform(starCanvas.width / width, 0, 0, starCanvas.height / height, 0, 0);

  // Rebalance after a device/orientation change or major viewport resize.
  // Small browser chrome changes retain the current natural field.
  const regenerate = !hadStars || config.tier !== starDensityTier ||
    Math.abs(config.count - stars.length) > Math.max(80, stars.length * .18);
  if (regenerate) {
    stars = createNaturalField(config.count);
    starDensityTier = config.tier;
  } else {
    stars.forEach(star => {
      star.px = star.x * width;
      star.py = star.y * height;
    });
  }
  if (regenerate || Math.abs(previousStarDpr - starDpr) > .001) {
    spriteCache.clear();
    prepareSprites();
  }

  if (hadStars) {
    const ratioX = width / Math.max(1, previousWidth);
    const ratioY = height / Math.max(1, previousHeight);
    meteors.forEach(meteor => {
      meteor.x *= ratioX;
      meteor.y *= ratioY;
    });
    sparks.forEach(spark => {
      spark.x *= ratioX;
      spark.y *= ratioY;
    });
  }

  rebuildStarLayers();
  lastStarFrame = -Infinity;
  drawStars(animationTime, currentTheme);
};


/* ==========================================================
   END OF SUBMODULE 12.11 — HIGH DENSITY GLOBAL CANVAS
   ========================================================== */


    /* ==========================================================
   12.12 — CINEMATIC COSMIC SCROLL PARALLAX

   - Smooth vertical background movement
   - Scroll-based star parallax
   - Natural depth perception
   - Smooth acceleration and deceleration
   - Infinite star wrapping
   - Preserve original star twinkling
   - Preserve cursor interaction
   - No empty background areas
   - Reduced motion support
   ========================================================== */


/* ==========================================================
   12.12.01 — PARALLAX CONFIGURATION
   ========================================================== */

const scrollParallaxStrength = .18;

const scrollParallaxSmoothing = .26;

let smoothScrollPosition = window.scrollY || 0;

// Meteors share the star scroll direction and strength, but interpolate
// on the existing meteor frame rate instead of the 30 FPS star layer.
let meteorScrollPosition = scrollPosition;

const applyMeteorScrollParallax = dt => {
  if (dt <= 0) return;
  const smoothing = 1 - Math.pow(1 - scrollParallaxSmoothing, dt * 30);
  const previous = meteorScrollPosition;
  meteorScrollPosition += (scrollPosition - meteorScrollPosition) * smoothing;
  if (Math.abs(scrollPosition - meteorScrollPosition) < .01) {
    meteorScrollPosition = scrollPosition;
  }
  const shiftY = (meteorScrollPosition - previous) * scrollParallaxStrength;
  if (!shiftY) return;
  // Translate the whole meteor: the tail is derived from this same y.
  // Newly spawned meteors are not shifted by scroll from earlier frames.
  for (const meteor of meteors) {
    meteor.y -= shiftY;
  }
};


/* ==========================================================
   12.12.02 — CONTINUOUS STAR RENDERING
   ========================================================== */

const drawStars = (time, isDay, elapsed = STAR_INTERVAL) => {

  starCtx.clearRect(0, 0, width, height);

  starCtx.shadowBlur = 0;
  if (isDay) return;


  /* ========================================================
     SMOOTH SCROLL INTERPOLATION
     ======================================================== */

  const targetScrollPosition = scrollPosition;


  smoothScrollPosition +=

    (targetScrollPosition - smoothScrollPosition) *

    (1 - Math.pow(1 - scrollParallaxSmoothing, elapsed / STAR_INTERVAL));


  if (

    Math.abs(

      targetScrollPosition - smoothScrollPosition

    ) < .01

  ) {

    smoothScrollPosition = targetScrollPosition;

  }


  const allowParallax = !reducedMotion.matches;


  /* ========================================================
     INDIVIDUAL STAR MOVEMENT
     ======================================================== */

  const span = height + starOverscan * 2;
  for (const layer of staticStarLayers) {
    const shiftX = allowParallax ? pointerX * layer.depth * 4.6 : 0;
    const shiftY = allowParallax ? pointerY * layer.depth * 3.6 - smoothScrollPosition * layer.depth * scrollParallaxStrength : 0;
    const y = ((shiftY - starOverscan) % span + span) % span;
    starCtx.drawImage(layer.image, shiftX, y, width, span);
    starCtx.drawImage(layer.image, shiftX, y - span, width, span);
  }
  for (const star of animatedStars) {


    /* HORIZONTAL CURSOR PARALLAX */

    const x =

      star.px +

      (

        allowParallax

          ? pointerX * star.depth * 4.6

          : 0

      );


    /* VERTICAL CURSOR PARALLAX */

    const cursorOffsetY =

      allowParallax

        ? pointerY * star.depth * 3.6

        : 0;


    /* SCROLL-BASED DEPTH MOVEMENT */

    const scrollOffsetY =

      allowParallax

        ? smoothScrollPosition *

          star.depth *

          scrollParallaxStrength

        : 0;


    const rawY =

      star.py +

      cursorOffsetY -

      scrollOffsetY;


    /* ======================================================
       INFINITE STAR WRAPPING

       Stars reappear continuously without empty areas.
       ====================================================== */

    const overscan = 44;

    const span = height + overscan * 2;


    const y =

      (

        (

          (rawY + overscan) % span

        ) + span

      ) % span - overscan;


    if (

      y < -overscan ||

      y > height + overscan

    ) continue;


    /* ======================================================
       ORIGINAL STAR TWINKLING
       ====================================================== */

    const phaseRatio =

      star.shimmerPhase / TAU;


    const period =

      star.kind === 'large'

        ? 3400 + phaseRatio * 2600

        : star.kind === 'medium'

          ? 2600 + phaseRatio * 2800

          : 2000 + phaseRatio * 3400;


    const waveA =

      .5 + .5 * Math.sin(

        time * TAU / period +

        star.phase

      );


    const waveB =

      .5 + .5 * Math.sin(

        time * TAU / (period * 1.73) +

        star.secondaryPhase

      );


    const pulse = smoothstep(

      waveA * .86 +

      waveB * .14

    );


    /* ======================================================
       STAR BRIGHTNESS CONFIGURATION
       ====================================================== */

    let lowAlpha;

    let highAlpha;


    if (star.kind === 'small') {

      lowAlpha = isDay ? .12 : .22;

      highAlpha = isDay ? .82 : .96;

    }

    else if (star.kind === 'medium') {

      lowAlpha = isDay ? .18 : .25;

      highAlpha = isDay ? .94 : 1;

    }

    else {

      lowAlpha = isDay ? .24 : .32;

      highAlpha = 1;

    }


    const brightnessFactor =

      .66 + star.brightness * .64;


    const peak = Math.min(

      highAlpha,

      highAlpha *

      brightnessFactor *

      star.twinkleBoost

    );


    const alpha =

      lowAlpha +

      (peak - lowAlpha) * pulse;


    /* ======================================================
       ORIGINAL STAR SPRITES
       ====================================================== */

    const sprite = isDay

      ? star.daySprite

      : star.nightSprite;


    if (!sprite) continue;


    starCtx.globalAlpha = clamp(alpha);


    const halfSize = sprite.size / 2;


    starCtx.drawImage(

      sprite.image,

      x - halfSize,

      y - halfSize,

      sprite.size,

      sprite.size

    );

  }


  starCtx.globalAlpha = 1;

};


/* ==========================================================
   END OF SUBMODULE 12.12 — COSMIC SCROLL PARALLAX
   ========================================================== */


    /* ==========================================================
   12.13 — ENHANCED CINEMATIC METEOR PROFILES

   - Slightly larger meteor dimensions
   - Longer glowing meteor trails
   - Brighter meteor heads
   - Natural randomized sizes
   - Premium cinematic appearance
   ========================================================== */

const getMeteorProfile = () => {

  const chance = Math.random();


  /* GLOBAL METEOR SIZE MULTIPLIERS */

  const sizeMultiplier = 1.25;

  const lengthMultiplier = 1.20;

  const thicknessMultiplier = 1.25;


  const profiles = [

    {
      probability: .20,
      kind: 'micro',
      scale: [.45, .65],
      speed: [105, 165],
      length: [55, 95],
      thickness: [.55, .80],
      alpha: [.40, .60]
    },

    {
      probability: .55,
      kind: 'small',
      scale: [.65, .85],
      speed: [95, 155],
      length: [90, 135],
      thickness: [.75, 1],
      alpha: [.46, .68]
    },

    {
      probability: .88,
      kind: 'medium',
      scale: [.90, 1.15],
      speed: [88, 148],
      length: [125, 195],
      thickness: [1, 1.3],
      alpha: [.50, .76]
    },

    {
      probability: .98,
      kind: 'large',
      scale: [1.20, 1.55],
      speed: [85, 135],
      length: [180, 265],
      thickness: [1.3, 1.75],
      alpha: [.58, .84]
    },

    {
      probability: 1,
      kind: 'radiant',
      scale: [1.55, 1.80],
      speed: [80, 125],
      length: [240, 310],
      thickness: [1.65, 2],
      alpha: [.70, .88]
    }

  ];


  const profile = profiles.find(

    item => chance < item.probability

  ) || profiles[profiles.length - 1];


  return {

    kind: profile.kind,

    scale:

      random(...profile.scale) *
      sizeMultiplier,

    speed:

      random(...profile.speed),

    length:

      random(...profile.length) *
      lengthMultiplier,

    thickness:

      random(...profile.thickness) *
      thicknessMultiplier,

    alpha:

      Math.min(
        1,
        random(...profile.alpha) * 1.08
      )

  };

};


/* ==========================================================
   END OF SUBMODULE 12.13 — CINEMATIC METEOR PROFILES
   ========================================================== */


    /* ==========================================================
   12.14 — RANDOM 360 DEGREE METEOR GENERATION

   - Full 360 degree movement
   - Random horizontal directions
   - Random vertical directions
   - Random diagonal directions
   - Natural meteor spawn positions
   - Preserve global meteor limits
   ========================================================== */

const spawnMeteor = () => {


  /* ========================================================
     RESPONSIVE METEOR LIMIT
     ======================================================== */

  const meteorLimit =

    width <= 700

      ? Math.min(MAX_METEORS, 4)

      : MAX_METEORS;


  if (meteors.length >= meteorLimit) {

    return false;

  }


  /* ========================================================
     RANDOM METEOR PROFILE
     ======================================================== */

  const profile = getMeteorProfile();


  /* ========================================================
     FULL 360 DEGREE RANDOM DIRECTION
     ======================================================== */

  const angle = random(0, TAU);


  const directionX = Math.cos(angle);

  const directionY = Math.sin(angle);


  /* ========================================================
     RANDOMIZED SPAWN POSITION
     ======================================================== */

  const spawnX = random(

    width * .05,

    width * .95

  );


  const spawnY = random(

    height * .05,

    height * .95

  );


  /* ========================================================
     CREATE METEOR OBJECT
     ======================================================== */

  meteors.push({

    kind: profile.kind,

    scale: profile.scale,

    thickness: profile.thickness,


    x: spawnX,

    y: spawnY,


    vx:

      directionX * profile.speed,

    vy:

      directionY * profile.speed,


    directionX,

    directionY,


    speed: profile.speed,

    length: profile.length,


    traveled: 0,

    life: 0,

    alpha: profile.alpha

  });


  return true;

};


/* ==========================================================
   END OF SUBMODULE 12.14 — RANDOM 360 DEGREE METEORS
   ========================================================== */


    /* ==========================================================
   12.15 — ENHANCED NATURAL METEOR FREQUENCY

   - Increased meteor frequency
   - Natural randomized meteor intervals
   - Multiple simultaneous meteors
   - Occasional meteor showers
   - Responsive performance limits
   ========================================================== */

const updateMeteorSchedule = time => {


  /* ========================================================
     METEOR FREQUENCY CONFIGURATION
     ======================================================== */

  const isMobile = width <= 700;


  const meteorLimit = isMobile

    ? Math.min(MAX_METEORS, 4)

    : MAX_METEORS;


  const meteorChance = .65;


  /* ========================================================
     SECONDARY METEOR GENERATION
     ======================================================== */

  if (

    pendingMeteor !== null &&

    time >= pendingMeteor

  ) {

    if (meteors.length < meteorLimit) {

      spawnMeteor();

    }


    pendingMeteor = null;

  }


  /* ========================================================
     NEXT METEOR SCHEDULE
     ======================================================== */

  if (time < nextMeteor) return;


  if (meteors.length >= meteorLimit) {

    nextMeteor =

      time + random(400, 850);


    return;

  }


  /* ========================================================
     PRIMARY METEOR GENERATION
     ======================================================== */

  const spawned = spawnMeteor();


  /* ========================================================
     OCCASIONAL DOUBLE OR TRIPLE METEORS
     ======================================================== */

  if (

    spawned &&

    pendingMeteor === null &&

    meteors.length < meteorLimit &&

    Math.random() < meteorChance

  ) {

    pendingMeteor =

      time + random(300, 850);


    if (

      meteors.length < meteorLimit &&

      Math.random() < .25

    ) {

      spawnMeteor();

    }

  }


  /* ========================================================
     NATURAL RANDOMIZED METEOR INTERVAL
     ======================================================== */

  nextMeteor =

    time +

    (

      isMobile

        ? random(1800, 3400)

        : random(1400, 2800)

    );

};


/* ==========================================================
   END OF SUBMODULE 12.15 — ENHANCED METEOR FREQUENCY
   ========================================================== */


    /* ======================================================
       12.16 — SMOOTH METEOR ANIMATION
       ====================================================== */

    const drawMeteors = (dt, isDay) => {

      for (let i = meteors.length - 1; i >= 0; i--) {

        const meteor = meteors[i];


        meteor.life += dt;

        meteor.x += meteor.vx * dt;

        meteor.y += meteor.vy * dt;

        meteor.traveled += meteor.speed * dt;


        const visibleLength = Math.min(

          meteor.length,

          meteor.traveled

        );


        if (visibleLength < .1) continue;


        const tailX =

          meteor.x -

          meteor.directionX * visibleLength;


        const tailY =

          meteor.y -

          meteor.directionY * visibleLength;


        const margin = 24 + meteor.scale * 8;


        const exited =

          Math.max(meteor.x, tailX) < -margin ||

          Math.min(meteor.x, tailX) > width + margin ||

          Math.max(meteor.y, tailY) < -margin ||

          Math.min(meteor.y, tailY) > height + margin;


        if (exited) {

          meteors.splice(i, 1);

          continue;

        }


        const alpha =

          meteor.alpha *

          smoothstep(meteor.life / .6);


        const color = isDay

          ? '56,68,87'

          : '249,251,255';


        const trail = ctx.createLinearGradient(

          tailX,

          tailY,

          meteor.x,

          meteor.y

        );


        trail.addColorStop(

          0,

          `rgba(${color},0)`

        );


        trail.addColorStop(

          .40,

          `rgba(${color},${alpha * .16})`

        );


        trail.addColorStop(

          .84,

          `rgba(${color},${alpha * .56})`

        );


        trail.addColorStop(

          1,

          `rgba(${color},${alpha})`

        );


        ctx.save();


        ctx.lineCap = 'round';


        ctx.shadowBlur =

          (isDay ? 2 : 4.5) * meteor.scale;


        ctx.shadowColor = `rgba(${color},.28)`;


        ctx.strokeStyle = trail;


        ctx.lineWidth =

          (isDay ? .92 : 1.28) * meteor.thickness;


        ctx.beginPath();

        ctx.moveTo(tailX, tailY);

        ctx.lineTo(meteor.x, meteor.y);

        ctx.stroke();


        ctx.shadowBlur = 0;

        ctx.fillStyle = `rgba(${color},${alpha})`;


        drawCrystal(

          ctx,

          meteor.x,

          meteor.y,

          1.65 * meteor.scale,

          3.8 * meteor.scale,

          .28 * meteor.scale,

          Math.atan2(meteor.vy, meteor.vx) + Math.PI / 2

        );


        ctx.restore();

      }

    };


    /* ======================================================
       12.17 — GLOBAL INTERACTIVE CLICK SPARKS
       ====================================================== */

    const addSparks = (x, y) => {

      if (
        reducedMotion.matches ||
        currentTheme
      ) return;


      for (let i = 0; i < 9; i++) {

        const angle =

          i * TAU / 9 + random(-.13, .13);


        const speed = random(22, 62);


        sparks.push({

          x,

          y,

          vx: Math.cos(angle) * speed,

          vy: Math.sin(angle) * speed,

          age: 0,

          duration: random(.48, .8),

          size: random(.45, .9)

        });

      }

    };


    const drawSparks = (dt, isDay) => {

      for (let i = sparks.length - 1; i >= 0; i--) {

        const spark = sparks[i];


        spark.age += dt;


        if (spark.age > spark.duration) {

          sparks.splice(i, 1);

          continue;

        }


        spark.x += spark.vx * dt;

        spark.y += spark.vy * dt;


        const alpha =

          (1 - spark.age / spark.duration) *

          (isDay ? .24 : .62);


        ctx.fillStyle = isDay

          ? `rgba(54,64,89,${alpha})`

          : `rgba(222,235,255,${alpha})`;


        drawCrystal(

          ctx,

          spark.x,

          spark.y,

          spark.size * 1.7,

          spark.size * 2.8,

          .18

        );

      }

    };


    /* ======================================================
       12.18 — GLOBAL DUAL CANVAS RENDERING
       ====================================================== */

    let meteorCanvasDirty = false;
    const render = now => {

      frame = 0;


      if (
        document.hidden ||
        !introVisible ||
        currentTheme
      ) return;


      const dt = lastTime

        ? Math.min((now - lastTime) / 1000, .05)

        : 0;


      lastTime = now;

      animationTime += dt * 1000;


      const interpolation =

        1 - Math.pow(1 - .035, dt * 60);


      pointerX +=

        (targetX - pointerX) * interpolation;


      pointerY +=

        (targetY - pointerY) * interpolation;


      if (meteorCanvasDirty || meteors.length || sparks.length) ctx.clearRect(0, 0, width, height);
      meteorCanvasDirty = false;

      if (
        reducedMotion.matches ||
        // Keep the idle cadence; follow scrolling at up to 60 frames/s.
        now - lastStarFrame >= (Math.abs(scrollPosition - smoothScrollPosition) > .1
          ? STAR_INTERVAL / 2 : STAR_INTERVAL) - 1
      ) {

        const elapsed = Number.isFinite(lastStarFrame)
          ? Math.min(50, now - lastStarFrame) : STAR_INTERVAL;
        drawStars(animationTime, currentTheme, elapsed);

        lastStarFrame = now;

      }


      if (!reducedMotion.matches) {

        applyMeteorScrollParallax(dt);
        updateMeteorSchedule(animationTime);
        meteorCanvasDirty = !!(meteors.length || sparks.length);

        drawMeteors(dt, currentTheme);

        drawSparks(dt, currentTheme);


        frame = requestAnimationFrame(render);

      }

    };


    /* ======================================================
       12.19 — PERFORMANCE SCHEDULER
       ====================================================== */

    const schedule = () => {

      if (
        frame ||
        document.hidden ||
        !introVisible ||
        currentTheme
      ) return;


      lastTime = 0;

      lastStarFrame = -Infinity;
      // Avoid accumulated scroll jumps after a theme/tab pause.
      meteorScrollPosition = scrollPosition;


      frame = requestAnimationFrame(render);

    };


    /* ======================================================
       12.20 — GLOBAL BACKGROUND VISIBILITY

       Animation continues on every page.
       ====================================================== */

    const updateVisibility = () => {

      const rect = stage.getBoundingClientRect();


      introVisible =

        rect.bottom > 0 &&

        rect.top < window.innerHeight &&

        rect.right > 0 &&

        rect.left < window.innerWidth;


      const shouldPause =

        !introVisible ||

        document.hidden ||

        currentTheme;


      root.classList.toggle(

        'cosmos-paused',

        shouldPause

      );


      if (shouldPause) {

        if (frame) {

          cancelAnimationFrame(frame);

          frame = 0;

        }

        lastTime = 0;

        return;

      }


      schedule();

    };


    /* ======================================================
       12.21 — INSTANT DAY AND NIGHT MODE
       ====================================================== */

    const themeObserver = new MutationObserver(() => {

      const isDay = root.classList.contains('theme-day');


      if (currentTheme === isDay) return;


      currentTheme = isDay;

      lastStarFrame = -Infinity;


      if (isDay) {

        sparks = [];

        ctx.clearRect(0, 0, width, height);

      }


      syncOriginalClouds();

      updateVisibility();

    });


    themeObserver.observe(root, {

      attributes: true,

      attributeFilter: ['class']

    });


    /* 12.22 — Scroll-only background; no cursor parallax or click sparks. */

    /* ======================================================
       12.23 — RESPONSIVE RESIZE MANAGEMENT
       ====================================================== */

    const queueResize = () => {

      clearTimeout(resizeTimer);


      resizeTimer = setTimeout(() => {

        resize();
        queueCloudScroll();
        updateVisibility();

      }, 100);

    };


    window.addEventListener(

      'resize',

      queueResize,

      { passive: true }

    );


    if ('ResizeObserver' in window) {

      const resizeObserver = new ResizeObserver(

        queueResize

      );

      resizeObserver.observe(stage);

    }


    /* ======================================================
       12.24 — SEAMLESS GLOBAL SCROLL MANAGEMENT
       ====================================================== */

    window.addEventListener(

      'scroll',

      () => {

        scrollPosition = window.scrollY || 0;
        queueCloudScroll();


        if (!('IntersectionObserver' in window)) {

          updateVisibility();

        }

      },

      { passive: true }

    );


    if ('IntersectionObserver' in window) {

      const visibilityObserver =

        new IntersectionObserver(

          () => {

            updateVisibility();

          },

          {

            threshold: 0

          }

        );


      visibilityObserver.observe(stage);

    }


    document.addEventListener(

      'visibilitychange',

      updateVisibility

    );


    /* ======================================================
       12.25 — REDUCED MOTION SUPPORT
       ====================================================== */

    const handleMotionPreference = () => {

      if (frame) {

        cancelAnimationFrame(frame);

        frame = 0;

      }


      lastTime = 0;

      lastStarFrame = -Infinity;

      targetX = 0;

      targetY = 0;


      updateVisibility();

    };


    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(

        'change',

        handleMotionPreference

      );

    }


    /* ======================================================
       12.26 — START GLOBAL COSMIC ENGINE
       ====================================================== */

    resize();

    updateVisibility();

  };


  /* ========================================================
     12.27 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeCosmos,

      { once: true }

    );

  }

  else {

    initializeCosmos();

  }


})();


/* ==========================================================
   END OF MODULE 12 — GLOBAL COSMIC BACKGROUND
   ========================================================== */








/* ==========================================================
   13. METEOR LOADING + CINEMATIC INTRO
   Ganti seluruh modul 13 lama dengan modul ini.
   Animasi kosmik halaman pertama tetap dipertahankan.
   ========================================================== */

(() => {
  'use strict';

  const initializeEntry = () => {
    const intro = document.getElementById('intro');
    const title = intro?.querySelector('.intro-title');
    const kicker = intro?.querySelector('.intro-welcome');

    if (
      !intro ||
      !title ||
      !kicker ||
      document.getElementById('althariq-entry-loader')
    ) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const root = document.documentElement;
    root.classList.add('entry-awaiting');

    const style = document.createElement('style');
    style.id = 'althariq-entry-styles';

    style.textContent = `
      html.entry-awaiting #intro .intro-welcome,
      html.entry-awaiting #intro .intro-title {
        opacity: 0 !important;
        animation: none !important;
      }

      #althariq-entry-loader {
        position: fixed;
        inset: 0;
        z-index: 2147483000;
        display: grid;
        place-items: center;
        padding: 24px;
        overflow: hidden;
        background: #090a0d;
        color: #f5f5f5;
        font-family: Inter, 'DM Sans', Arial, sans-serif;
        opacity: 1;
        transform: translateY(0);
        transition:
          transform .8s cubic-bezier(.76,0,.24,1),
          opacity .65s ease;
      }

      #althariq-entry-loader.is-leaving {
        transform: translateY(-102%);
        opacity: .35;
        pointer-events: none;
      }

      .entry-loader-center {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 28px;
        width: min(580px, 88vw);
      }

      .entry-meteor-progress {
        position: relative;
        width: 100%;
        height: 48px;
        --entry-progress: 0%;
        overflow: visible;
      }

      .entry-meteor-track {
        position: absolute;
        left: 0;
        right: 0;
        top: 50%;
        height: 1px;
        transform: translateY(-50%);
        background: linear-gradient(
          90deg,
          transparent,
          rgba(200,210,228,.12) 10%,
          rgba(200,210,228,.16) 90%,
          transparent
        );
      }

      .entry-meteor-tail {
        position: absolute;
        top: 50%;
        left: 0;
        width: var(--entry-progress);
        height: 3px;
        transform: translateY(-50%);
        border-radius: 99px;
        background: linear-gradient(
          90deg,
          rgba(157,185,234,0) 0%,
          rgba(157,185,234,.12) 29%,
          rgba(191,214,255,.48) 74%,
          rgba(252,253,255,1) 100%
        );
        box-shadow:
          0 0 9px rgba(177,208,255,.23);
        transition: width .12s linear;
      }

      .entry-meteor-tail::after {
        content: '';
        position: absolute;
        top: 50%;
        right: 0;
        width: min(150px, 100%);
        height: 17px;
        transform: translateY(-50%);
        border-radius: 50%;
        background: radial-gradient(
          ellipse at right,
          rgba(214,229,255,.29),
          rgba(150,183,244,.07) 48%,
          transparent 78%
        );
        filter: blur(7px);
      }

      .entry-meteor-head {
        position: absolute;
        top: 50%;
        left: var(--entry-progress);
        width: 20px;
        height: 20px;
        transform: translate(-50%, -50%);
        opacity: 0;
        pointer-events: none;
        filter:
          drop-shadow(
            0 0 7px rgba(225,237,255,.8)
          );
        transition:
          left .12s linear,
          opacity .18s ease;
      }

      .entry-meteor-head.is-moving {
        opacity: 1;
      }

      .entry-meteor-head::before {
        content: '';
        position: absolute;
        inset: -14px;
        border-radius: 50%;
        background: radial-gradient(
          circle,
          rgba(223,237,255,.34),
          rgba(184,208,255,.08) 42%,
          transparent 70%
        );
        animation:
          entry-meteor-aura
          1.5s ease-in-out infinite;
      }

      .entry-meteor-head svg {
        position: relative;
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
        fill: #fff;
      }

      .entry-meteor-spark {
        position: absolute;
        top: 50%;
        left: var(--entry-progress);
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: #e8f1ff;
        box-shadow:
          0 0 8px rgba(204,224,255,.8);
        opacity: 0;
        pointer-events: none;
      }

      .entry-meteor-head.is-moving
      ~ .entry-meteor-spark {
        opacity: .7;
        animation:
          entry-meteor-spark
          1.35s ease-out infinite;
      }

      .entry-meteor-spark.spark-one {
        --sx: -37px;
        --sy: -12px;
        animation-delay: -.4s !important;
      }

      .entry-meteor-spark.spark-two {
        --sx: -72px;
        --sy: 11px;
        animation-delay: -.95s !important;
      }

      .entry-loading-percent {
        font-size: clamp(34px, 6vw, 56px);
        font-weight: 600;
        line-height: 1;
        letter-spacing: -.055em;
        font-variant-numeric: tabular-nums;
        color: #f4f6fa;
      }

      @keyframes entry-meteor-aura {
        0%, 100% {
          opacity: .62;
          transform: scale(.82);
        }

        50% {
          opacity: 1;
          transform: scale(1.2);
        }
      }

      @keyframes entry-meteor-spark {
        0% {
          transform:
            translate(-50%, -50%) scale(.8);
          opacity: 0;
        }

        25% {
          opacity: .75;
        }

        100% {
          transform:
            translate(
              calc(-50% + var(--sx)),
              calc(-50% + var(--sy))
            ) scale(.2);
          opacity: 0;
        }
      }

      html.theme-day #althariq-entry-loader {
        background: #f5f5f5;
        color: #181818;
      }

      html.theme-day .entry-meteor-track {
        background: linear-gradient(
          90deg,
          transparent,
          rgba(36,48,68,.16) 12%,
          rgba(36,48,68,.16) 88%,
          transparent
        );
      }

      html.theme-day .entry-meteor-tail {
        background: linear-gradient(
          90deg,
          rgba(35,49,69,0),
          rgba(58,74,100,.13) 25%,
          rgba(53,69,94,.48) 74%,
          #283549 100%
        );
        box-shadow:
          0 0 8px rgba(42,57,80,.12);
      }

      html.theme-day .entry-meteor-tail::after {
        background: radial-gradient(
          ellipse at right,
          rgba(55,72,101,.20),
          transparent 75%
        );
      }

      html.theme-day .entry-meteor-head {
        filter:
          drop-shadow(
            0 0 5px rgba(47,65,95,.33)
          );
      }

      html.theme-day .entry-meteor-head svg {
        fill: #26364c;
      }

      html.theme-day .entry-meteor-head::before {
        background: radial-gradient(
          circle,
          rgba(61,79,112,.23),
          transparent 70%
        );
      }

      html.theme-day .entry-meteor-spark {
        background: #4e6484;
        box-shadow:
          0 0 5px rgba(56,76,111,.27);
      }

      html.theme-day .entry-loading-percent {
        color: #181818;
      }

      html.entry-started #intro .intro-welcome {
        animation:
          entry-kicker-rise
          1.1s cubic-bezier(.18,.9,.22,1)
          .06s both !important;
      }

      html.entry-started #intro .intro-title {
        position: relative;
        transform-origin: center bottom;
        animation:
          entry-title-rise
          1.75s cubic-bezier(.16,1,.3,1)
          .22s both !important;
      }

      html.entry-started #intro .intro-title::after {
        content: attr(data-entry-text);
        position: absolute;
        inset: 0;
        pointer-events: none;
        font: inherit;
        line-height: inherit;
        letter-spacing: inherit;
        text-align: inherit;

        background: linear-gradient(
          106deg,
          transparent 28%,
          rgba(255,255,255,.035) 39%,
          rgba(255,255,255,.88) 50%,
          rgba(255,255,255,.035) 61%,
          transparent 72%
        );

        background-size: 260% 100%;
        background-position: 170% 0;

        -webkit-background-clip: text;
        background-clip: text;

        color: transparent;
        -webkit-text-fill-color: transparent;

        opacity: 0;

        animation:
          entry-title-sweep
          1.65s ease 1.35s both;
      }

      html.theme-day.entry-started
      #intro .intro-title::after {
        background-image: linear-gradient(
          106deg,
          transparent 28%,
          rgba(40,40,40,.03) 39%,
          rgba(40,40,40,.50) 50%,
          rgba(40,40,40,.03) 61%,
          transparent 72%
        );
      }

      @keyframes entry-kicker-rise {
        0% {
          opacity: 0;
          translate: 0 24px;
          filter: blur(8px);
          letter-spacing: .48em;
        }

        60% {
          opacity: 1;
          filter: blur(0);
        }

        100% {
          opacity: 1;
          translate: 0 0;
          filter: blur(0);
          letter-spacing: inherit;
        }
      }

      @keyframes entry-title-rise {
        0% {
          opacity: 0;
          translate: 0 70px;
          scale: .93;
          filter: blur(22px);
          clip-path: inset(100% 0 0 0);
        }

        55% {
          opacity: 1;
          filter: blur(2px);
          clip-path: inset(0 0 0 0);
        }

        77% {
          translate: 0 -4px;
          scale: 1.012;
          filter: blur(0);
        }

        100% {
          opacity: 1;
          translate: 0 0;
          scale: 1;
          filter: blur(0);
          clip-path: inset(0 0 0 0);
        }
      }

      @keyframes entry-title-sweep {
        0% {
          opacity: 0;
          background-position: 170% 0;
        }

        20%, 75% {
          opacity: .65;
        }

        100% {
          opacity: 0;
          background-position: -80% 0;
        }
      }

      @media (max-width: 600px) {
        .entry-loader-center {
          width: min(440px, 88vw);
          gap: 23px;
        }

        .entry-meteor-progress {
          height: 39px;
        }

        .entry-meteor-head {
          width: 18px;
          height: 18px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        #althariq-entry-loader {
          transition: none !important;
        }

        .entry-meteor-head::before,
        .entry-meteor-spark {
          animation: none !important;
        }

        html.entry-started #intro .intro-welcome,
        html.entry-started #intro .intro-title {
          opacity: 1 !important;
          animation: none !important;
          translate: none !important;
          scale: 1 !important;
          filter: none !important;
          clip-path: none !important;
        }

        html.entry-started #intro .intro-title::after {
          display: none !important;
        }
      }
    `;

    document.head.appendChild(style);

    title.dataset.entryText =
      title.textContent.trim();

    const meteorIcon = `
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 0 19.2 12.8 32 16 19.2 19.2 16 32 12.8 19.2 0 16 12.8 12.8Z"/>
      </svg>
    `;

    const loader = document.createElement('div');
    loader.id = 'althariq-entry-loader';

    loader.setAttribute(
      'aria-label',
      'Memuat portofolio'
    );

    loader.innerHTML = `
      <div class="entry-loader-center">
        <div
          class="entry-meteor-progress"
          role="progressbar"
          aria-label="Progres persiapan website"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="0"
        >
          <div
            class="entry-meteor-track"
            aria-hidden="true"
          ></div>

          <div
            class="entry-meteor-tail"
            aria-hidden="true"
          ></div>

          <span
            class="entry-meteor-head"
            aria-hidden="true"
          >
            ${meteorIcon}
          </span>

          <span
            class="entry-meteor-spark spark-one"
            aria-hidden="true"
          ></span>

          <span
            class="entry-meteor-spark spark-two"
            aria-hidden="true"
          ></span>
        </div>

        <div
          class="entry-loading-percent"
          role="status"
          aria-live="off"
        >
          0%
        </div>
      </div>
    `;

    document.body.appendChild(loader);

    const bar = loader.querySelector(
      '.entry-meteor-progress'
    );

    const percentage = loader.querySelector(
      '.entry-loading-percent'
    );

    const head = loader.querySelector(
      '.entry-meteor-head'
    );

    let target = 0;
    let current = 0;
    let complete = false;
    let dismissed = false;

    const startedAt = performance.now();

    // Slow only the final 98-100% for a short cinematic finish.
    const finalProgressDuration = 420;
    let finalProgressStartedAt = null;

    const drawProgress = (now) => {
      if (!reduceMotion && complete && current >= 98) {
        if (finalProgressStartedAt === null) finalProgressStartedAt = now;
        const t = Math.min(1, (now - finalProgressStartedAt) / finalProgressDuration);
        current = 98 + 2 * (1 - Math.pow(1 - t, 1.25));
      } else {
        const delta = target - current;

        current = Math.abs(delta) < .3
          ? target
          : current + Math.max(.3, delta * .14);

        current = Math.min(current, target);
        if (!reduceMotion && complete && current >= 98) {
          current = 98;
          finalProgressStartedAt = now;
        }
      }

      const shown = Math.round(current);

      bar.style.setProperty(
        '--entry-progress',
        `${current.toFixed(2)}%`
      );

      bar.setAttribute(
        'aria-valuenow',
        String(shown)
      );

      percentage.textContent = `${shown}%`;

      head.classList.toggle(
        'is-moving',
        shown > 1 && shown <= 100
      );

      if (
        complete &&
        current >= (reduceMotion ? 99.7 : 100) &&
        !dismissed
      ) {
        dismissed = true;

        loader.classList.add('is-leaving');

        const reveal = () => {
          root.classList.remove(
            'entry-awaiting'
          );

          if (!reduceMotion) {
            root.classList.add(
              'entry-started'
            );
          }
        };

        if (reduceMotion) {
          reveal();
          loader.remove();
        } else {
          window.setTimeout(reveal, 270);

          window.setTimeout(
            () => loader.remove(),
            900
          );
        }

        return;
      }

      if (!dismissed) {
        requestAnimationFrame(drawProgress);
      }
    };

    requestAnimationFrame(drawProgress);

    const image = document.getElementById(
      'profilePortrait'
    );

    const imageReady = !image || image.complete
      ? Promise.resolve()
      : new Promise((resolve) => {
          image.addEventListener(
            'load',
            resolve,
            { once: true }
          );

          image.addEventListener(
            'error',
            resolve,
            { once: true }
          );
        });

    const documentReady =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => {
            window.addEventListener(
              'load',
              resolve,
              { once: true }
            );
          });

    const jobs = [
      Promise.resolve(),
      document.fonts?.ready ?? Promise.resolve(),
      imageReady,
      documentReady
    ];

    let finishedJobs = 0;

    jobs.forEach((job) => {
      Promise.resolve(job)
        .catch(() => {})
        .then(() => {
          if (complete) return;

          finishedJobs += 1;

          target = Math.max(
            target,
            Math.min(92, finishedJobs * 23)
          );
        });
    });

    const finish = () => {
      if (complete) return;

      complete = true;
      target = 100;
    };

    Promise.allSettled(jobs).then(() => {
      const remaining = Math.max(
        0,
        (reduceMotion ? 0 : 950) -
          (performance.now() - startedAt)
      );

      window.setTimeout(
        finish,
        remaining
      );
    });

    window.setTimeout(finish, 4800);
  };

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      initializeEntry,
      { once: true }
    );
  } else {
    initializeEntry();
  }
})();


/* ==========================================================
   14. SOFT CINEMATIC INTRO TRANSITION
   ========================================================== */

(() => {
  'use strict';

  const initializeSoftIntro = () => {
    if (document.getElementById('althariq-soft-intro-style')) {
      return;
    }

    const style = document.createElement('style');
    style.id = 'althariq-soft-intro-style';

    style.textContent = `

      /* WELCOME TO MY */

      html.entry-started #intro .intro-welcome {
        animation:
          softWelcomeReveal
          1.15s cubic-bezier(.22, 1, .36, 1)
          .12s both !important;
      }

      @keyframes softWelcomeReveal {
        0% {
          opacity: 0;
          translate: 0 14px;
          filter: blur(4px);
        }

        55% {
          opacity: .75;
          filter: blur(1px);
        }

        100% {
          opacity: 1;
          translate: 0 0;
          filter: blur(0);
        }
      }


      /* PORTOFOLIO */

      html.entry-started #intro .intro-title {
        transform-origin: center center;

        clip-path: none !important;

        animation:
          softPortfolioReveal
          1.7s cubic-bezier(.22, 1, .36, 1)
          .28s both !important;
      }

      @keyframes softPortfolioReveal {
        0% {
          opacity: 0;
          translate: 0 32px;
          scale: .975;
          filter: blur(7px);
        }

        40% {
          opacity: .65;
          filter: blur(3px);
        }

        75% {
          opacity: .95;
          filter: blur(.5px);
        }

        100% {
          opacity: 1;
          translate: 0 0;
          scale: 1;
          filter: blur(0);
        }
      }


      /* SOFT LIGHT SWEEP */

      html.entry-started #intro .intro-title::after {
        animation:
          softPortfolioShimmer
          2.2s ease-in-out
          1.35s both !important;
      }

      @keyframes softPortfolioShimmer {
        0% {
          opacity: 0;
          background-position: 170% 0;
        }

        30% {
          opacity: .16;
        }

        65% {
          opacity: .22;
        }

        100% {
          opacity: 0;
          background-position: -80% 0;
        }
      }


      /* ACCESSIBILITY */

      @media (prefers-reduced-motion: reduce) {
        html.entry-started #intro .intro-welcome,
        html.entry-started #intro .intro-title {
          animation: none !important;
          opacity: 1 !important;
          translate: none !important;
          scale: 1 !important;
          filter: none !important;
        }

        html.entry-started #intro .intro-title::after {
          animation: none !important;
          opacity: 0 !important;
        }
      }

    `;

    document.head.appendChild(style);
  };

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      initializeSoftIntro,
      { once: true }
    );
  } else {
    initializeSoftIntro();
  }

})();





/* 16. PROFILE — INFINITE SEAMLESS MARQUEE */
(() => {
  'use strict';

  const initializeMarquee = () => {
    const track = document.querySelector(
      '#identity .marquee-track'
    );

    if (!track || track.dataset.seamlessReady) return;

    const original = track.querySelector('.marquee-text');

    if (!original) return;

    track.dataset.seamlessReady = 'true';

    const template = original.cloneNode(true);

    const style = document.createElement('style');

    style.textContent = `
      #identity .marquee-track {
        display: flex !important;
        flex-wrap: nowrap !important;
        width: max-content !important;
        left: 0 !important;
        white-space: nowrap !important;
        animation: profileInfiniteRight 22s linear infinite !important;
        will-change: transform;
      }

      #identity .marquee-text {
        flex: 0 0 auto !important;
        white-space: nowrap !important;
      }

      @keyframes profileInfiniteRight {
        from {
          transform: translate3d(
            calc(-1 * var(--marquee-distance, 0px)),
            -50%,
            0
          );
        }

        to {
          transform: translate3d(0, -50%, 0);
        }
      }

      html.is-page-hidden #identity .marquee-track {
        animation-play-state: paused !important;
      }

      @media (prefers-reduced-motion: reduce) {
        #identity .marquee-track {
          animation: none !important;
          transform: translate3d(0, -50%, 0);
        }
      }
    `;

    document.head.appendChild(style);

    const rebuildMarquee = () => {
      const item = track.querySelector('.marquee-text');

      if (!item) return;

      const itemWidth = parseFloat(getComputedStyle(item).width) || item.offsetWidth;

      if (itemWidth <= 0) return;

      const viewportWidth = track.parentElement.clientWidth;

      const repeatCount = Math.max(
        4,
        Math.ceil(viewportWidth / itemWidth) + 3
      );

      const fragment = document.createDocumentFragment();

      for (let i = 0; i < repeatCount; i++) {
        fragment.appendChild(template.cloneNode(true));
      }

      track.replaceChildren(fragment);

      track.style.setProperty(
        '--marquee-distance',
        `${itemWidth}px`
      );
    };

    rebuildMarquee();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(rebuildMarquee);
    }

    let resizeTimer;

    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(
          rebuildMarquee,
          100
        );
      },
      { passive: true }
    );
  };

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      initializeMarquee,
      { once: true }
    );
  } else {
    initializeMarquee();
  }
})();



/* Module 17 retired: no magnetic pointer motion. */

/* ==========================================================
   18. NAVIGATION — INTERACTIVE LETTER ANIMATION
   ========================================================== */

(() => {

  "use strict";


  /* ========================================================
     18.01 — INITIALIZATION
     ======================================================== */

  const initializeLetterMotion = () => {

    const panel =
      document.getElementById("floatingPanel");

    if (!panel) return;

    const buttons =
      panel.querySelectorAll(".panel-btn");


    /* ======================================================
       18.02 — INDIVIDUAL LETTER GENERATION
       ====================================================== */

    buttons.forEach((button) => {

      if (
        button.dataset.letterMotionReady
        === "true"
      ) {

        return;

      }

      const originalText =
        button.textContent.trim();

      if (!originalText) return;

      const allowedLabels = [

        "Profile",

        "About",

        "Portfolio",

        "Contact"

      ];

      if (
        !allowedLabels.includes(originalText)
      ) {

        return;

      }

      const textWalker =
        document.createTreeWalker(

          button,

          NodeFilter.SHOW_TEXT

        );

      let targetTextNode = null;

      while (textWalker.nextNode()) {

        const currentNode =
          textWalker.currentNode;

        if (
          currentNode.textContent.trim()
          === originalText
        ) {

          targetTextNode = currentNode;

          break;

        }

      }

      if (!targetTextNode) return;


      /* ====================================================
         18.03 — ACCESSIBLE TEXT LABEL
         ==================================================== */

      if (
        !button.hasAttribute("aria-label") &&
        !button.hasAttribute("aria-labelledby")
      ) {

        button.setAttribute(

          "aria-label",

          originalText

        );

      }


      /* ====================================================
         18.04 — ANIMATED TEXT WRAPPER
         ==================================================== */

      const textWrapper =
        document.createElement("span");

      textWrapper.className =
        "nav-motion-text";

      textWrapper.setAttribute(

        "aria-hidden",

        "true"

      );


      /* ====================================================
         18.05 — LETTER STAGGER CONFIGURATION
         ==================================================== */

      Array.from(originalText).forEach(

        (character, index) => {

          const letter =
            document.createElement("span");

          letter.className =
            "nav-motion-letter";

          letter.textContent =

            character === " "

              ? "\u00A0"

              : character;

          letter.style.setProperty(

            "--letter-index",

            index

          );

          textWrapper.appendChild(letter);

        }

      );


      /* ====================================================
         18.06 — SAFE TEXT REPLACEMENT
         ==================================================== */

      targetTextNode.replaceWith(

        textWrapper

      );

      button.dataset.letterMotionReady =
        "true";

    });

  };


  /* ========================================================
     18.07 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      initializeLetterMotion,

      { once: true }

    );

  } else {

    initializeLetterMotion();

  }

  window.addEventListener(

    "load",

    initializeLetterMotion,

    { once: true }

  );

})();


/* ==========================================================
   END OF MODULE 18 — INTERACTIVE LETTER ANIMATION
   ========================================================== */


   
/* ==========================================================
   19. NAVIGATION — SYMMETRIC SUN ICON CORRECTION
   ========================================================== */

(() => {

  "use strict";


  /* ========================================================
     19.01 — SUN ICON CONFIGURATION
     ======================================================== */

  const svgNS = "http://www.w3.org/2000/svg";

  const correctSunIcon = () => {

    const button = document.querySelector(
      ".panel-theme-toggle"
    );

    if (!button) return;

    const icons = button.querySelectorAll("svg");

    icons.forEach((svg) => {

      const circle = svg.querySelector("circle");

      if (!circle) return;

      if (svg.dataset.symmetricSun === "true") return;

      svg.dataset.symmetricSun = "true";

      svg.setAttribute("viewBox", "0 0 24 24");

      svg.setAttribute("fill", "none");

      svg.setAttribute("stroke", "currentColor");

      svg.setAttribute("stroke-width", "1.8");

      svg.setAttribute("stroke-linecap", "round");

      svg.setAttribute("stroke-linejoin", "round");

      svg.replaceChildren();


      /* ====================================================
         19.02 — PERFECTLY CENTERED SUN CIRCLE
         ==================================================== */

      const sun = document.createElementNS(
        svgNS,
        "circle"
      );

      sun.setAttribute("cx", "12");

      sun.setAttribute("cy", "12");

      sun.setAttribute("r", "4");

      svg.appendChild(sun);


      /* ====================================================
         19.03 — EIGHT SYMMETRIC SUN RAYS
         ==================================================== */

      const center = 12;

      const innerRadius = 7.5;

      const outerRadius = 10;

      for (let index = 0; index < 8; index++) {

        const angle =
          (index * 45 - 90) * Math.PI / 180;

        const ray = document.createElementNS(
          svgNS,
          "line"
        );

        ray.setAttribute(
          "x1",
          (center + Math.cos(angle) * innerRadius).toFixed(6)
        );

        ray.setAttribute(
          "y1",
          (center + Math.sin(angle) * innerRadius).toFixed(6)
        );

        ray.setAttribute(
          "x2",
          (center + Math.cos(angle) * outerRadius).toFixed(6)
        );

        ray.setAttribute(
          "y2",
          (center + Math.sin(angle) * outerRadius).toFixed(6)
        );

        svg.appendChild(ray);

      }

    });

  };


  /* ========================================================
     19.04 — THEME CHANGE SYNCHRONIZATION
     ======================================================== */

  const initializeSunCorrection = () => {

    const button = document.querySelector(
      ".panel-theme-toggle"
    );

    if (!button) return;

    correctSunIcon();

    const observer = new MutationObserver(() => {

      correctSunIcon();

    });

    observer.observe(button, {

      childList: true,

      subtree: true

    });

  };


  /* ========================================================
     19.05 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      initializeSunCorrection,

      { once: true }

    );

  } else {

    initializeSunCorrection();

  }

})();


/* ==========================================================
   END OF MODULE 19 — SYMMETRIC SUN ICON CORRECTION
   ========================================================== */

   /* ==========================================================
   20. PROFILE — DYNAMIC CINEMATIC MOTION ENGINE
   ========================================================== */

(() => {

  "use strict";


  /* ========================================================
     20.01 — INITIALIZATION
     ======================================================== */

  const initializeProfileMotion = () => {

    const section =
      document.getElementById("identity");

    if (!section) return;

    const portrait =
      section.querySelector("#profilePortrait");

    const marquee =
      section.querySelector(".identity-marquee");

    if (!portrait || !marquee) return;

    if (section.dataset.cinematicReady === "true") {
      return;
    }

    section.dataset.cinematicReady = "true";


    /* ======================================================
       20.02 — DESKTOP MOTION CONFIGURATION
       ====================================================== */

    const desktop = {

      photoEnterY: 240,

      photoEnterScale: 0.68,

      photoExitY: -190,

      photoExitScale: 1.28,

      nameEnterY: 115,

      nameEnterScaleX: 0.78,

      nameEnterScaleY: 0.82,

      nameExitY: -110,

      nameExitScaleX: 1.28,

      nameExitScaleY: 1.12,

      smoothing: 12

    };


    /* ======================================================
       20.03 — TABLET MOTION CONFIGURATION
       ====================================================== */

    const tablet = {

      photoEnterY: 170,

      photoEnterScale: 0.76,

      photoExitY: -125,

      photoExitScale: 1.20,

      nameEnterY: 80,

      nameEnterScaleX: 0.85,

      nameEnterScaleY: 0.88,

      nameExitY: -75,

      nameExitScaleX: 1.20,

      nameExitScaleY: 1.08,

      smoothing: 14

    };


    /* ======================================================
       20.04 — MOBILE MOTION CONFIGURATION
       ====================================================== */

    const mobile = {

      photoEnterY: 105,

      photoEnterScale: 0.82,

      photoExitY: -80,

      photoExitScale: 1.14,

      nameEnterY: 48,

      nameEnterScaleX: 0.90,

      nameEnterScaleY: 0.92,

      nameExitY: -42,

      nameExitScaleX: 1.12,

      nameExitScaleY: 1.05,

      smoothing: 16

    };


    /* ======================================================
       20.05 — RESPONSIVE & MOTION PREFERENCES
       ====================================================== */

    const mobileQuery = window.matchMedia(
      "(max-width: 768px)"
    );

    const tabletQuery = window.matchMedia(
      "(max-width: 1024px)"
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const getConfiguration = () => {

      if (mobileQuery.matches) {
        return mobile;
      }

      if (tabletQuery.matches) {
        return tablet;
      }

      return desktop;

    };


    /* ======================================================
       20.06 — ANIMATION STATE
       ====================================================== */

    const neutral = {

      photoOpacity: 1,

      photoScale: 1,

      photoY: 0,

      nameOpacity: 1,

      nameScaleX: 1,

      nameScaleY: 1,

      nameY: 0,

      nameReveal: 100,
      legacyPhotoY: 0,
      legacyNameY: 0,
      cursorX: 0,
      cursorY: 0,
      cursorLift: 0

    };

    let current = {

      ...neutral

    };

    let target = {

      ...neutral

    };

    let frame = null;

    let lastTime = 0;
    let geometryDirty = true;

    // Cursor parallax shares the cinematic scroll animation frame.
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const pointer = { x: 0, y: 0, active: false };
    const cursorConfig = { photoX: 26, photoY: 15, nameX: 16, nameY: 11,
      photoRotation: 0, photoLift: 0 };


    /* ======================================================
       20.07 — MATHEMATICAL UTILITIES
       ====================================================== */

    const clamp = (value, min = 0, max = 1) => {

      return Math.max(
        min,
        Math.min(max, value)
      );

    };

    const lerp = (start, end, progress) => {

      return start +
        (end - start) * progress;

    };

    const range = (value, start, end) => {

      return clamp(
        (value - start) / (end - start)
      );

    };

    const smoothstep = (value) => {

      const t = clamp(value);

      return t * t * (3 - 2 * t);

    };

    const smootherstep = (value) => {

      const t = clamp(value);

      return t * t * t *
        (t * (t * 6 - 15) + 10);

    };


    /* ======================================================
       20.08 — VIEWPORT VISIBILITY TRACKING
       ====================================================== */

    const getSectionProgress = () => {

      const bounds =
        section.getBoundingClientRect();

      const viewport =
        window.innerHeight;

      const visibleHeight = Math.max(

        0,

        Math.min(bounds.bottom, viewport) -

        Math.max(bounds.top, 0)

      );

      const referenceHeight = Math.min(

        bounds.height,

        viewport

      );

      const visibility = referenceHeight > 0

        ? clamp(
            visibleHeight / referenceHeight
          )

        : 0;

      const sectionCenter =
        bounds.top + bounds.height / 2;

      const viewportCenter =
        viewport / 2;

      return {

        visibility,
        legacyExit: smoothstep((viewport * .78 - bounds.bottom) / (viewport * .67)),

        centerMix: smoothstep(range(sectionCenter - viewportCenter, -viewport * .12, viewport * .12)),
        entering:
          sectionCenter >= viewportCenter

      };

    };


    /* ======================================================
       20.09 — DYNAMIC CINEMATIC ENTRANCE
       ====================================================== */

    const calculateEntrance = (
      visibility,
      config
    ) => {

      const photoProgress = smootherstep(

        range(
          visibility,
          0.06,
          0.96
        )

      );

      const photoOpacity = smoothstep(

        range(
          visibility,
          0.04,
          0.70
        )

      );

      const nameProgress = smootherstep(

        range(
          visibility,
          0.24,
          0.94
        )

      );

      const nameOpacity = smoothstep(

        range(
          visibility,
          0.30,
          0.86
        )

      );

      const revealProgress = smootherstep(

        range(
          visibility,
          0.22,
          0.93
        )

      );

      return {

        photoOpacity,

        photoScale: lerp(

          config.photoEnterScale,

          1,

          photoProgress

        ),

        photoY: lerp(

          config.photoEnterY,

          0,

          photoProgress

        ),

        nameOpacity,

        nameScaleX: lerp(

          config.nameEnterScaleX,

          1,

          nameProgress

        ),

        nameScaleY: lerp(

          config.nameEnterScaleY,

          1,

          nameProgress

        ),

        nameY: lerp(

          config.nameEnterY,

          0,

          nameProgress

        ),

        nameReveal: lerp(

          0,

          100,

          revealProgress

        )

      };

    };


    /* ======================================================
       20.10 — DYNAMIC CINEMATIC EXIT
       ====================================================== */

    const calculateExit = (
      visibility,
      config
    ) => {

      const photoProgress = smootherstep(

        range(
          visibility,
          0.03,
          0.96
        )

      );

      const photoOpacity = smoothstep(

        range(
          visibility,
          0.02,
          0.72
        )

      );

      const nameProgress = smootherstep(

        range(
          visibility,
          0.16,
          0.96
        )

      );

      const nameOpacity = smoothstep(

        range(
          visibility,
          0.35,
          0.94
        )

      );

      return {

        photoOpacity,

        photoScale: lerp(

          config.photoExitScale,

          1,

          photoProgress

        ),

        photoY: lerp(

          config.photoExitY,

          0,

          photoProgress

        ),

        nameOpacity,

        nameScaleX: lerp(

          config.nameExitScaleX,

          1,

          nameProgress

        ),

        nameScaleY: lerp(

          config.nameExitScaleY,

          1,

          nameProgress

        ),

        nameY: lerp(

          config.nameExitY,

          0,

          nameProgress

        ),

        nameReveal: 100

      };

    };


    /* ======================================================
       20.11 — SCROLL TARGET MANAGEMENT
       ====================================================== */

    const updateTarget = () => {

      if (reducedMotion.matches) {

        target = {

          ...neutral

        };

        return;

      }

      const config =
        getConfiguration();

      const progress =
        getSectionProgress();

      // Both curves meet at full visibility. Blend near the center for tall/mobile sections.
      const entrance = calculateEntrance(progress.visibility, config);
      const exit = calculateExit(progress.visibility, config);
      target = { ...neutral };
      for (const key of Object.keys(entrance)) target[key] = lerp(exit[key], entrance[key], progress.centerMix);
      if (progress.visibility >= .96) target = { ...neutral };
      target.legacyPhotoY = progress.legacyExit * 55;
      target.legacyNameY = progress.legacyExit * -28;

    };


    /* ======================================================
       20.12 — PORTRAIT & NAME OPACITY SYNCHRONIZATION
       ====================================================== */

    const synchronizeOpacity = () => {

      // Avoid a near-instant opacity threshold while reversing scroll direction.
      const nameGate = smoothstep(range(current.photoOpacity, .34, .66));

      return {

        photoOpacity:
          current.photoOpacity,

        nameOpacity:
          current.nameOpacity * nameGate

      };

    };


    /* ======================================================
       20.13 — HIGH PRECISION CSS RENDERING
       ====================================================== */

    const previousProperties = new Map();
    const render = () => {

      const opacity =
        synchronizeOpacity();
      const influence = smoothstep(current.photoOpacity);
      const x = current.cursorX * influence;
      const y = current.cursorY * influence;

      const properties = {

        "--profile-photo-opacity":
          opacity.photoOpacity.toFixed(5),

        "--profile-photo-scale":
          current.photoScale.toFixed(5),

        "--profile-photo-y":
          `${current.photoY.toFixed(3)}px`,
        "--identity-exit-y": `${current.legacyPhotoY.toFixed(3)}px`,
        "--marquee-exit-y": `${current.legacyNameY.toFixed(3)}px`,

        "--profile-name-opacity":
          opacity.nameOpacity.toFixed(5),

        "--profile-name-scale-x":
          current.nameScaleX.toFixed(5),

        "--profile-name-scale-y":
          current.nameScaleY.toFixed(5),

        "--profile-name-y":
          `${current.nameY.toFixed(3)}px`,

        "--profile-name-reveal":
          `${current.nameReveal.toFixed(3)}%`,
        "--profile-cursor-photo-x": `${(x * cursorConfig.photoX).toFixed(3)}px`,
        "--profile-cursor-photo-y": `${(y * cursorConfig.photoY).toFixed(3)}px`,
        "--profile-cursor-photo-rotation": `${(x * cursorConfig.photoRotation).toFixed(3)}deg`,
        "--profile-cursor-photo-lift": (current.cursorLift * influence * cursorConfig.photoLift).toFixed(5),
        "--profile-cursor-name-x": `${(-x * cursorConfig.nameX).toFixed(3)}px`,
        "--profile-cursor-name-y": `${(-y * cursorConfig.nameY).toFixed(3)}px`

      };

      Object.entries(properties).forEach(

        ([property, value]) => {

          if (previousProperties.get(property) !== value) {
            section.style.setProperty(property, value);
            previousProperties.set(property, value);
          }

        }

      );

    };


    /* ======================================================
       20.14 — FRAME RATE INDEPENDENT MOTION
       ====================================================== */

    const animate = (time) => {

      frame = null;

      if (document.hidden) {

        pointer.active = false;
        lastTime = 0;

        section.classList.remove(
          "is-cinematic-moving"
        );

        return;

      }

      if (reducedMotion.matches) {

        current = {

          ...neutral

        };

        render();

        section.classList.remove(
          "is-cinematic-moving"
        );

        lastTime = 0;

        return;

      }

      const deltaTime = lastTime

        ? Math.min(
            (time - lastTime) / 1000,
            0.05
          )

        : 1 / 60;

      lastTime = time;

      if (geometryDirty) {
        updateTarget();
        geometryDirty = false;
      }

      // Read cursor bounds only in the existing animation frame.
      let x = 0, y = 0, lift = 0;
      if (pointer.active && finePointer.matches) {
        const r = section.getBoundingClientRect();
        if (r.width && r.height && pointer.x >= r.left && pointer.x <= r.right &&
            pointer.y >= r.top && pointer.y <= r.bottom) {
          x = clamp((pointer.x - r.left) / r.width, 0, 1) * 2 - 1;
          y = clamp((pointer.y - r.top) / r.height, 0, 1) * 2 - 1;
          lift = 1;
        } else { pointer.active = false; }
      }
      Object.assign(target, { cursorX: x, cursorY: y, cursorLift: lift });

      const config =
        getConfiguration();

      const smoothingFactor =

        1 - Math.exp(

          -config.smoothing *

          deltaTime

        );

      let moving = false;

      Object.keys(current).forEach((key) => {

        const difference =
          target[key] - current[key];

        const threshold =

          key === "photoY" ||
          key === "nameY" ||
          key === "nameReveal" || key === "legacyPhotoY" || key === "legacyNameY"

            ? 0.02

            : 0.0002;

        if (
          Math.abs(difference) > threshold
        ) {

          current[key] +=

            difference * (key.startsWith('cursor') ? smoothingFactor : 1 - Math.exp(-10 * deltaTime));

          moving = true;

        } else {

          current[key] = target[key];

        }

      });

      render();

      if (moving) {

        frame = requestAnimationFrame(
          animate
        );

      } else {

        lastTime = 0;

        section.classList.remove(
          "is-cinematic-moving"
        );

      }

    };


    /* ======================================================
       20.15 — ON-DEMAND FRAME SCHEDULER
       ====================================================== */

    const scheduleAnimation = (updateGeometry = true) => {
      if (updateGeometry) geometryDirty = true;

      if (document.hidden) return;

      if (frame !== null) return;

      section.classList.add(
        "is-cinematic-moving"
      );

      frame = requestAnimationFrame(
        animate
      );

    };


    /* ======================================================
       20.16 — INITIAL POSITION SYNCHRONIZATION
       ====================================================== */

    const synchronizePosition = () => {

      if (frame !== null) {

        cancelAnimationFrame(frame);

        frame = null;

      }

      lastTime = 0;
      pointer.active = false;

      updateTarget();
      Object.assign(target, { cursorX: 0, cursorY: 0, cursorLift: 0 });

      current = {

        ...target

      };

      render();

      section.classList.remove(
        "is-cinematic-moving"
      );

    };

    synchronizePosition();

    section.classList.add(
      "is-cinematic-ready"
    );


    /* ======================================================
       20.16A — INTERACTIVE PROFILE CURSOR PARALLAX
       ====================================================== */
    const resetCursor = () => {
      if (!pointer.active) return;
      pointer.active = false;
      scheduleAnimation(false);
    };
    section.addEventListener('pointermove', (event) => {
      if (!finePointer.matches || reducedMotion.matches || event.pointerType === 'touch') return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      scheduleAnimation(false);
    }, { passive: true });
    section.addEventListener('pointerleave', resetCursor);
    section.addEventListener('pointercancel', resetCursor);
    window.addEventListener('blur', resetCursor);
    finePointer.addEventListener('change', synchronizePosition);

    /* ======================================================
       20.17 — SCROLL EVENT MANAGEMENT
       ====================================================== */

    window.addEventListener(

      "scroll",

      althariqScrollGate(section, scheduleAnimation),

      { passive: true }

    );


    /* ======================================================
       20.18 — RESPONSIVE VIEWPORT MANAGEMENT
       ====================================================== */

    window.addEventListener(

      "resize",

      scheduleAnimation,

      { passive: true }

    );

    if (window.visualViewport) {

      window.visualViewport.addEventListener(

        "resize",

        scheduleAnimation,

        { passive: true }

      );

    }

    mobileQuery.addEventListener(

      "change",

      scheduleAnimation

    );

    tabletQuery.addEventListener(

      "change",

      scheduleAnimation

    );


    /* ======================================================
       20.19 — LAYOUT RESIZE OBSERVER
       ====================================================== */

    if ("ResizeObserver" in window) {

      const observer = new ResizeObserver(

        scheduleAnimation

      );

      observer.observe(section);

    }


    /* ======================================================
       20.20 — PAGE RESTORATION MANAGEMENT
       ====================================================== */

    window.addEventListener(

      "load",

      synchronizePosition,

      { once: true }

    );

    window.addEventListener(

      "pageshow",

      synchronizePosition

    );

    reducedMotion.addEventListener(

      "change",

      synchronizePosition

    );


    /* ======================================================
       20.21 — BACKGROUND PERFORMANCE MANAGEMENT
       ====================================================== */

    document.addEventListener(

      "visibilitychange",

      () => {

        if (document.hidden) {

          if (frame !== null) {

            cancelAnimationFrame(frame);

            frame = null;

          }

          lastTime = 0;

          section.classList.remove(
            "is-cinematic-moving"
          );

        } else {

          synchronizePosition();

        }

      }

    );

  };


  /* ========================================================
     20.22 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      initializeProfileMotion,

      { once: true }

    );

  } else {

    initializeProfileMotion();

  }

})();


/* ==========================================================
   END OF MODULE 20 — DYNAMIC CINEMATIC MOTION ENGINE
   ========================================================== */

   /* ==========================================================
   21. PROFILE — INDEPENDENT GLOSSY TEXT ENGINE
   ========================================================== */

(() => {

  "use strict";


  /* ========================================================
     21.01 — INITIALIZATION
     ======================================================== */

  const initializeProfileGloss = () => {

    const section = document.getElementById(
      "identity"
    );

    if (!section) return;

    const track = section.querySelector(
      ".marquee-track"
    );

    if (!track) return;

    if (track.dataset.glossEngineReady === "true") {
      return;
    }

    track.dataset.glossEngineReady = "true";


    /* ======================================================
       21.02 — GLOSSY TEXT LAYER GENERATION
       ====================================================== */

    const synchronizeGlossText = () => {

      const texts = track.querySelectorAll(
        ".marquee-text"
      );

      texts.forEach((text) => {

        const label = text.textContent.trim();

        if (!label) return;

        if (text.dataset.glossText !== label) {

          text.dataset.glossText = label;

        }

      });

    };


    /* ======================================================
       21.03 — INITIAL GLOSS SYNCHRONIZATION
       ====================================================== */

    synchronizeGlossText();


    /* ======================================================
       21.04 — INFINITE MARQUEE SYNCHRONIZATION
       ====================================================== */

    const observer = new MutationObserver(() => {

      synchronizeGlossText();

    });

    observer.observe(track, {

      childList: true,

      subtree: true,

      characterData: true

    });


    /* ======================================================
       21.05 — FONT & RESPONSIVE SYNCHRONIZATION
       ====================================================== */

    if (document.fonts && document.fonts.ready) {

      document.fonts.ready.then(() => {

        synchronizeGlossText();

      });

    }

    window.addEventListener(

      "load",

      synchronizeGlossText,

      { once: true }

    );

    window.addEventListener(

      "resize",

      synchronizeGlossText,

      { passive: true }

    );

  };


  /* ========================================================
     21.06 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      initializeProfileGloss,

      { once: true }

    );

  } else {

    initializeProfileGloss();

  }

})();


/* ==========================================================
   END OF MODULE 21 — INDEPENDENT GLOSSY TEXT ENGINE
   ========================================================== */

   /* ==========================================================
   22. ABOUT — ULTRA SMOOTH CINEMATIC INTERACTION ENGINE
   ========================================================== */

(() => {

  "use strict";


  /* ========================================================
     22.01 — INITIALIZATION
     ======================================================== */

  const initializeAboutMotion = () => {

    const section =
      document.getElementById("about");

    if (!section) return;

    if (section.dataset.advancedMotionReady === "true") {
      return;
    }

    section.dataset.advancedMotionReady = "true";

    const cvButton =
      section.querySelector("#aboutResume");

    const photoCenter =
      section.querySelector(".about-center");

    const photoShell =
      section.querySelector(".about-photo-shell");


    /* ======================================================
       22.02 — RESPONSIVE MOTION PREFERENCES
       ====================================================== */

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const mobileQuery = window.matchMedia(
      "(max-width: 768px)"
    );

    const tabletQuery = window.matchMedia(
      "(max-width: 1024px)"
    );


    /* ======================================================
       22.03 — MOTION UTILITIES
       ====================================================== */

    const clamp = (value, min = 0, max = 1) =>
      Math.max(min, Math.min(max, value));

    const lerp = (start, end, progress) =>
      start + (end - start) * progress;

    const range = (value, start, end) =>
      clamp((value - start) / (end - start));

    const smoothstep = (value) => {

      const t = clamp(value);

      return t * t * (3 - 2 * t);

    };

    const smootherstep = (value) => {

      const t = clamp(value);

      return t * t * t *
        (t * (t * 6 - 15) + 10);

    };


    /* ======================================================
       22.04 — RESPONSIVE MOTION CONFIGURATION
       ====================================================== */

    const getDevice = () => {

      if (mobileQuery.matches) {

        return {

          movement: .42,
          smoothing: 13,
          photoMovement: 0,
          photoRotation: 0,
          magneticStrength: 0,
          letterLift: 0

        };

      }

      if (tabletQuery.matches) {

        return {

          movement: .72,
          smoothing: 12,
          photoMovement: 10,
          photoRotation: 3,
          magneticStrength: 5,
          letterLift: 4

        };

      }

      return {

        movement: 1,
        smoothing: 12,
        photoMovement: 15,
        photoRotation: 4,
        magneticStrength: 7,
        letterLift: 5

      };

    };


    /* ======================================================
       22.05 — NEUTRAL MOTION STATE
       ====================================================== */

    const neutral = {

      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0

    };

    const targets = [];

    const registered = new Set();


    /* ======================================================
       22.06 — ELEMENT MOTION REGISTRATION
       ====================================================== */

    const register = (element, settings) => {

      if (!element || registered.has(element)) {
        return;
      }

      registered.add(element);

      element.classList.add("about-motion-target");

      targets.push({

        element,

        settings,

        current: { ...neutral },

        target: { ...neutral }

      });

    };

    const registerSelector = (
      selector,
      settings
    ) => {

      section.querySelectorAll(selector)
        .forEach((element, index) => {

          register(element, {

            ...settings,

            delay: settings.delay + index * .055

          });

        });

    };


    /* ======================================================
       22.07 — EYEBROW ENTRANCE & EXIT
       ====================================================== */

    registerSelector(".about-eyebrow", {

      enterX: -110,
      enterY: 35,
      enterScale: .90,
      enterRotate: 0,

      exitX: -95,
      exitY: -40,
      exitScale: .94,
      exitRotate: 0,

      delay: 0

    });


    /* ======================================================
       22.08 — NAME CINEMATIC REVEAL
       ====================================================== */

    registerSelector(".about-name", {

      enterX: -210,
      enterY: 95,
      enterScale: .70,
      enterRotate: -4,

      exitX: -180,
      exitY: -100,
      exitScale: 1.14,
      exitRotate: -3,

      delay: .04

    });


    /* ======================================================
       22.09 — PROFESSION & LOCATION CHOREOGRAPHY
       ====================================================== */

    registerSelector(".about-role", {

      enterX: -75,
      enterY: 85,
      enterScale: .91,
      enterRotate: 0,

      exitX: -75,
      exitY: -65,
      exitScale: .95,
      exitRotate: 0,

      delay: .12

    });

    registerSelector(".about-location", {

      enterX: -55,
      enterY: 70,
      enterScale: .94,
      enterRotate: 0,

      exitX: -60,
      exitY: -55,
      exitScale: .95,
      exitRotate: 0,

      delay: .18

    });


    /* ======================================================
       22.10 — CINEMATIC PORTRAIT CHOREOGRAPHY
       ====================================================== */

    register(photoCenter, {

      enterX: 0,
      enterY: 240,
      enterScale: .62,
      enterRotate: 0,

      exitX: 0,
      exitY: -190,
      exitScale: 1.25,
      exitRotate: 0,

      delay: .025

    });


    /* ======================================================
       22.11 — RIGHT TITLE CHOREOGRAPHY
       ====================================================== */

    registerSelector(".about-right-title", {

      enterX: 190,
      enterY: 75,
      enterScale: .73,
      enterRotate: 3,

      exitX: 160,
      exitY: -80,
      exitScale: 1.12,
      exitRotate: 2,

      delay: .06

    });


    /* ======================================================
       22.12 — PARAGRAPH STAGGERED REVEAL
       ====================================================== */

    registerSelector(".about-copy p", {

      enterX: 120,
      enterY: 65,
      enterScale: .94,
      enterRotate: 0,

      exitX: 90,
      exitY: -55,
      exitScale: .97,
      exitRotate: 0,

      delay: .10

    });

    registerSelector(".about-signature", {

      enterX: 100,
      enterY: 55,
      enterScale: .94,
      enterRotate: 0,

      exitX: 80,
      exitY: -45,
      exitScale: .96,
      exitRotate: 0,

      delay: .25

    });


    /* ======================================================
       22.13 — INDEPENDENT CV MOTION WRAPPER
       ====================================================== */

    if (cvButton) {

      let wrapper = cvButton.closest(
        ".about-cv-motion-wrapper"
      );

      if (!wrapper) {

        wrapper = document.createElement("div");

        wrapper.className =
          "about-cv-motion-wrapper";

        wrapper.style.display = "block";

        cvButton.before(wrapper);

        wrapper.appendChild(cvButton);

      }

      register(wrapper, {

        enterX: -65,
        enterY: 125,
        enterScale: .72,
        enterRotate: -3,

        exitX: -90,
        exitY: -75,
        exitScale: .86,
        exitRotate: 0,

        delay: .24

      });

    }


    /* ======================================================
       22.14 — CV INDIVIDUAL LETTER GENERATION
       ====================================================== */

    let letters = [];

    if (cvButton) {

      const label = cvButton.querySelector(
        ":scope > span:first-child"
      );

      if (label) {

        let textWrapper = label.querySelector(
          ".cv-motion-text"
        );

        if (!textWrapper) {

          const originalText =
            label.textContent.trim();

          textWrapper =
            document.createElement("span");

          textWrapper.className =
            "cv-motion-text";

          textWrapper.setAttribute(
            "aria-hidden",
            "true"
          );

          if (
            !cvButton.hasAttribute("aria-label") &&
            !cvButton.hasAttribute("aria-labelledby")
          ) {

            cvButton.setAttribute(
              "aria-label",
              originalText
            );

          }

          Array.from(originalText)
            .forEach((character, index) => {

              const letter =
                document.createElement("span");

              letter.className =
                "cv-motion-letter";

              letter.textContent =
                character === " "
                  ? "\u00A0"
                  : character;

              letter.style.setProperty(
                "--cv-letter-index",
                index
              );

              textWrapper.appendChild(letter);

            });

          label.replaceChildren(textWrapper);

        }

        letters = Array.from(
          textWrapper.querySelectorAll(
            ".cv-motion-letter"
          )
        );

      }

    }


    /* ======================================================
       22.15 — SCROLL PROGRESS CALCULATION
       ====================================================== */

    const getProgress = (bounds, viewport) => {

      const height = bounds.height;

      const reference =
        Math.min(height, viewport);

      if (reference <= 0) {

        return {
          enter: 1,
          exit: 1
        };

      }

      return {

        enter: clamp(
          (viewport - bounds.top) / reference
        ),

        exit: clamp(
          bounds.bottom / reference
        )

      };

    };


    /* ======================================================
       22.16 — STABLE MOBILE ELEMENT GEOMETRY
       ====================================================== */

    // Layout offsets exclude animated transforms; cache them until layout changes.
    const layoutTop = element => {
      let top = 0;
      for (let node = element; node; node = node.offsetParent) top += node.offsetTop;
      return top;
    };
    let geometryDirty = true;
    const measureMobileGeometry = () => {
      const origin = layoutTop(section);
      for (const item of targets) {
        item.layoutTop = layoutTop(item.element) - origin;
        item.layoutHeight = item.element.offsetHeight;
      }
      geometryDirty = false;
    };
    const getMobileProgress = (item, viewport, sectionTop) => {
      const top = sectionTop + item.layoutTop;
      const height = item.layoutHeight;
      return getProgress({top, bottom: top + height, height}, viewport);
    };

    /* ======================================================
       22.17 — SMOOTH ELASTIC EASING
       ====================================================== */

    const elasticReveal = (value) => {

      const t = clamp(value);

      const base = smootherstep(t);

      const elastic =
        Math.sin(Math.PI * t * 2) *
        Math.pow(t, 2) *
        Math.pow(1 - t, 2) *
        1.8;

      return base + elastic;

    };


    /* ======================================================
       22.18 — INDIVIDUAL MOTION CHOREOGRAPHY
       ====================================================== */

    const calculateTarget = (
      item,
      progress,
      device
    ) => {

      const s = item.settings;

      const enterProgress = range(

        progress.enter,

        .04 + s.delay,

        Math.min(
          .98,
          .72 + s.delay
        )

      );

      const exitProgress = range(

        progress.exit,

        .05,

        .90 - s.delay * .45

      );

      const isCV =
        item.element.classList.contains(
          "about-cv-motion-wrapper"
        );

      const enterMotion = isCV

        ? elasticReveal(enterProgress)

        : smootherstep(enterProgress);

      const exitMotion =
        smootherstep(exitProgress);

      const enterAmount =
        1 - enterMotion;

      const exitAmount =
        1 - exitMotion;

      const enterOpacity = smoothstep(
        range(
          progress.enter,
          .025 + s.delay,
          Math.min(.92, .60 + s.delay)
        )
      );

      const exitOpacity = smoothstep(
        range(
          progress.exit,
          .03,
          .80 - s.delay * .25
        )
      );

      return {

        opacity:
          enterOpacity * exitOpacity,

        x: (

          s.enterX * enterAmount +

          s.exitX * exitAmount

        ) * device.movement,

        y: (

          s.enterY * enterAmount +

          s.exitY * exitAmount

        ) * device.movement,

        scale: 1 + (

          (s.enterScale - 1) * enterAmount +

          (s.exitScale - 1) * exitAmount

        ) * device.movement,

        rotate: (

          s.enterRotate * enterAmount +

          s.exitRotate * exitAmount

        ) * device.movement

      };

    };


    /* ======================================================
       22.19 — TARGET STATE UPDATE
       ====================================================== */

    const updateTargets = () => {

      const viewport = window.innerHeight;

      const bounds =
        section.getBoundingClientRect();

      const sectionProgress =
        getProgress(bounds, viewport);

      const device = getDevice();
      if (mobileQuery.matches && geometryDirty) measureMobileGeometry();

      targets.forEach((item) => {

        if (reducedMotion.matches) {

          item.target = { ...neutral };

          return;

        }

        const progress = mobileQuery.matches

          ? getMobileProgress(item, viewport, bounds.top)

          : sectionProgress;

        item.target = calculateTarget(
          item,
          progress,
          device
        );

      });

    };


    /* ======================================================
       22.20 — HIGH PRECISION MOTION RENDERING
       ====================================================== */

    const render = (item) => {
      const state = item.current;
      const values = {
        '--about-motion-opacity': state.opacity.toFixed(4),
        '--about-motion-x': `${state.x.toFixed(3)}px`,
        '--about-motion-y': `${state.y.toFixed(3)}px`,
        '--about-motion-scale': state.scale.toFixed(5),
        '--about-motion-rotate': `${state.rotate.toFixed(3)}deg`
      };
      if (item.element.classList.contains('about-eyebrow')) {
        values['--about-line-progress'] = values['--about-motion-opacity'];
      }
      const previous = item.rendered || (item.rendered = {});
      for (const key in values) {
        if (previous[key] === values[key]) continue;
        item.element.style.setProperty(key, values[key]);
        previous[key] = values[key];
      }
    };

    /* ======================================================
       22.21 — FRAME RATE INDEPENDENT MOTION ENGINE
       ====================================================== */

    let frame = null;

    let lastTime = 0;

    let dirty = true;

    const animate = (time) => {

      frame = null;

      if (document.hidden) {

        lastTime = 0;

        section.classList.remove(
          "is-interactive-moving"
        );

        return;

      }

      if (dirty) {

        updateTargets();

        dirty = false;

      }

      const dt = lastTime

        ? Math.min(
            (time - lastTime) / 1000,
            .10
          )

        : 1 / 60;

      lastTime = time;

      const device = getDevice();

      const smoothing = reducedMotion.matches

        ? 1

        : 1 - Math.exp(
            -device.smoothing * dt
          );

      let moving = false;

      targets.forEach((item) => {

        let changed = false;

        Object.keys(item.current)
          .forEach((key) => {

            const difference =
              item.target[key] -
              item.current[key];

            const threshold =

              key === "opacity" ||
              key === "scale"

                ? .0002

                : .015;

            if (
              Math.abs(difference) > threshold
            ) {

              item.current[key] +=
                difference * smoothing;

              moving = true;

              changed = true;

            } else if (difference !== 0) {

              item.current[key] =
                item.target[key];

              changed = true;

            }

          });

        if (changed) {

          render(item);

        }

      });

      if (moving || dirty) {

        frame =
          requestAnimationFrame(animate);

      } else {

        lastTime = 0;

        section.classList.remove(
          "is-interactive-moving"
        );

      }

    };


    /* ======================================================
       22.22 — ON-DEMAND FRAME SCHEDULER
       ====================================================== */

    const schedule = () => {

      dirty = true;

      if (document.hidden) return;

      if (frame !== null) return;

      section.classList.add(
        "is-interactive-moving"
      );

      frame =
        requestAnimationFrame(animate);

    };


    /* ======================================================
       22.23 — INITIAL MOTION SYNCHRONIZATION
       ====================================================== */

    const synchronize = () => {

      if (frame !== null) {

        cancelAnimationFrame(frame);

        frame = null;

      }

      lastTime = 0;

      updateTargets();

      targets.forEach((item) => {

        item.current = {
          ...item.target
        };

        render(item);

      });

      dirty = false;

      section.classList.remove(
        "is-interactive-moving"
      );

    };

    // Only this engine owns the About entrance and exit.
    section.querySelectorAll('.about-reveal').forEach(element => {
      element.classList.remove('about-reveal', 'is-visible');
    });
    synchronize();
    section.classList.add("is-interactive-ready");
    if ('IntersectionObserver' in window) {
      const prewarm = new IntersectionObserver(entries => {
        section.classList.toggle('about-motion-near', entries[0].isIntersecting);
      }, {rootMargin: '320px 0px', threshold: 0});
      prewarm.observe(section);
    }


    /* 22.24–26 — Pointer effects replaced by the About typography engine. */
    const resetPhoto = () => {};
    const resetCV = () => {};

    /* ======================================================
       22.27 — RESPONSIVE EVENT MANAGEMENT
       ====================================================== */

    const handleResize = () => {
      geometryDirty = true;

      resetPhoto();

      resetCV();

      schedule();

    };

    window.addEventListener(
      "scroll",
      althariqScrollGate(section, schedule),
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleResize,
      { passive: true }
    );

    if (window.visualViewport) {

      window.visualViewport.addEventListener(
        "resize",
        handleResize,
        { passive: true }
      );

    }

    mobileQuery.addEventListener(
      "change",
      handleResize
    );

    tabletQuery.addEventListener(
      "change",
      handleResize
    );

    finePointer.addEventListener(
      "change",
      handleResize
    );

    reducedMotion.addEventListener(
      "change",

      () => {

        resetPhoto();

        resetCV();

        synchronize();

      }

    );


    /* ======================================================
       22.28 — LAYOUT & FONT SYNCHRONIZATION
       ====================================================== */

    if ("ResizeObserver" in window) {

      const observer = new ResizeObserver(() => {
        geometryDirty = true;
        schedule();
      });
      observer.observe(section);
      for (const item of targets) observer.observe(item.element);

    }

    if (document.fonts?.ready) {

      document.fonts.ready.then(
        handleResize
      );

    }

    window.addEventListener(
      "load",
      handleResize,
      { once: true }
    );

    window.addEventListener(
      "pageshow",
      synchronize
    );


    /* ======================================================
       22.29 — BACKGROUND PERFORMANCE MANAGEMENT
       ====================================================== */

    window.addEventListener(
      "blur",

      () => {

        resetPhoto();

        resetCV();

      }

    );

    document.addEventListener(
      "visibilitychange",

      () => {

        if (document.hidden) {

          if (frame !== null) {

            cancelAnimationFrame(frame);

            frame = null;

          }

          lastTime = 0;

          resetPhoto();

          resetCV();

          section.classList.remove(
            "is-interactive-moving"
          );

        } else {

          synchronize();

        }

      }

    );

  };


  /* ========================================================
     22.30 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeAboutMotion,
      { once: true }
    );

  } else {

    initializeAboutMotion();

  }

})();


/* ==========================================================
   END OF MODULE 22 — ULTRA SMOOTH CINEMATIC INTERACTION ENGINE
   ========================================================== */


/* ==========================================================
   24. EDUCATION & EXPERIENCE — TIMELINE STORYTELLING ENGINE
   ========================================================== */

(() => {

  "use strict";


  /* ========================================================
     24.01 — SAFE INITIALIZATION
     ======================================================== */

  const initializeTimelineStory = () => {

    const section =
      document.getElementById("experience");

    if (!section) return;

    if (section.dataset.timelineStoryReady === "true") {
      return;
    }

    section.dataset.timelineStoryReady = "true";

    const columns = Array.from(
      section.querySelectorAll(".journey-column")
    );

    const scrollers = Array.from(
      section.querySelectorAll(".journey-scroll")
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const mobileQuery = window.matchMedia(
      "(max-width: 768px)"
    );

    const tabletQuery = window.matchMedia(
      "(max-width: 1024px)"
    );


    /* ======================================================
       24.02 — MATHEMATICAL UTILITIES
       ====================================================== */

    const clamp = (value, min = 0, max = 1) =>
      Math.max(min, Math.min(max, value));

    const range = (value, start, end) =>
      clamp((value - start) / (end - start));

    const smoothstep = (value) => {

      const t = clamp(value);

      return t * t * (3 - 2 * t);

    };

    const smootherstep = (value) => {

      const t = clamp(value);

      return t * t * t *
        (t * (t * 6 - 15) + 10);

    };

    const elastic = (value) => {

      const t = clamp(value);

      if (t === 0 || t === 1) return t;

      const c1 = 1.15;

      const c3 = c1 + 1;

      return 1 +
        c3 * Math.pow(t - 1, 3) +
        c1 * Math.pow(t - 1, 2);

    };


    /* ======================================================
       24.03 — RESPONSIVE DEVICE SETTINGS
       ====================================================== */

    const getDevice = () => {

      if (mobileQuery.matches) {

        return {

          smoothing: 13,

          letterTravel: 105,

          magnetic: 0,

          headingDelay: .020,

          exitStart: .22,

          exitEnd: .78

        };

      }

      if (tabletQuery.matches) {

        return {

          smoothing: 12,

          letterTravel: 115,

          magnetic: 3,

          headingDelay: .027,

          exitStart: .18,

          exitEnd: .70

        };

      }

      return {

        smoothing: 11,

        letterTravel: 125,

        magnetic: 5,

        headingDelay: .032,

        exitStart: .17,

        exitEnd: .68

      };

    };


    /* ======================================================
       24.04 — GENERIC MOTION CHANNEL ENGINE
       ====================================================== */

    const channels = [];

    const createChannel = (
      element,
      property,
      initial,
      unit = ""
    ) => {

      if (!element) return null;

      const channel = {

        element,

        property,

        current: initial,

        target: initial,

        unit

      };

      channels.push(channel);

      element.style.setProperty(
        property,
        `${initial}${unit}`
      );

      return channel;

    };

    const setTarget = (channel, value) => {

      if (!channel) return;

      channel.target = value;

    };

    const renderChannel = (channel) => {

      channel.element.style.setProperty(

        channel.property,

        `${channel.current.toFixed(4)}${channel.unit}`

      );

    };


    /* ======================================================
       24.05 — INDIVIDUAL HEADING LETTER GENERATION
       ====================================================== */

    const headingGroups = [];

    columns.forEach((column, columnIndex) => {

      const heading = column.querySelector(
        ".journey-column-heading h2"
      );

      if (!heading) return;

      const originalText =
        heading.textContent.trim();

      if (!originalText) return;

      heading.setAttribute(
        "aria-label",
        originalText
      );

      const fragment =
        document.createDocumentFragment();

      const letters = [];

      let letterIndex = 0;

      const words = originalText.split(/\s+/);

      words.forEach((word, wordIndex) => {

        const wordWrapper =
          document.createElement("span");

        wordWrapper.className =
          "story-heading-word";

        wordWrapper.setAttribute(
          "aria-hidden",
          "true"
        );

        Array.from(word).forEach((character) => {

          const mask =
            document.createElement("span");

          mask.className =
            "story-heading-mask";

          const letter =
            document.createElement("span");

          letter.className =
            "story-heading-letter";

          letter.textContent =
            character;

          letter.dataset.letter =
            character;

          letter.style.setProperty(
            "--story-letter-index",
            letterIndex
          );

          mask.appendChild(letter);

          wordWrapper.appendChild(mask);

          letters.push({

            index: letterIndex,

            y: createChannel(

              letter,

              "--story-letter-y",

              0,

              "%"

            ),

            opacity: createChannel(

              letter,

              "--story-letter-opacity",

              1

            )

          });

          letterIndex++;

        });

        fragment.appendChild(wordWrapper);

        if (wordIndex < words.length - 1) {

          fragment.appendChild(
            document.createTextNode(" ")
          );

        }

      });

      heading.replaceChildren(fragment);

      headingGroups.push({

        heading,

        column,

        columnIndex,

        letters

      });

    });


    /* ======================================================
       24.06 — COLUMN MASK CHANNELS
       ====================================================== */

    const columnGroups = columns.map(

      (column, index) => ({

        element: column,

        index,

        topMask: createChannel(

          column,

          "--story-clip-top",

          0,

          "%"

        ),

        bottomMask: createChannel(

          column,

          "--story-clip-bottom",

          0,

          "%"

        )

      })

    );


    /* ======================================================
       24.07 — DATE ROLLING TEXT GENERATION
       ====================================================== */

    const createDateMotion = (date) => {

      if (!date) return null;

      const original =
        date.textContent.trim();

      if (!original) return null;

      const mask =
        document.createElement("span");

      mask.className =
        "story-date-mask";

      const inner =
        document.createElement("span");

      inner.className =
        "story-date-inner";

      inner.textContent =
        original;

      mask.appendChild(inner);

      date.replaceChildren(mask);

      return {

        y: createChannel(

          inner,

          "--story-date-y",

          0,

          "%"

        ),

        opacity: createChannel(

          inner,

          "--story-date-opacity",

          1

        )

      };

    };


    /* ======================================================
       24.08 — CONTENT MASK REGISTRATION
       ====================================================== */

    const createContentMask = (element) => {

      if (!element) return null;

      element.classList.add(
        "story-mask-target"
      );

      return {

        right: createChannel(

          element,

          "--story-mask-right",

          0,

          "%"

        ),

        bottom: createChannel(

          element,

          "--story-mask-bottom",

          0,

          "%"

        ),

        opacity: createChannel(

          element,

          "--story-content-opacity",

          1

        )

      };

    };


    /* ======================================================
       24.09 — INDIVIDUAL TIMELINE ITEM REGISTRATION
       ====================================================== */

    const itemGroups = [];

    columns.forEach((column, columnIndex) => {

      const items = Array.from(
        column.querySelectorAll(".journey-item")
      );

      items.forEach((item, index) => {

        const rail = item.querySelector(
          ".journey-rail"
        );

        const dot = item.querySelector(
          ".journey-dot"
        );

        const title = item.querySelector(
          ".journey-item-title"
        );

        const organization = item.querySelector(
          ".journey-organization"
        );

        const description = item.querySelector(
          ".journey-description"
        );

        const logo = item.querySelector(
          ".journey-institution-logo"
        );

        const date = item.querySelector(
          ".journey-period"
        );

        const gpa = item.querySelector(
          ".journey-highlight"
        );

        const tags = Array.from(
          item.querySelectorAll(".journey-tags span")
        );

        itemGroups.push({

          element: item,

          column,

          columnIndex,

          index,

          scroller:
            item.closest(".journey-scroll"),

          rail: createChannel(

            rail,

            "--story-rail-progress",

            1

          ),

          dot: createChannel(

            dot,

            "--story-dot-scale",

            1

          ),

          date: createDateMotion(date),

          title: createContentMask(title),

          organization:
            createContentMask(organization),

          gpa:
            createContentMask(gpa),

          description: {

            mask: createChannel(

              description,

              "--story-description-mask",

              0,

              "%"

            ),

            opacity: createChannel(

              description,

              "--story-description-opacity",

              1

            )

          },

          logo: {

            rotation: createChannel(

              logo,

              "--story-logo-angle",

              0,

              "deg"

            ),

            scale: createChannel(

              logo,

              "--story-logo-scale",

              1

            ),

            opacity: createChannel(

              logo,

              "--story-logo-opacity",

              1

            )

          },

          tags: tags.map((tag, tagIndex) => ({

            index: tagIndex,

            scale: createChannel(

              tag,

              "--story-tag-scale",

              1

            ),

            opacity: createChannel(

              tag,

              "--story-tag-opacity",

              1

            )

          }))

        });

      });

    });


    /* ======================================================
       24.10 — STABLE VIEWPORT GEOMETRY
       ====================================================== */

    // Items in one timeline share the same scroll viewport for this pass.
    const scrollBounds = new Map();
    const readScrollBounds = scroller => {
      if (!scrollBounds.has(scroller)) scrollBounds.set(scroller, scroller.getBoundingClientRect());
      return scrollBounds.get(scroller);
    };

    const getVisibleBounds = (element, scroller) => {

      const rect =
        element.getBoundingClientRect();

      let topLimit = 0;

      let bottomLimit =
        window.innerHeight;

      if (scroller) {

        const scrollRect =
          readScrollBounds(scroller);

        topLimit = Math.max(

          topLimit,

          scrollRect.top

        );

        bottomLimit = Math.min(

          bottomLimit,

          scrollRect.bottom

        );

      }

      return {

        rect,

        topLimit,

        bottomLimit,

        viewportHeight:
          Math.max(1, bottomLimit - topLimit)

      };

    };


    /* ======================================================
       24.11 — SECTION SCROLL PROGRESS
       ====================================================== */

    const getSectionProgress = () => {

      const rect =
        section.getBoundingClientRect();

      const viewport =
        window.innerHeight;

      const reference = Math.max(

        1,

        Math.min(rect.height, viewport)

      );

      return {

        enter: clamp(

          (viewport - rect.top) /

          reference

        ),

        exit: clamp(

          (reference - rect.bottom) /

          reference

        )

      };

    };


    /* ======================================================
       24.12 — INDIVIDUAL COLUMN PROGRESS
       ====================================================== */

    const getColumnProgress = (column) => {

      if (!mobileQuery.matches) {

        return getSectionProgress();

      }

      const rect =
        column.getBoundingClientRect();

      const viewport =
        window.innerHeight;

      const reference = Math.max(

        1,

        Math.min(rect.height, viewport)

      );

      return {

        enter: clamp(

          (viewport - rect.top) /

          reference

        ),

        exit: clamp(

          (reference - rect.bottom) /

          reference

        )

      };

    };


    /* ======================================================
       24.13 — HEADING LETTER CHOREOGRAPHY
       ====================================================== */

    const updateHeadingMotion = (group, device) => {

      const progress =
        getColumnProgress(group.column);

      group.letters.forEach((letter) => {

        const delay =

          letter.index *

          device.headingDelay +

          group.columnIndex * .035;

        const entrance = smootherstep(

          range(

            progress.enter,

            .025 + delay,

            Math.min(
              .98,
              .52 + delay
            )

          )

        );

        const exit = smootherstep(

          range(

            progress.exit,

            device.exitStart +

              letter.index * .012,

            Math.min(

              .98,

              device.exitEnd +

              letter.index * .012

            )

          )

        );

        const position =

          (1 - entrance) *

          device.letterTravel -

          exit *

          device.letterTravel;

        setTarget(
          letter.y,
          position
        );

        setTarget(

          letter.opacity,

          entrance * (1 - exit)

        );

      });

    };


    /* ======================================================
       24.14 — CINEMATIC COLUMN EXIT MASK
       ====================================================== */

    const updateColumnMotion = (group, device) => {

      const progress =
        getColumnProgress(group.element);

      const exit = smootherstep(

        range(

          progress.exit,

          device.exitStart,

          device.exitEnd

        )

      );

      setTarget(

        group.topMask,

        exit * 100

      );

      setTarget(

        group.bottomMask,

        0

      );

    };


    /* ======================================================
       24.15 — TIMELINE ITEM SCROLL PROGRESS
       ====================================================== */

    const getItemProgress = (group) => {

      const geometry = getVisibleBounds(

        group.element,

        group.scroller

      );

      const {

        rect,

        topLimit,

        bottomLimit,

        viewportHeight

      } = geometry;

      const reference = Math.max(

        1,

        Math.min(

          rect.height,

          viewportHeight * .80

        )

      );

      const entrance = clamp(

        (bottomLimit - rect.top) /

        reference

      );

      const exit = clamp(

        (reference - (rect.bottom - topLimit)) /

        reference

      );

      const visible = Math.max(

        0,

        Math.min(
          rect.bottom,
          bottomLimit
        ) -

        Math.max(
          rect.top,
          topLimit
        )

      );

      return {

        entrance,

        exit,

        visibility:

          clamp(

            visible /

            Math.max(

              1,

              Math.min(
                rect.height,
                viewportHeight
              )

            )

          )

      };

    };


    /* ======================================================
       24.16 — CONTENT MASK RENDERING
       ====================================================== */

    const updateMask = (
      mask,
      entrance,
      exit = 0,
      vertical = false
    ) => {

      if (!mask) return;

      const progress =

        entrance * (1 - exit);

      setTarget(

        mask.right,

        vertical
          ? 0
          : (1 - progress) * 100

      );

      setTarget(

        mask.bottom,

        vertical
          ? (1 - progress) * 100
          : 0

      );

      setTarget(

        mask.opacity,

        progress

      );

    };


    /* ======================================================
       24.17 — COMPLETE TIMELINE CHOREOGRAPHY
       ====================================================== */

    const updateItemMotion = (group) => {

      const progress =
        getItemProgress(group);

      const p =
        progress.entrance;

      const exit = smoothstep(

        range(

          progress.exit,

          .38,

          1

        )

      );

      const reveal = (start, end) => {

        return smootherstep(

          range(p, start, end)

        );

      };


      /* Timeline drawing */

      const railProgress =
        reveal(.02, .82);

      setTarget(

        group.rail,

        railProgress

      );


      /* Bubble emergence */

      const bubbleProgress =
        elastic(
          range(p, .025, .28)
        );

      setTarget(

        group.dot,

        Math.max(

          0,

          bubbleProgress * (1 - exit)

        )

      );


      /* Date rolling */

      if (group.date) {

        const dateProgress =
          reveal(.04, .42);

        setTarget(

          group.date.y,

          (1 - dateProgress) * 115 -

          exit * 90

        );

        setTarget(

          group.date.opacity,

          dateProgress * (1 - exit)

        );

      }


      /* Title horizontal masking */

      updateMask(

        group.title,

        reveal(.08, .55),

        exit * .65

      );


      /* Organization horizontal masking */

      updateMask(

        group.organization,

        reveal(.15, .62),

        exit * .65

      );


      /* Institution logo flipping */

      const logoProgress =
        reveal(.14, .70);

      setTarget(

        group.logo.rotation,

        (1 - logoProgress) * 85

      );

      setTarget(

        group.logo.scale,

        .65 + logoProgress * .35

      );

      setTarget(

        group.logo.opacity,

        logoProgress * (1 - exit)

      );


      /* Description progressive masking */

      const descriptionProgress =
        reveal(.22, .83);

      setTarget(

        group.description.mask,

        (1 - descriptionProgress) * 100

      );

      setTarget(

        group.description.opacity,

        descriptionProgress *

        (1 - exit * .75)

      );


      /* Sequential skill tag emergence */

      group.tags.forEach((tag) => {

        const start =

          .28 +

          tag.index * .035;

        const end =

          Math.min(.98, start + .34);

        const tagProgress =
          range(p, start, end);

        const tagElastic =
          elastic(tagProgress);

        setTarget(

          tag.scale,

          Math.max(

            0,

            tagElastic * (1 - exit * .25)

          )

        );

        setTarget(

          tag.opacity,

          smoothstep(tagProgress) *

          (1 - exit)

        );

      });


      /* GPA vertical masking */

      updateMask(

        group.gpa,

        reveal(.42, .98),

        exit,

        true

      );

      return progress.visibility;

    };


    /* ======================================================
       24.18 — ACTIVE TIMELINE NODE SELECTION
       ====================================================== */

    const updateActiveNodes = (visibilityMap) => {

      columns.forEach((column) => {

        const items = itemGroups.filter(

          item => item.column === column

        );

        let active = null;

        let bestVisibility = .20;

        items.forEach((item) => {

          const visibility =
            visibilityMap.get(item) || 0;

          if (visibility > bestVisibility) {

            bestVisibility = visibility;

            active = item;

          }

        });

        items.forEach((item) => {

          item.element.classList.toggle(

            "story-current",

            item === active

          );

        });

      });

    };


    /* ======================================================
       24.19 — COMPLETE TARGET UPDATE
       ====================================================== */

    const updateTargets = () => {
      scrollBounds.clear();
      if (section.classList.contains('journey-cinematic-ready')) {
        // Module 25 owns the reveal; retain active-dot selection only.
        if (reducedMotion.matches) {
          itemGroups.forEach(group => group.element.classList.remove('story-current'));
        } else {
          updateActiveNodes(new Map(itemGroups.map(group => [group, getItemProgress(group).visibility])));
        }
        return;
      }

      if (reducedMotion.matches) {

        channels.forEach((channel) => {

          const name = channel.property;

          channel.target =

            name.includes("opacity") ||

            name.includes("scale") ||

            name.includes("rail-progress")

              ? 1

              : 0;

        });

        itemGroups.forEach((group) => {

          group.element.classList.remove(
            "story-current"
          );

        });

        return;

      }

      const device =
        getDevice();

      headingGroups.forEach((group) => {

        updateHeadingMotion(
          group,
          device
        );

      });

      columnGroups.forEach((group) => {

        updateColumnMotion(
          group,
          device
        );

      });

      const visibilityMap =
        new Map();

      itemGroups.forEach((group) => {

        visibilityMap.set(

          group,

          updateItemMotion(group)

        );

      });

      updateActiveNodes(
        visibilityMap
      );

    };


    /* ======================================================
       24.20 — FRAME RATE INDEPENDENT SMOOTHING
       ====================================================== */

    let frame = null;

    let lastTime = 0;

    let dirty = true;

    const animate = (time) => {

      frame = null;

      if (document.hidden) {

        lastTime = 0;

        return;

      }

      if (section.classList.contains('journey-cinematic-ready')) {
        if (dirty) updateTargets();
        dirty = false;
        lastTime = 0;
        return;
      }
      if (dirty) {

        updateTargets();

        dirty = false;

      }

      const deltaTime = lastTime

        ? Math.min(

            (time - lastTime) / 1000,

            .05

          )

        : 1 / 60;

      lastTime = time;

      const device =
        getDevice();

      const smoothing =
        reducedMotion.matches

          ? 1

          : 1 - Math.exp(

              -device.smoothing *

              deltaTime

            );

      let moving = false;

      channels.forEach((channel) => {

        const difference =

          channel.target -

          channel.current;

        const threshold =

          channel.unit === "%" ||

          channel.unit === "deg"

            ? .035

            : .0005;

        if (

          Math.abs(difference) >

          threshold

        ) {

          channel.current +=

            difference * smoothing;

          moving = true;

          renderChannel(channel);

        } else if (difference !== 0) {

          channel.current =
            channel.target;

          renderChannel(channel);

        }

      });

      if (moving || dirty) {

        frame =
          requestAnimationFrame(animate);

      } else {

        lastTime = 0;

      }

    };


    /* ======================================================
       24.21 — ON-DEMAND FRAME SCHEDULER
       ====================================================== */

    const schedule = () => {

      dirty = true;

      if (document.hidden) return;

      if (frame !== null) return;

      frame =
        requestAnimationFrame(animate);

    };


    /* ======================================================
       24.22 — INITIAL STATE SYNCHRONIZATION
       ====================================================== */

    const synchronize = () => {

      if (frame !== null) {

        cancelAnimationFrame(frame);

        frame = null;

      }

      lastTime = 0;

      updateTargets();

      channels.forEach((channel) => {

        channel.current =
          channel.target;

        renderChannel(channel);

      });

      dirty = false;

    };

    synchronize();

    section.classList.add("story-ready");


    /* ======================================================
       24.23 — GPA ODOMETER GENERATION
       ====================================================== */

    const gpaValue =
      section.querySelector(
        ".journey-highlight-value"
      );

    if (gpaValue) {

      const textNode =
        Array.from(gpaValue.childNodes)

          .find(node =>

            node.nodeType === 3 &&

            /\d+\.\d+/.test(
              node.textContent
            )

          );

      if (textNode) {

        const original =
          textNode.textContent;

        const match =
          original.match(/\d+\.\d+/);

        const value =
          match[0];

        const wrapper =
          document.createElement("span");

        wrapper.className =
          "story-gpa-odometer";

        wrapper.setAttribute(

          "aria-label",

          value

        );

        const digits = [];

        Array.from(value).forEach(

          (character, index) => {

            if (!/\d/.test(character)) {

              wrapper.appendChild(

                document.createTextNode(
                  character
                )

              );

              return;

            }

            const digit =
              Number(character);

            const windowElement =
              document.createElement("span");

            windowElement.className =
              "story-digit-window";

            windowElement.setAttribute(
              "aria-hidden",
              "true"
            );

            const track =
              document.createElement("span");

            track.className =
              "story-digit-track";

            const finalIndex =
              10 + digit;

            for (
              let number = 0;
              number <= finalIndex;
              number++
            ) {

              const cell =
                document.createElement("span");

              cell.textContent =
                number % 10;

              track.appendChild(cell);

            }

            track.style.transform =
              `translate3d(0, ${-finalIndex * 1.2}em, 0)`;

            windowElement.appendChild(track);

            wrapper.appendChild(windowElement);

            digits.push({

              track,

              finalIndex,

              index,

              animation: null

            });

          }

        );

        const fragment =
          document.createDocumentFragment();

        fragment.appendChild(

          document.createTextNode(
            original.slice(0, match.index)
          )

        );

        fragment.appendChild(wrapper);

        fragment.appendChild(

          document.createTextNode(

            original.slice(

              match.index + value.length

            )

          )

        );

        textNode.replaceWith(fragment);


        /* ==================================================
           24.24 — GPA ROLLING DIGIT ANIMATION
           ================================================== */

        const finishDigits = () => {

          digits.forEach((digit) => {

            digit.animation?.cancel();

            digit.animation = null;

            digit.track.style.transform =

              `translate3d(0, ${-digit.finalIndex * 1.2}em, 0)`;

          });

        };

        const playOdometer = () => {

          if (reducedMotion.matches) {

            finishDigits();

            return;

          }

          digits.forEach((digit) => {

            digit.animation?.cancel();

            const end =

              `translate3d(0, ${-digit.finalIndex * 1.2}em, 0)`;

            digit.track.style.transform =
              end;

            if (!digit.track.animate) return;

            digit.animation =
              digit.track.animate(

                [

                  {
                    transform:
                      "translate3d(0, 0, 0)"
                  },

                  {
                    transform:
                      end
                  }

                ],

                {

                  duration:
                    1250 + digit.index * 160,

                  delay:
                    digit.index * 85,

                  easing:
                    "cubic-bezier(.16, 1, .30, 1)",

                  fill: "both"

                }

              );

          });

        };


        /* ==================================================
           24.25 — GPA VIEWPORT TRIGGER
           ================================================== */

        if ("IntersectionObserver" in window) {

          let played = false;

          const observer =
            new IntersectionObserver(

              entries => {

                entries.forEach((entry) => {

                  if (

                    entry.intersectionRatio >= .75 &&

                    !played

                  ) {

                    played = true;

                    playOdometer();

                  }

                  if (!entry.isIntersecting) {

                    played = false;

                    finishDigits();

                  }

                });

              },

              {

                threshold: [0, .75]

              }

            );

          observer.observe(gpaValue);

        }

        reducedMotion.addEventListener(

          "change",

          () => {

            if (reducedMotion.matches) {

              finishDigits();

            }

          }

        );

      }

    }


    /* ======================================================
       24.26 — MAGNETIC CURSOR INTERACTION
       ====================================================== */

    const resetInteractions = [];

    const createMagnetic = (
      element,
      type
    ) => {

      let bounds = null;

      let pointerFrame = null;

      let pointerX = 0;

      let pointerY = 0;

      const render = () => {

        pointerFrame = null;

        if (

          !bounds ||

          reducedMotion.matches ||

          !finePointer.matches

        ) return;

        const x = clamp(

          (pointerX - bounds.left) /

          bounds.width

        );

        const y = clamp(

          (pointerY - bounds.top) /

          bounds.height

        );

        const strength =
          getDevice().magnetic *

          (type === "tag" ? .65 : 1);

        element.style.setProperty(

          `--story-${type}-x`,

          `${(x - .5) * strength * 2}px`

        );

        element.style.setProperty(

          `--story-${type}-y`,

          `${(y - .5) * strength * 2}px`

        );

        if (type === "gpa") {

          element.style.setProperty(

            "--story-gpa-light-x",

            `${x * 100}%`

          );

          element.style.setProperty(

            "--story-gpa-light-y",

            `${y * 100}%`

          );

        }

      };

      const queue = () => {

        if (pointerFrame !== null) return;

        pointerFrame =
          requestAnimationFrame(render);

      };

      const reset = () => {

        bounds = null;

        if (pointerFrame !== null) {

          cancelAnimationFrame(pointerFrame);

          pointerFrame = null;

        }

        element.style.setProperty(

          `--story-${type}-x`,

          "0px"

        );

        element.style.setProperty(

          `--story-${type}-y`,

          "0px"

        );

        if (type === "gpa") {

          element.style.setProperty(

            "--story-gpa-light-x",

            "50%"

          );

          element.style.setProperty(

            "--story-gpa-light-y",

            "50%"

          );

        }

      };

      element.addEventListener(

        "pointerenter",

        event => {

          if (

            !finePointer.matches ||

            reducedMotion.matches ||

            event.pointerType === "touch"

          ) return;

          bounds =
            element.getBoundingClientRect();

          if (

            bounds.width <= 0 ||

            bounds.height <= 0

          ) {

            bounds = null;

            return;

          }

          pointerX = event.clientX;

          pointerY = event.clientY;

          queue();

        },

        { passive: true }

      );

      element.addEventListener(

        "pointermove",

        event => {

          if (!bounds) return;

          if (event.pointerType === "touch") {
            return;
          }

          pointerX = event.clientX;

          pointerY = event.clientY;

          queue();

        },

        { passive: true }

      );

      element.addEventListener(

        "pointerleave",

        reset

      );

      element.addEventListener(

        "pointercancel",

        reset

      );

      resetInteractions.push(reset);

    };


    /* ======================================================
       24.28 — SKILL TAG MAGNETIC INTERACTION
       ====================================================== */

    section.querySelectorAll(

      ".journey-tags span"

    ).forEach(element => {

      createMagnetic(
        element,
        "tag"
      );

    });


    /* ======================================================
       24.29 — INTERNAL TIMELINE SCROLL MANAGEMENT
       ====================================================== */

    scrollers.forEach(scroller => {

      scroller.addEventListener(

        "scroll",

        schedule,

        { passive: true }

      );

    });


    /* ======================================================
       24.30 — PAGE SCROLL MANAGEMENT
       ====================================================== */

    window.addEventListener(

      "scroll",

      althariqScrollGate(section, schedule),

      { passive: true }

    );


    /* ======================================================
       24.31 — RESPONSIVE EVENT MANAGEMENT
       ====================================================== */

    const resetAll = () => {

      resetInteractions.forEach(

        reset => reset()

      );

    };

    const handleResize = () => {

      resetAll();

      schedule();

    };

    window.addEventListener(

      "resize",

      handleResize,

      { passive: true }

    );

    mobileQuery.addEventListener(

      "change",

      handleResize

    );

    tabletQuery.addEventListener(

      "change",

      handleResize

    );

    finePointer.addEventListener(

      "change",

      resetAll

    );

    reducedMotion.addEventListener(

      "change",

      () => {

        resetAll();

        synchronize();

      }

    );


    /* ======================================================
       24.32 — DYNAMIC LAYOUT SYNCHRONIZATION
       ====================================================== */

    if ("ResizeObserver" in window) {

      const observer =
        new ResizeObserver(schedule);

      observer.observe(section);

      scrollers.forEach(scroller => {

        observer.observe(scroller);

      });

    }

    if (document.fonts?.ready) {

      document.fonts.ready.then(

        schedule

      );

    }

    window.addEventListener(

      "load",

      synchronize,

      { once: true }

    );

    window.addEventListener(

      "pageshow",

      synchronize

    );


    /* ======================================================
       24.33 — BACKGROUND PERFORMANCE MANAGEMENT
       ====================================================== */

    window.addEventListener(

      "blur",

      resetAll

    );

    document.addEventListener(

      "visibilitychange",

      () => {

        if (document.hidden) {

          if (frame !== null) {

            cancelAnimationFrame(frame);

            frame = null;

          }

          lastTime = 0;

          resetAll();

        } else {

          synchronize();

        }

      }

    );

  };


  /* ========================================================
     24.34 — DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      initializeTimelineStory,

      { once: true }

    );

  } else {

    initializeTimelineStory();

  }

})();


/* ==========================================================
   END OF MODULE 24 — TIMELINE STORYTELLING ENGINE
   ========================================================== */

   /* ==========================================================
   25. EDUCATION & EXPERIENCE — CINEMATIC MOTION ENGINE
   ========================================================== */

(() => {

  "use strict";


  /* ========================================================
     25.01 — SAFE INITIALIZATION
     ======================================================== */

  const initializeJourneyCinematic = () => {

    const section =
      document.getElementById("experience");

    if (!section) return;

    if (
      section.dataset.journeyCinematicReady === "true"
    ) return;

    section.dataset.journeyCinematicReady = "true";

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const mobileQuery = window.matchMedia(
      "(max-width: 768px)"
    );

    const tabletQuery = window.matchMedia(
      "(max-width: 1024px)"
    );

    const columns = Array.from(

      section.querySelectorAll(
        ".journey-column"
      )

    );

    const scrollers = Array.from(

      section.querySelectorAll(
        ".journey-scroll"
      )

    );


    /* ======================================================
   25.02 — RESPONSIVE MOTION CONFIGURATION
   ====================================================== */

const settings = {

  desktop: {

    entranceStart: .04,

    entranceEnd: .76,

    exitStart: .18,

    exitEnd: .78,

    movementX: 75,

    movementY: 65,

    exitX: 40,

    exitY: 55,

    entranceScale: .94,

    exitScale: .98,

    smoothing: 9,

    exitSmoothing: 12,

    internalMovement: 22

  },

  tablet: {

    entranceStart: .04,

    entranceEnd: .78,

    exitStart: .20,

    exitEnd: .82,

    movementX: 50,

    movementY: 45,

    exitX: 25,

    exitY: 40,

    entranceScale: .96,

    exitScale: .985,

    smoothing: 10,

    exitSmoothing: 13,

    internalMovement: 15

  },

  mobile: {

    entranceStart: .02,

    entranceEnd: .72,

    exitStart: .22,

    exitEnd: .87,

    movementX: 12,

    movementY: 30,

    exitX: 9,

    exitY: 22,

    entranceScale: .98,

    exitScale: .99,

    smoothing: 12,

    exitSmoothing: 14,

    internalMovement: 8

  }

};

const getDevice = () => {

  if (mobileQuery.matches) {

    return settings.mobile;

  }

  if (tabletQuery.matches) {

    return settings.tablet;

  }

  return settings.desktop;

};


    /* ======================================================
       25.03 — MATHEMATICAL MOTION UTILITIES
       ====================================================== */

    const clamp = (
      value,
      min = 0,
      max = 1
    ) => {

      return Math.max(

        min,

        Math.min(max, value)

      );

    };

    const range = (
      value,
      start,
      end
    ) => {

      return clamp(

        (value - start) /

        Math.max(end - start, .001)

      );

    };

    const smoothstep = value => {

      const t = clamp(value);

      return t * t * (3 - 2 * t);

    };

    const smootherstep = value => {

      const t = clamp(value);

      return t * t * t *

        (t * (t * 6 - 15) + 10);

    };


    /* ======================================================
       25.04 — NEUTRAL MOTION STATE
       ====================================================== */

    const neutral = {

      opacity: 1,

      x: 0,

      y: 0,

      scale: 1,

      rotate: 0

    };

    const targets = [];

    const internalTargets = [];


    /* ======================================================
       25.05 — CINEMATIC TARGET REGISTRATION
       ====================================================== */

    const registerTarget = (
      element,
      column,
      direction,
      type,
      delay
    ) => {

      if (!element) return;

      targets.push({

        element,

        column,

        direction,

        type,

        delay,

        current: { ...neutral },

        target: { ...neutral }

      });

    };


    /* ======================================================
       25.06 — EDUCATION & EXPERIENCE CHOREOGRAPHY
       ====================================================== */

    columns.forEach((column, index) => {

      const direction =
        index === 0 ? -1 : 1;

      registerTarget(

        column.querySelector(
          ".journey-column-heading"
        ),

        column,

        direction,

        "heading",

        index * .025

      );

      registerTarget(

        column.querySelector(
          ".journey-panel"
        ),

        column,

        direction,

        "panel",

        .05 + index * .025

      );

      column.querySelectorAll(
        ".journey-item"
      ).forEach(element => {

        internalTargets.push({

          element,

          scroller:
            element.closest(".journey-scroll"),

          currentOpacity: 1,

          targetOpacity: 1,

          currentY: 0,

          targetY: 0

        });

      });

    });


    /* ======================================================
       25.07 — STABLE LAYOUT GEOMETRY
       ====================================================== */

    const getProgress = element => {

      const bounds =
        element.getBoundingClientRect();

      const viewport =
        window.innerHeight;

      const reference = Math.max(

        1,

        Math.min(
          bounds.height,
          viewport
        )

      );

      return {

        entrance: clamp(

          (viewport - bounds.top) /

          reference

        ),

        exit: clamp(

          (reference - bounds.bottom) /

          reference

        )

      };

    };


    /* ======================================================
       25.08 — DESKTOP SECTION PROGRESS
       ====================================================== */

    const getSectionProgress = () => {

      return getProgress(section);

    };


    /* ======================================================
       25.09 — RESPONSIVE COLUMN PROGRESS
       ====================================================== */

    const columnProgress = new Map();
    const getTargetProgress = (
      item,
      sectionProgress
    ) => {

      if (mobileQuery.matches) {

        if (!columnProgress.has(item.column)) columnProgress.set(item.column, getProgress(item.column));
        return columnProgress.get(item.column);

      }

      return sectionProgress;

    };


    /* ======================================================
       25.10 — CINEMATIC ENTRANCE MOTION
       ====================================================== */

    const calculateEntrance = (
      item,
      progress,
      device
    ) => {

      const enter = smootherstep(

        range(

          progress.entrance,

          device.entranceStart +
            item.delay,

          Math.min(

            .98,

            device.entranceEnd +
              item.delay

          )

        )

      );

      const remaining = 1 - enter;

      const heading =
        item.type === "heading";

      return {

        opacity: smoothstep(

          range(

            progress.entrance,

            device.entranceStart +
              item.delay,

            device.entranceEnd +
              item.delay

          )

        ),

        x:

          item.direction *

          device.movementX *

          remaining *

          (heading ? 1 : .65),

        y:

          device.movementY *

          remaining *

          (heading ? .75 : 1),

        scale:

          1 +

          (device.entranceScale - 1) *

          remaining,

        rotate:

          mobileQuery.matches

            ? 0

            : item.direction *

              remaining *

              (heading ? .65 : .25)

      };

    };


    /* ======================================================
       25.11 — SMOOTH CINEMATIC EXIT MOTION
       ====================================================== */

    const calculateExit = (
      item,
      progress,
      device
    ) => {

      const exit = smootherstep(

        range(

          progress.exit,

          device.exitStart,

          device.exitEnd

        )

      );

      return {

        opacity: 1 - exit,

        x:

          item.direction *

          device.exitX *

          exit,

        y:

          -device.exitY *

          exit,

        scale:

          1 +

          (device.exitScale - 1) *

          exit,

        rotate: 0

      };

    };


    /* ======================================================
       25.12 — COMBINED MOTION TARGET
       ====================================================== */

    const calculateMotion = (
      item,
      progress,
      device
    ) => {

      if (reducedMotion.matches) {

        return { ...neutral };

      }

      const entrance =
        calculateEntrance(

          item,

          progress,

          device

        );

      const exit =
        calculateExit(

          item,

          progress,

          device

        );

      return {

        opacity:

          entrance.opacity *

          exit.opacity,

        x:

          entrance.x +

          exit.x,

        y:

          entrance.y +

          exit.y,

        scale:

          entrance.scale *

          exit.scale,

        rotate:

          entrance.rotate

      };

    };


    /* ======================================================
       25.13 — INTERNAL SCROLL GEOMETRY
       ====================================================== */

    // All internal positions use layout coordinates, independent of animated transforms.
    const layoutTop = el => {
      let y = 0;
      for (let node = el; node; node = node.offsetParent) y += node.offsetTop;
      return y;
    };
    const getInternalVisibility = (item, geometry) => {
      if (!item.scroller) return 1;
      const g = geometry.get(item.scroller);
      if (!g || g.full) return 1;
      const top = layoutTop(item.element) - g.top - g.scroll;
      const height = item.element.offsetHeight;
      const visible = Math.max(0, Math.min(top + height, g.height) - Math.max(top, 0));
      return clamp(visible / Math.max(1, Math.min(height, g.height)));
    };


    /* ======================================================
       25.14 — INTERNAL EXPERIENCE MOTION
       ====================================================== */

    const updateInternalTargets = device => {
      const geometry = new Map(scrollers.map(el => [el, {
        top: layoutTop(el) + el.clientTop, scroll: el.scrollTop,
        height: el.clientHeight, full: el.scrollHeight <= el.clientHeight + 2
      }]));
      internalTargets.forEach(item => {

        if (reducedMotion.matches) {

          item.targetOpacity = 1;

          item.targetY = 0;

          return;

        }

        const visibility =
          getInternalVisibility(item, geometry);

        const reveal = smoothstep(

          range(

            visibility,

            .02,

            .45

          )

        );

        item.targetOpacity =

          .25 + .75 * reveal;

        item.targetY =

          device.internalMovement *

          (1 - reveal);

      });

    };


    /* ======================================================
       25.15 — COMPLETE MOTION TARGET UPDATE
       ====================================================== */

    const updateTargets = () => {
      columnProgress.clear();

      const device =
        getDevice();

      const sectionProgress =
        getSectionProgress();

      targets.forEach(item => {

        const progress =
          getTargetProgress(

            item,

            sectionProgress

          );

        item.target =
          calculateMotion(

            item,

            progress,

            device

          );

      });

      updateInternalTargets(device);

    };


    /* ======================================================
       25.16 — HIGH PRECISION MOTION RENDERING
       ====================================================== */

    const writeMotion = (item, values) => {
      const previous = item.rendered || (item.rendered = {});
      for (const key in values) {
        if (previous[key] === values[key]) continue;
        item.element.style.setProperty(key, values[key]);
        previous[key] = values[key];
      }
    };
    const render = item => {
      const state = item.current;
      writeMotion(item, {
        '--journey-cinematic-opacity': state.opacity.toFixed(4),
        '--journey-cinematic-x': `${state.x.toFixed(3)}px`,
        '--journey-cinematic-y': `${state.y.toFixed(3)}px`,
        '--journey-cinematic-scale': state.scale.toFixed(5),
        '--journey-cinematic-rotate': `${state.rotate.toFixed(3)}deg`
      });
    };


    /* ======================================================
       25.17 — INTERNAL SCROLL RENDERING
       ====================================================== */

    const renderInternal = item => writeMotion(item, {
      '--journey-internal-opacity': item.currentOpacity.toFixed(4),
      '--journey-internal-y': `${item.currentY.toFixed(3)}px`
    });


    /* ======================================================
       25.18 — FRAME RATE INDEPENDENT MOTION ENGINE
       ====================================================== */

    let frame = null;

    let lastTime = 0;

    let dirty = true;

    const animate = time => {

      frame = null;

      if (document.hidden) {

        lastTime = 0;

        section.classList.remove(
          "journey-cinematic-active"
        );

        return;

      }

      if (dirty) {

        updateTargets();

        dirty = false;

      }

      const deltaTime = lastTime

        ? Math.min(

            (time - lastTime) / 1000,

            .10

          )

        : 1 / 60;

      lastTime = time;

      const device =
        getDevice();

      let moving = false;


      targets.forEach(item => {

        const exiting =

          item.target.opacity <

          item.current.opacity;

        const speed = exiting

          ? device.exitSmoothing

          : device.smoothing;

        const smoothing =

          reducedMotion.matches

            ? 1

            : 1 - Math.exp(

                -speed * deltaTime

              );

        let changed = false;

        Object.keys(item.current)
          .forEach(key => {

            const difference =

              item.target[key] -

              item.current[key];

            const threshold =

              key === "opacity" ||

              key === "scale"

                ? .0004

                : .015;

            if (

              Math.abs(difference) >

              threshold

            ) {

              item.current[key] +=

                difference *

                smoothing;

              moving = true;

              changed = true;

            } else if (difference !== 0) {

              item.current[key] =
                item.target[key];

              changed = true;

            }

          });

        if (changed) {

          render(item);

        }

      });


      /* Internal timeline interpolation */

      internalTargets.forEach(item => {

        const smoothing =

          reducedMotion.matches

            ? 1

            : 1 - Math.exp(

                -device.smoothing *

                deltaTime

              );

        const opacityDifference =

          item.targetOpacity -

          item.currentOpacity;

        const yDifference =

          item.targetY -

          item.currentY;

        if (

          Math.abs(opacityDifference) >

          .0004

        ) {

          item.currentOpacity +=

            opacityDifference *

            smoothing;

          moving = true;

        } else {

          item.currentOpacity =
            item.targetOpacity;

        }

        if (

          Math.abs(yDifference) >

          .015

        ) {

          item.currentY +=

            yDifference *

            smoothing;

          moving = true;

        } else {

          item.currentY =
            item.targetY;

        }

        renderInternal(item);

      });


      if (moving || dirty) {

        frame =
          requestAnimationFrame(animate);

      } else {

        lastTime = 0;

        section.classList.remove(
          "journey-cinematic-active"
        );

      }

    };


    /* ======================================================
       25.19 — ON-DEMAND MOTION SCHEDULER
       ====================================================== */

    const schedule = () => {

      dirty = true;

      if (document.hidden) return;

      if (frame !== null) return;

      section.classList.add(
        "journey-cinematic-active"
      );

      frame =
        requestAnimationFrame(animate);

    };


    /* ======================================================
       25.20 — INITIAL POSITION SYNCHRONIZATION
       ====================================================== */

    const synchronize = () => {

      if (frame !== null) {

        cancelAnimationFrame(frame);

        frame = null;

      }

      lastTime = 0;

      updateTargets();

      targets.forEach(item => {

        item.current = {

          ...item.target

        };

        render(item);

      });

      internalTargets.forEach(item => {

        item.currentOpacity =
          item.targetOpacity;

        item.currentY =
          item.targetY;

        renderInternal(item);

      });

      dirty = false;

      section.classList.remove(
        "journey-cinematic-active"
      );

    };


    /* ======================================================
       25.24 — PAGE SCROLL MANAGEMENT
       ====================================================== */

    window.addEventListener(

      "scroll",

      althariqScrollGate(section, schedule),

      { passive: true }

    );


    /* ======================================================
       25.25 — INTERNAL SCROLL MANAGEMENT
       ====================================================== */

    scrollers.forEach(scroller => {

      scroller.addEventListener(

        "scroll",

        schedule,

        { passive: true }

      );

    });


    /* ======================================================
       25.26 — RESPONSIVE EVENT MANAGEMENT
       ====================================================== */

    window.addEventListener(

      "resize",

      schedule,

      { passive: true }

    );

    mobileQuery.addEventListener(

      "change",

      synchronize

    );

    tabletQuery.addEventListener(

      "change",

      synchronize

    );

    reducedMotion.addEventListener(

      "change",

      synchronize

    );


    /* ======================================================
       25.27 — DYNAMIC LAYOUT SYNCHRONIZATION
       ====================================================== */

    if ("ResizeObserver" in window) {

      const observer =
        new ResizeObserver(schedule);

      observer.observe(section);

      scrollers.forEach(scroller => {

        observer.observe(scroller);

      });

    }

    if (document.fonts?.ready) {

      document.fonts.ready.then(
        schedule
      );

    }

    window.addEventListener(

      "load",

      synchronize,

      { once: true }

    );

    window.addEventListener(

      "pageshow",

      synchronize

    );


    /* ======================================================
       25.28 — BACKGROUND PERFORMANCE MANAGEMENT
       ====================================================== */

    document.addEventListener(

      "visibilitychange",

      () => {

        if (document.hidden) {

          if (frame !== null) {

            cancelAnimationFrame(frame);

            frame = null;

          }

          lastTime = 0;

          section.classList.remove(
            "journey-cinematic-active"
          );

        } else {

          synchronize();

        }

      }

    );


    /* ======================================================
       25.29 — ENGINE STARTUP
       ====================================================== */

    section.querySelectorAll('.about-reveal, .cosmic-reveal').forEach(el => {
      el.classList.remove('about-reveal', 'is-visible', 'cosmic-reveal', 'cosmic-shown');
    });
    synchronize();
    section.classList.add("journey-cinematic-ready");
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        section.classList.toggle('journey-motion-near', entries[0].isIntersecting);
      }, {rootMargin:'320px 0px',threshold:0});
      observer.observe(section);
    }

  };


  /* ========================================================
     25.30 — SAFE DOM INITIALIZATION
     ======================================================== */

  const start = () => {

    requestAnimationFrame(
      initializeJourneyCinematic
    );

  };

  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      start,

      { once: true }

    );

  } else {

    start();

  }

})();


/* ==========================================================
   END OF MODULE 25 — CINEMATIC MOTION ENGINE
   ========================================================== */

   /* ==========================================================
   MODULE 27 — PORTFOLIO INDEPENDENT GLOSSY LETTER ENGINE

   - Independent letter reflection
   - Original heading text preservation
   - No modification to existing sections
   - No external libraries
   - Safe DOM initialization
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     27.01 — PORTFOLIO GLOSS INITIALIZATION
     ======================================================== */

  const initializePortfolioGloss = () => {

    const title = document.getElementById(
      'portfolioMainTitle'
    );

    if (!title) return;


    /* ======================================================
       27.02 — PREVENT DUPLICATE INITIALIZATION
       ====================================================== */

    if (
      title.dataset.portfolioGlossReady === 'true'
    ) {

      return;

    }


    /* ======================================================
       27.03 — PRESERVE ORIGINAL TITLE
       ====================================================== */

    const originalText =
      title.textContent.trim();

    if (!originalText) return;

    title.setAttribute(
      'aria-label',
      originalText
    );


    /* ======================================================
       27.04 — CREATE GLOSSY WORD CONTAINER
       ====================================================== */

    const word = document.createElement(
      'span'
    );

    word.className =
      'portfolio-gloss-word';

    word.setAttribute(
      'aria-hidden',
      'true'
    );


    /* ======================================================
       27.05 — INDEPENDENT LETTER GENERATION
       ====================================================== */

    Array.from(originalText).forEach(

      (character, index) => {

        const letter = document.createElement(
          'span'
        );

        letter.className =
          'portfolio-gloss-letter';

        letter.textContent =
          character;

        letter.dataset.letter =
          character;

        letter.style.setProperty(

          '--portfolio-letter-index',

          String(index)

        );

        word.appendChild(letter);

      }

    );


    /* ======================================================
       27.06 — APPLY GLOSSY LETTER STRUCTURE
       ====================================================== */

    title.replaceChildren(word);

    title.dataset.portfolioGlossReady =
      'true';

  };


  /* ========================================================
     27.07 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializePortfolioGloss,

      { once: true }

    );

  } else {

    initializePortfolioGloss();

  }

})();


/* ==========================================================
   END OF MODULE 27 — PORTFOLIO INDEPENDENT GLOSSY LETTER ENGINE
   ========================================================== */

   /* ==========================================================
   MODULE 28 — PORTOFOLIO CINEMATIC INTERACTION ENGINE

   - Portofolio title correction
   - Independent letter entrance animation
   - Interactive cursor typography
   - Staggered tab entrance
   - Animated tab switching
   - Interactive glossy bubble reflection
   - Card perspective interaction
   - Safe DOM initialization
   - No external libraries
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     28.01 — INITIALIZATION
     ======================================================== */

  const initializePortofolioEngine = () => {

    const section =
      document.getElementById('portfolio');

    const title =
      document.getElementById('portfolioMainTitle');

    if (!section || !title) return;

    if (
      section.dataset.portofolioEngine === 'true'
    ) return;

    section.dataset.portofolioEngine = 'true';

    section.classList.add(
      'portfolio-bubble-ready'
    );


    /* ======================================================
       28.02 — CONFIGURATION
       ====================================================== */

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    );

    const ease =
      'cubic-bezier(.22, 1, .36, 1)';

    const clamp = (value, min, max) =>

      Math.min(
        max,
        Math.max(min, value)
      );

    const tabsContainer =
      section.querySelector('.portfolio-tabs');

    const tabs = Array.from(

      section.querySelectorAll(
        '[data-portfolio-tab]'
      )

    );

    const panels = Array.from(

      section.querySelectorAll(
        '[data-portfolio-panel]'
      )

    );

    const cardSelector =

      '.portfolio-featured-project, ' +

      '.portfolio-training-card, ' +

      '.portfolio-tech-card';


    /* ======================================================
       28.03 — PORTOFOLIO TITLE CORRECTION

       Preserve the glossy mechanism from Module 27.
       ====================================================== */

    const originalText = 'Portofolio';

    title.setAttribute(
      'aria-label',
      originalText
    );

    const word = document.createElement(
      'span'
    );

    word.className =
      'portfolio-gloss-word';

    word.setAttribute(
      'aria-hidden',
      'true'
    );

    const letters = [];

    Array.from(originalText).forEach(

      (character, index) => {

        const letter =
          document.createElement('span');

        letter.className =
          'portfolio-gloss-letter';

        letter.textContent =
          character;

        letter.dataset.letter =
          character;

        letter.style.setProperty(

          '--portfolio-letter-index',

          String(index)

        );

        word.appendChild(letter);

        letters.push(letter);

      }

    );

    title.replaceChildren(word);

    title.dataset.portfolioGlossReady =
      'true';


    /* ======================================================
       28.04 — SAFE ANIMATION ENGINE
       ====================================================== */

    const animations = new WeakMap();

    const animate = (

      element,
      name,
      keyframes,
      options

    ) => {

      if (

        !element ||

        reducedMotion.matches ||

        typeof element.animate !== 'function'

      ) return;

      let stored = animations.get(element);

      if (!stored) {

        stored = new Map();

        animations.set(
          element,
          stored
        );

      }

      const previous = stored.get(name);

      if (previous) {

        previous.cancel();

      }

      const animation = element.animate(

        keyframes,

        {
          easing: ease,
          fill: 'backwards',
          ...options
        }

      );

      stored.set(
        name,
        animation
      );

    };


    /* ======================================================
       28.05 — CINEMATIC TITLE ENTRANCE
       ====================================================== */

    const animateTitle = () => {

      letters.forEach(

        (letter, index) => {

          animate(

            letter,

            'title-entry',

            [

              {
                opacity: 0,

                translate: '0 32px',

                filter: 'blur(7px)'
              },

              {
                opacity: 1,

                translate: '0 0',

                filter: 'blur(0px)'
              }

            ],

            {

              duration: 850,

              delay: index * 65

            }

          );

        }

      );

    };


    /* ======================================================
       28.06 — INTERACTIVE LETTER CURSOR RESPONSE
       ====================================================== */

    const resetLetters = () => {

      letters.forEach(letter => {

        letter.style.setProperty(
          '--pb-letter-x',
          '0px'
        );

        letter.style.setProperty(
          '--pb-letter-y',
          '0px'
        );

        letter.style.setProperty(
          '--pb-letter-scale',
          '1'
        );

        letter.style.setProperty(
          '--pb-letter-rotation',
          '0deg'
        );

      });

    };

    word.addEventListener(

      'pointermove',

      event => {

        if (

          reducedMotion.matches ||

          !finePointer.matches ||

          event.pointerType === 'touch'

        ) return;

        const boxes = letters.map(letter => letter.getBoundingClientRect());
        letters.forEach((letter, i) => {
          const rect = boxes[i];

          const centerX =
            rect.left + rect.width / 2;

          const centerY =
            rect.top + rect.height / 2;

          const distanceX =
            event.clientX - centerX;

          const distanceY =
            event.clientY - centerY;

          const distance = Math.hypot(
            distanceX,
            distanceY
          );

          const influence = Math.max(

            0,

            1 - distance / 105

          );

          const moveX = clamp(

            distanceX * .07,

            -5,

            5

          ) * influence;

          const moveY =
            -9 * influence;

          const scale =
            1 + influence * .12;

          const rotation = clamp(

            distanceX * .06,

            -4,

            4

          ) * influence;

          letter.style.setProperty(

            '--pb-letter-x',

            `${moveX.toFixed(2)}px`

          );

          letter.style.setProperty(

            '--pb-letter-y',

            `${moveY.toFixed(2)}px`

          );

          letter.style.setProperty(

            '--pb-letter-scale',

            scale.toFixed(3)

          );

          letter.style.setProperty(

            '--pb-letter-rotation',

            `${rotation.toFixed(2)}deg`

          );

        });

      },

      { passive: true }

    );

    word.addEventListener(

      'pointerleave',

      resetLetters

    );


    /* ======================================================
       28.07 — STAGGERED TAB ENTRANCE
       ====================================================== */

    const animateTabs = () => {

      tabs.forEach(

        (tab, index) => {

          animate(

            tab,

            'tab-entry',

            [

              {

                opacity: 0,

                translate: '0 24px',

                scale: '.93'

              },

              {

                opacity: 1,

                translate: '0 0',

                scale: '1'

              }

            ],

            {

              duration: 750,

              delay: index * 100

            }

          );

        }

      );

    };


    /* ======================================================
       28.08 — ACTIVE TAB BUBBLE TRANSITION
       ====================================================== */

    const animateActiveTab = tab => {

      if (!tab) return;

      animate(

        tab,

        'active-tab',

        [

          {
            scale: '.96'
          },

          {
            scale: '1.055',
            offset: .45
          },

          {
            scale: '1'
          }

        ],

        {

          duration: 550

        }

      );

    };


    /* ======================================================
       28.09 — CINEMATIC PANEL TRANSITION
       ====================================================== */

    const animatePanel = panel => {

      // Skills & Tools has its own lightweight entrance (Module 49.05a).
      if (!panel || panel.hidden || panel.id === 'portfolioTech') return;

      animate(

        panel,

        'panel-entry',

        [

          {
            opacity: 0,

            translate: '0 15px'
          },

          {
            opacity: 1,

            translate: '0 0'
          }

        ],

        {

          duration: 620

        }

      );

      const cards = Array.from(

        panel.querySelectorAll(
          cardSelector
        )

      );

      cards.forEach(

        (card, index) => {

          animate(

            card,

            'card-entry',

            [

              {

                opacity: 0,

                translate: '0 28px',

                scale: '.975'

              },

              {

                opacity: 1,

                translate: '0 0',

                scale: '1'

              }

            ],

            {

              duration: 750,

              delay:
                Math.min(index * 85, 500)

            }

          );

        }

      );

    };


    /* ======================================================
       28.10 — CURSOR GLOSSY REFLECTION
       ====================================================== */

    const interactiveElements = [

      ...tabs,

      ...section.querySelectorAll(
        cardSelector
      )

    ];

    interactiveElements.forEach(

      element => {

        const isCard =
          element.matches(cardSelector);

        const resetSurface = () => {

          element.style.setProperty(
            '--pb-x',
            '50%'
          );

          element.style.setProperty(
            '--pb-y',
            '20%'
          );

          element.style.setProperty(
            '--pb-rotate-x',
            '0deg'
          );

          element.style.setProperty(
            '--pb-rotate-y',
            '0deg'
          );

        };

        element.addEventListener(

          'pointermove',

          event => {

            if (

              reducedMotion.matches ||

              !finePointer.matches ||

              event.pointerType === 'touch'

            ) return;

            const rect =
              element.getBoundingClientRect();

            const x = clamp(

              (
                event.clientX - rect.left
              ) / Math.max(rect.width, 1),

              0,

              1

            );

            const y = clamp(

              (
                event.clientY - rect.top
              ) / Math.max(rect.height, 1),

              0,

              1

            );

            element.style.setProperty(

              '--pb-x',

              `${(x * 100).toFixed(2)}%`

            );

            element.style.setProperty(

              '--pb-y',

              `${(y * 100).toFixed(2)}%`

            );

            if (isCard) {

              const intensity =

                element.classList.contains(
                  'portfolio-featured-project'
                )

                ? 2

                : 5;

              const rotateX =

                (.5 - y) * intensity;

              const rotateY =

                (x - .5) * intensity;

              element.style.setProperty(

                '--pb-rotate-x',

                `${rotateX.toFixed(2)}deg`

              );

              element.style.setProperty(

                '--pb-rotate-y',

                `${rotateY.toFixed(2)}deg`

              );

            }

          },

          { passive: true }

        );

        element.addEventListener(

          'pointerleave',

          resetSurface

        );

      }

    );


    /* ======================================================
       28.11 — REPEATING SCROLL ENTRANCE
       ====================================================== */

    const played = new WeakSet();

    const enter = element => {

      if (!element || played.has(element)) {

        return;

      }

      if (element.hidden) return;

      played.add(element);

      if (element === title) {

        animateTitle();

      } else if (element === tabsContainer) {

        animateTabs();

      } else {

        animatePanel(element);

      }

    };

    if ('IntersectionObserver' in window) {

      const observer =
        new IntersectionObserver(

          entries => {

            entries.forEach(entry => {

              if (entry.isIntersecting) {

                enter(entry.target);

              } else {

                played.delete(
                  entry.target
                );

              }

            });

          },

          {

            threshold: 0

          }

        );

      observer.observe(title);

      if (tabsContainer) {

        observer.observe(
          tabsContainer
        );

      }

      panels.forEach(panel => {

        observer.observe(panel);

      });

    } else {

      enter(title);

      enter(tabsContainer);

      panels.forEach(panel => {

        if (!panel.hidden) {

          enter(panel);

        }

      });

    }


    /* ======================================================
       28.12 — PORTFOLIO TAB STATE OBSERVER

       Preserve original tab functionality.
       Supports mouse and keyboard navigation.
       ====================================================== */

    let activePanel =

      panels.find(panel => !panel.hidden);

    const tabObserver =
      new MutationObserver(() => {

        const nextPanel = panels.find(

          panel => !panel.hidden

        );

        if (

          !nextPanel ||

          nextPanel === activePanel

        ) return;

        if (activePanel) {

          played.delete(activePanel);

        }

        activePanel = nextPanel;

        played.delete(nextPanel);

        const activeTab = tabs.find(

          tab =>

            tab.dataset.portfolioTab ===

            nextPanel.dataset.portfolioPanel

        );

        animateActiveTab(activeTab);

        const rect =
          nextPanel.getBoundingClientRect();

        const visible =

          rect.bottom > 0 &&

          rect.top < window.innerHeight;

        if (

          visible ||

          !('IntersectionObserver' in window)

        ) {

          enter(nextPanel);

        }

      });

    panels.forEach(panel => {

      tabObserver.observe(

        panel,

        {

          attributes: true,

          attributeFilter: ['hidden']

        }

      );

    });


    /* ======================================================
       28.13 — POINTER AND MOTION RESET
       ====================================================== */

    window.addEventListener(

      'blur',

      resetLetters

    );

    const resetInteraction = () => {

      resetLetters();

      interactiveElements.forEach(element => {

        element.style.setProperty(
          '--pb-x',
          '50%'
        );

        element.style.setProperty(
          '--pb-y',
          '20%'
        );

        element.style.setProperty(
          '--pb-rotate-x',
          '0deg'
        );

        element.style.setProperty(
          '--pb-rotate-y',
          '0deg'
        );

      });

      if (reducedMotion.matches) {

        const targets = [

          ...letters,

          ...tabs,

          ...panels,

          ...interactiveElements

        ];

        targets.forEach(element => {

          const stored =
            animations.get(element);

          if (stored) {

            stored.forEach(animation => {

              animation.cancel();

            });

          }

        });

      }

    };

    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(

        'change',

        resetInteraction

      );

      finePointer.addEventListener(

        'change',

        resetInteraction

      );

    }

  };


  /* ========================================================
     28.14 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializePortofolioEngine,

      { once: true }

    );

  } else {

    initializePortofolioEngine();

  }

})();


/* ==========================================================
   END OF MODULE 28 — PORTOFOLIO CINEMATIC INTERACTION ENGINE
   ========================================================== */

   /* ==========================================================
   MODULE 29 — FEATURED PROJECT INTERACTIVE GLOSS ENGINE

   - Interactive glossy featured project card
   - Interactive project title letters
   - Interactive pills and tags
   - Safe DOM initialization
   - No external libraries
   ========================================================== */

(() => {

  'use strict';

  /* ========================================================
     29.01 — INITIALIZATION
     ======================================================== */

  const initializeFeaturedProjectEngine = () => {

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    );

    const cards = Array.from(
      document.querySelectorAll(
        '#portfolio .portfolio-featured-project'
      )
    );

    if (!cards.length) return;

    const clamp = (value, min, max) =>
      Math.min(max, Math.max(min, value));

    /* ======================================================
       29.02 — TITLE LETTER WRAPPING
       ====================================================== */

    cards.forEach(card => {

      const title = card.querySelector(
        '.portfolio-project-name'
      );

      if (!title) return;

      if (
        title.dataset.featuredGlossReady === 'true'
      ) return;

      const originalText =
        title.textContent.trim();

      if (!originalText) return;

      title.setAttribute(
        'aria-label',
        originalText
      );

      const fragment =
        document.createDocumentFragment();

      const words =
        originalText.split(' ');

      let globalIndex = 0;

      words.forEach((wordText, wordIndex) => {

        const word =
          document.createElement('span');

        word.className = 'project-title-word';

        word.setAttribute(
          'aria-hidden',
          'true'
        );

        Array.from(wordText).forEach(character => {

          const letter =
            document.createElement('span');

          letter.className =
            'project-title-letter';

          letter.textContent = character;

          letter.dataset.letter = character;

          letter.style.setProperty(
            '--fp-letter-index',
            String(globalIndex)
          );

          word.appendChild(letter);

          globalIndex += 1;

        });

        fragment.appendChild(word);

        if (wordIndex < words.length - 1) {
          fragment.appendChild(
            document.createTextNode(' ')
          );
        }

      });

      title.replaceChildren(fragment);

      title.dataset.featuredGlossReady = 'true';

    });

    /* ======================================================
       29.03 — CARD INTERACTION
       ====================================================== */

    const resetCard = card => {

      card.style.setProperty(
        '--fp-reflect-x',
        '50%'
      );

      card.style.setProperty(
        '--fp-reflect-y',
        '18%'
      );

      card.style.setProperty(
        '--fp-rotate-x',
        '0deg'
      );

      card.style.setProperty(
        '--fp-rotate-y',
        '0deg'
      );

      const letters = card.querySelectorAll(
        '.project-title-letter'
      );

      letters.forEach(letter => {

        letter.style.setProperty(
          '--fp-letter-x',
          '0px'
        );

        letter.style.setProperty(
          '--fp-letter-y',
          '0px'
        );

        letter.style.setProperty(
          '--fp-letter-scale',
          '1'
        );

        letter.style.setProperty(
          '--fp-letter-rotate',
          '0deg'
        );

      });

      const chips = card.querySelectorAll(
        '.portfolio-project-tags span, .portfolio-project-type, .portfolio-index'
      );

      chips.forEach(chip => {

        chip.style.setProperty(
          '--fp-chip-x',
          '50%'
        );

        chip.style.setProperty(
          '--fp-chip-y',
          '18%'
        );

      });

    };

    cards.forEach(card => {

      if (
        card.dataset.featuredProjectInteractive === 'true'
      ) {

        return;

      }

      card.dataset.featuredProjectInteractive = 'true';

      const titleLetters = Array.from(
        card.querySelectorAll('.project-title-letter')
      );

      const chips = Array.from(
        card.querySelectorAll(
          '.portfolio-project-tags span, .portfolio-project-type, .portfolio-index'
        )
      );

      card.addEventListener(
        'pointermove',
        event => {

          if (
            reducedMotion.matches ||
            !finePointer.matches ||
            event.pointerType === 'touch'
          ) {
            return;
          }

          const rect = card.getBoundingClientRect();
          const boxes = titleLetters.map(letter => letter.getBoundingClientRect());

          const x = clamp(
            (event.clientX - rect.left) / Math.max(rect.width, 1),
            0,
            1
          );

          const y = clamp(
            (event.clientY - rect.top) / Math.max(rect.height, 1),
            0,
            1
          );

          card.style.setProperty(
            '--fp-reflect-x',
            `${(x * 100).toFixed(2)}%`
          );

          card.style.setProperty(
            '--fp-reflect-y',
            `${(y * 100).toFixed(2)}%`
          );

          const rotateX =
            (.5 - y) * 5.5;

          const rotateY =
            (x - .5) * 7.5;

          card.style.setProperty(
            '--fp-rotate-x',
            `${rotateX.toFixed(2)}deg`
          );

          card.style.setProperty(
            '--fp-rotate-y',
            `${rotateY.toFixed(2)}deg`
          );

          titleLetters.forEach((letter, i) => {
            const letterRect = boxes[i];

            const centerX =
              letterRect.left + letterRect.width / 2;

            const centerY =
              letterRect.top + letterRect.height / 2;

            const distanceX =
              event.clientX - centerX;

            const distanceY =
              event.clientY - centerY;

            const distance =
              Math.hypot(distanceX, distanceY);

            const influence =
              Math.max(0, 1 - distance / 120);

            const moveX =
              clamp(distanceX * .06, -5, 5) * influence;

            const moveY =
              -10 * influence;

            const scale =
              1 + influence * .12;

            const rotate =
              clamp(distanceX * .06, -5, 5) * influence;

            letter.style.setProperty(
              '--fp-letter-x',
              `${moveX.toFixed(2)}px`
            );

            letter.style.setProperty(
              '--fp-letter-y',
              `${moveY.toFixed(2)}px`
            );

            letter.style.setProperty(
              '--fp-letter-scale',
              scale.toFixed(3)
            );

            letter.style.setProperty(
              '--fp-letter-rotate',
              `${rotate.toFixed(2)}deg`
            );

          });

        },
        { passive: true }
      );

      card.addEventListener(
        'pointerleave',
        () => resetCard(card)
      );

      chips.forEach(chip => {

        chip.addEventListener(
          'pointermove',
          event => {

            if (
              reducedMotion.matches ||
              !finePointer.matches ||
              event.pointerType === 'touch'
            ) {
              return;
            }

            const rect =
              chip.getBoundingClientRect();

            const x = clamp(
              (event.clientX - rect.left) / Math.max(rect.width, 1),
              0,
              1
            );

            const y = clamp(
              (event.clientY - rect.top) / Math.max(rect.height, 1),
              0,
              1
            );

            chip.style.setProperty(
              '--fp-chip-x',
              `${(x * 100).toFixed(2)}%`
            );

            chip.style.setProperty(
              '--fp-chip-y',
              `${(y * 100).toFixed(2)}%`
            );

          },
          { passive: true }
        );

        chip.addEventListener(
          'pointerleave',
          () => {

            chip.style.setProperty(
              '--fp-chip-x',
              '50%'
            );

            chip.style.setProperty(
              '--fp-chip-y',
              '18%'
            );

          }
        );

      });

      resetCard(card);

    });

    /* ======================================================
       29.04 — GLOBAL RESET
       ====================================================== */

    const resetAll = () => {
      cards.forEach(resetCard);
    };

    window.addEventListener(
      'blur',
      resetAll
    );

    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(
        'change',
        resetAll
      );

      finePointer.addEventListener(
        'change',
        resetAll
      );

    }

  };

  /* ========================================================
     29.05 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      initializeFeaturedProjectEngine,
      { once: true }
    );

  } else {

    initializeFeaturedProjectEngine();

  }

})();

/* ==========================================================
   END OF MODULE 29 — FEATURED PROJECT INTERACTIVE GLOSS ENGINE
   ========================================================== */


   /* ==========================================================
   MODULE 35 — CONTINUOUS METALLIC TYPOGRAPHY ENGINE

   - Unified metallic text rendering
   - Remove fragmented letter animations
   - Smooth title entrance animation
   - Pointer and keyboard input detection
   - Preserve existing gallery functionality
   - No external libraries
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     35.01 — INITIALIZATION
     ======================================================== */

  const initializeSmoothTypography = () => {

    const portfolio =
      document.getElementById('portfolio');

    if (!portfolio) return;

    if (
      portfolio.dataset.smoothTypographyReady === 'true'
    ) return;

    portfolio.dataset.smoothTypographyReady = 'true';

    const reducedMotion = window.matchMedia(

      '(prefers-reduced-motion: reduce)'

    );

    const titles = [

      ...portfolio.querySelectorAll(

        '#portfolioMainTitle, ' +

        '.portfolio-featured-project .portfolio-project-name'

      )

    ];


    /* ======================================================
       35.02 — UNIFIED TITLE STRUCTURE
       ====================================================== */

    titles.forEach(title => {

      const originalText =

        title.textContent

          .trim()

          .replace(/\s+/g, ' ');

      if (!originalText) return;

      /*
         Cancel old animations before removing
         individual letter wrappers.
      */

      if (
        typeof title.getAnimations === 'function'
      ) {

        title.getAnimations({

          subtree: true

        }).forEach(animation => {

          animation.cancel();

        });

      }

      title.replaceChildren(

        document.createTextNode(originalText)

      );

      title.setAttribute(

        'aria-label',

        originalText

      );

      title.classList.add(

        'smooth-metallic-title'

      );

    });


    /* ======================================================
       35.03 — SMOOTH TITLE ENTRANCE ANIMATION
       ====================================================== */

    const activeAnimations = new WeakMap();

    const animateTitle = title => {

      if (

        reducedMotion.matches ||

        typeof title.animate !== 'function'

      ) return;

      const previousAnimation =

        activeAnimations.get(title);

      if (previousAnimation) {

        previousAnimation.cancel();

      }

      const animation = title.animate(

        [

          {

            opacity: 0,

            translate: '0 16px'

          },

          {

            opacity: 1,

            translate: '0 0'

          }

        ],

        {

          duration: 850,

          easing:

            'cubic-bezier(.22, 1, .36, 1)',

          fill: 'none'

        }

      );

      activeAnimations.set(

        title,

        animation

      );

    };


    /* ======================================================
       35.04 — VIEWPORT ENTRANCE OBSERVER
       ====================================================== */

    if ('IntersectionObserver' in window) {

      const observer = new IntersectionObserver(

        entries => {

          entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            animateTitle(entry.target);

            observer.unobserve(entry.target);

          });

        },

        {

          threshold: .15

        }

      );

      titles.forEach(title => {

        observer.observe(title);

      });

    } else {

      titles.forEach(animateTitle);

    }


    /* ======================================================
       35.05 — POINTER INPUT DETECTION

       Remove white focus rings during mouse interaction.
       ====================================================== */

    document.addEventListener(

      'pointerdown',

      () => {

        portfolio.dataset.inputMode = 'pointer';

      },

      {

        capture: true,

        passive: true

      }

    );


    /* ======================================================
       35.06 — KEYBOARD INPUT DETECTION
       ====================================================== */

    document.addEventListener(

      'keydown',

      event => {

        if (

          event.key === 'Tab' ||

          event.key === 'ArrowLeft' ||

          event.key === 'ArrowRight' ||

          event.key === 'ArrowUp' ||

          event.key === 'ArrowDown'

        ) {

          portfolio.dataset.inputMode = 'keyboard';

        }

      },

      { capture: true }

    );


    /* ======================================================
       35.07 — REMOVE OLD CLICK WAVE ELEMENTS
       ====================================================== */

    portfolio.querySelectorAll(

      '.click-wave'

    ).forEach(element => {

      element.remove();

    });


    /* ======================================================
       35.08 — REDUCED MOTION SUPPORT
       ====================================================== */

    const resetMotion = () => {

      if (!reducedMotion.matches) return;

      titles.forEach(title => {

        const animation =

          activeAnimations.get(title);

        if (animation) {

          animation.cancel();

        }

      });

    };

    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(

        'change',

        resetMotion

      );

    }

  };


  /* ========================================================
     35.09 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeSmoothTypography,

      { once: true }

    );

  } else {

    initializeSmoothTypography();

  }

})();


/* ==========================================================
   END OF MODULE 35 — CONTINUOUS METALLIC TYPOGRAPHY ENGINE
   ========================================================== */

   /* ==========================================================
   MODULE 36 — GLOSSY TEXT DATA SYNC

   - Sync visible title text into data attribute
   - Enables ::before and ::after glossy overlay
   - Supports multiline project title
   - No external libraries
   ========================================================== */

(() => {

  'use strict';

  const initializeGlossyTextData = () => {

    const portfolio = document.getElementById('portfolio');

    if (!portfolio) return;

    if (portfolio.dataset.glossyTextDataReady === 'true') return;

    portfolio.dataset.glossyTextDataReady = 'true';

    const targets = [
      portfolio.querySelector('#portfolioMainTitle'),
      portfolio.querySelector('.portfolio-featured-project .portfolio-project-name')
    ].filter(Boolean);

    const applyGlossyData = (element) => {

      const text = element.innerText
        .replace(/\r/g, '')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n[ \t]+/g, '\n')
        .replace(/[ \t]{2,}/g, ' ')
        .trim();

      if (!text) return;

      element.classList.add('smooth-metallic-title');
      element.setAttribute('data-shine-text', text);
      element.setAttribute('aria-label', text);
    };

    targets.forEach(applyGlossyData);

    const observer = new MutationObserver(() => {
      targets.forEach(applyGlossyData);
    });

    targets.forEach((element) => {
      observer.observe(element, {
        childList: true,
        characterData: true,
        subtree: true
      });
    });

  };

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      initializeGlossyTextData,
      { once: true }
    );
  } else {
    initializeGlossyTextData();
  }

})();

/* ==========================================================
   END OF MODULE 36 — GLOSSY TEXT DATA SYNC
   ========================================================== */

   /* ==========================================================
   MODULE 37 — PAGE 03 TYPOGRAPHY SYNCHRONIZATION ENGINE

   - Read actual Education heading typography
   - Synchronize Portofolio heading
   - Synchronize featured project heading
   - Exact responsive font matching
   - Prevent conflicting text layers
   - Preserve existing layout and functionality
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     37.01 — INITIALIZATION
     ======================================================== */

  const initializeTypographySync = () => {

    const portfolio =
      document.getElementById('portfolio');

    const reference =
      document.querySelector(
        '#experience .journey-column-heading h2'
      );

    if (!portfolio || !reference) return;

    if (
      portfolio.dataset.page03TypographyReady === 'true'
    ) return;

    portfolio.dataset.page03TypographyReady = 'true';

    const titles = Array.from(

      portfolio.querySelectorAll(

        '#portfolioMainTitle, ' +

        '.portfolio-featured-project .portfolio-project-name'

      )

    );


    /* ======================================================
       37.02 — READ ACTUAL PAGE 03 FONT SETTINGS
       ====================================================== */

    const synchronizeTypography = () => {

      const referenceStyle =
        window.getComputedStyle(reference);

      const typography = {

        '--pf99-font-family':
          referenceStyle.fontFamily,

        '--pf99-font-size':
          referenceStyle.fontSize,

        '--pf99-font-weight':
          referenceStyle.fontWeight,

        '--pf99-line-height':
          referenceStyle.lineHeight,

        '--pf99-letter-spacing':
          referenceStyle.letterSpacing

      };

      Object.entries(typography).forEach(

        ([property, value]) => {

          portfolio.style.setProperty(
            property,
            value
          );

        }

      );

      titles.forEach(title => {

        title.classList.add(
          'smooth-metallic-title'
        );

      });

    };


    /* ======================================================
       37.03 — SMOOTH RESPONSIVE SYNCHRONIZATION
       ====================================================== */

    let frame = 0;

    const scheduleSynchronization = () => {

      if (frame) return;

      frame = requestAnimationFrame(() => {

        frame = 0;

        synchronizeTypography();

      });

    };

    window.addEventListener(

      'resize',

      scheduleSynchronization,

      { passive: true }

    );


    /* ======================================================
       37.04 — FONT LOADING PROTECTION
       ====================================================== */

    if (document.fonts && document.fonts.ready) {

      document.fonts.ready.then(
        scheduleSynchronization
      );

    }


    /* ======================================================
       37.05 — RESPONSIVE REFERENCE OBSERVER
       ====================================================== */

    if ('ResizeObserver' in window) {

      const observer = new ResizeObserver(

        scheduleSynchronization

      );

      observer.observe(reference);

    }


    /* ======================================================
       37.06 — INITIAL TYPOGRAPHY SYNCHRONIZATION
       ====================================================== */

    synchronizeTypography();

  };


  /* ========================================================
     37.07 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeTypographySync,

      { once: true }

    );

  } else {

    initializeTypographySync();

  }

})();


/* ==========================================================
   END OF MODULE 37 — PAGE 03 TYPOGRAPHY SYNCHRONIZATION ENGINE
   ========================================================== */

   /* ==========================================================
   MODULE 38 — PAGE 03 PROJECT CONTENT TYPOGRAPHY MATCH

   - Match Education & Experience typography
   - Synchronize project subtitle
   - Synchronize project description
   - Synchronize technology tag typography
   - Exact responsive font size matching
   - Preserve existing glossy effects
   - Preserve card layout and gallery functionality
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     38.01 — INITIALIZATION
     ======================================================== */

  const initializeProjectTypography = () => {

    const portfolio = document.getElementById(
      'portfolio'
    );

    const experience = document.getElementById(
      'experience'
    );

    if (!portfolio || !experience) return;

    if (
      portfolio.dataset.projectTypographyReady === 'true'
    ) return;

    portfolio.dataset.projectTypographyReady = 'true';


    /* ======================================================
       38.02 — PAGE 03 TYPOGRAPHY REFERENCES
       ====================================================== */

    const references = [

      {

        source:
          '.journey-panel-education .journey-item-title span',

        target:
          '.portfolio-featured-project .portfolio-project-subtitle'

      },

      {

        source:
          '.journey-description',

        target:
          '.portfolio-featured-project .portfolio-project-description'

      },

      {

        source:
          '.journey-tags span',

        target:
          '.portfolio-featured-project .portfolio-project-tags span'

      }

    ];


    /* ======================================================
       38.03 — EXACT FONT PROPERTIES
       ====================================================== */

    const typographyProperties = [

      'font-family',

      'font-size',

      'font-weight',

      'font-style',

      'line-height',

      'letter-spacing',

      'word-spacing',

      'font-kerning'

    ];


    /* ======================================================
       38.04 — TYPOGRAPHY SYNCHRONIZATION
       ====================================================== */

    const synchronizeTypography = () => {

      references.forEach(({ source, target }) => {

        const reference =
          experience.querySelector(source);

        if (!reference) return;

        const referenceStyle =
          window.getComputedStyle(reference);

        const properties = typographyProperties.map(
          property => [

            property,

            referenceStyle.getPropertyValue(property)

          ]
        );

        const elements =
          portfolio.querySelectorAll(target);

        elements.forEach(element => {

          properties.forEach(([property, value]) => {

            if (!value) return;

            element.style.setProperty(

              property,

              value,

              'important'

            );

          });

        });

      });

    };


    /* ======================================================
       38.05 — RESPONSIVE FONT SYNCHRONIZATION
       ====================================================== */

    let frame = 0;

    const scheduleSynchronization = () => {

      if (frame) return;

      frame = requestAnimationFrame(() => {

        frame = 0;

        synchronizeTypography();

      });

    };

    window.addEventListener(

      'resize',

      scheduleSynchronization,

      { passive: true }

    );


    /* ======================================================
       38.06 — FONT LOADING PROTECTION
       ====================================================== */

    if (document.fonts && document.fonts.ready) {

      document.fonts.ready.then(

        scheduleSynchronization

      );

    }


    /* ======================================================
       38.07 — THEME CHANGE SYNCHRONIZATION
       ====================================================== */

    const themeObserver = new MutationObserver(

      scheduleSynchronization

    );

    themeObserver.observe(

      document.documentElement,

      {

        attributes: true,

        attributeFilter: ['class']

      }

    );


    /* ======================================================
       38.08 — INITIAL TYPOGRAPHY APPLICATION
       ====================================================== */

    synchronizeTypography();

  };


  /* ========================================================
     38.09 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeProjectTypography,

      { once: true }

    );

  } else {

    initializeProjectTypography();

  }

})();


/* ==========================================================
   END OF MODULE 38 — PAGE 03 PROJECT CONTENT TYPOGRAPHY MATCH
   ========================================================== */

   /* ==========================================================
   MODULE 39 — DYNAMIC PROJECT CAROUSEL ENGINE

   - Automatic project card detection
   - Previous and next project navigation
   - Infinite circular navigation
   - Automatic arrow visibility
   - Dynamic project addition support
   - Preserve existing DOM and event listeners
   - No external libraries
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     39.01 — INITIALIZATION
     ======================================================== */

  const initializeProjectCarousel = () => {

    const panel = document.getElementById(

      'portfolioProjects'

    );

    if (!panel) return;

    if (
      panel.dataset.projectCarouselReady === 'true'
    ) return;

    panel.dataset.projectCarouselReady = 'true';

    panel.classList.add('pf-project-carousel');


    /* ======================================================
       39.02 — PROJECT CAROUSEL STATE
       ====================================================== */

    let projects = [];

    let activeIndex = 0;

    let activeProject = null;


    /* ======================================================
       39.03 — CREATE MINIMAL SVG ARROW
       ====================================================== */

    const createArrow = direction => {

      const button =
        document.createElement('button');

      button.type = 'button';

      button.className =

        'pf-project-arrow ' +

        (
          direction === 'previous'

            ? 'pf-project-previous'

            : 'pf-project-next'
        );

      const label =

        direction === 'previous'

          ? 'Previous project'

          : 'Next project';

      button.setAttribute(

        'aria-label',

        label

      );

      button.title = label;

      button.hidden = true;

      const path =

        direction === 'previous'

          ? 'M15 4L7 12L15 20'

          : 'M9 4L17 12L9 20';

      button.innerHTML = `

        <svg

          viewBox="0 0 24 24"

          aria-hidden="true"

          focusable="false"

        >

          <path d="${path}"/>

        </svg>

      `;

      return button;

    };


    /* ======================================================
       39.04 — CREATE PROJECT NAVIGATION
       ====================================================== */

    const previousButton =

      createArrow('previous');

    const nextButton =

      createArrow('next');

    panel.append(

      previousButton,

      nextButton

    );


    /* ======================================================
       39.05 — ACCESSIBLE PROJECT STATUS
       ====================================================== */

    const status =

      document.createElement('span');

    status.className = 'pf-project-status';

    status.setAttribute(

      'aria-live',

      'polite'

    );

    status.setAttribute(

      'aria-atomic',

      'true'

    );

    panel.appendChild(status);


    /* ======================================================
       39.06 — AUTOMATIC PROJECT DETECTION
       ====================================================== */

    const detectProjects = () => {

      projects = Array.from(

        panel.children

      ).filter(element =>

        element.matches(

          '.portfolio-featured-project'

        )

      );

      const previousIndex =

        projects.indexOf(activeProject);

      activeIndex = previousIndex >= 0

        ? previousIndex

        : Math.max(

            0,

            Math.min(
              activeIndex,
              projects.length - 1
            )

          );

    };


    /* ======================================================
       39.07 — AUTOMATIC ARROW VISIBILITY
       ====================================================== */

    const updateArrowVisibility = () => {

      const multipleProjects =

        projects.length > 1;

      previousButton.hidden =

        !multipleProjects;

      nextButton.hidden =

        !multipleProjects;

      panel.classList.toggle(

        'pf-has-multiple',

        multipleProjects

      );

    };


    /* ======================================================
       39.08 — DISPLAY ACTIVE PROJECT
       ====================================================== */

    const displayProject = () => {

      projects.forEach((project, index) => {

        const isActive =

          index === activeIndex;

        project.hidden = !isActive;

        if (!isActive) {

          project.setAttribute('inert', '');

        } else {

          project.removeAttribute('inert');

        }

      });

      activeProject =

        projects[activeIndex] || null;

      if (activeProject) {

        const heading =

          activeProject.querySelector(

            '.portfolio-project-name'

          );

        const name =

          heading?.textContent.trim() || '';

        status.textContent =

          `Project ${activeIndex + 1} ` +

          `of ${projects.length}. ${name}`;

      } else {

        status.textContent = '';

      }

      updateArrowVisibility();

    };


    /* ======================================================
       39.09 — PROJECT SWITCHING
       ====================================================== */

    const navigateProject = direction => {

      if (projects.length <= 1) return;

      /*
         Circular navigation:
         Last project -> First project
         First project -> Last project
      */

      activeIndex = (

        activeIndex +

        direction +

        projects.length

      ) % projects.length;

      displayProject();

    };


    /* ======================================================
       39.10 — PREVIOUS AND NEXT EVENTS
       ====================================================== */

    previousButton.addEventListener(

      'click',

      () => navigateProject(-1)

    );

    nextButton.addEventListener(

      'click',

      () => navigateProject(1)

    );


    /* ======================================================
       39.11 — DYNAMIC PROJECT ADDITION OBSERVER
       ====================================================== */

    const projectObserver =

      new MutationObserver(() => {

        detectProjects();

        displayProject();

      });

    projectObserver.observe(

      panel,

      {

        childList: true

      }

    );


    /* ======================================================
       39.12 — INITIAL PROJECT DISPLAY
       ====================================================== */

    detectProjects();

    displayProject();

  };


  /* ========================================================
     39.13 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeProjectCarousel,

      { once: true }

    );

  } else {

    initializeProjectCarousel();

  }

})();


/* ==========================================================
   END OF MODULE 39 — DYNAMIC PROJECT CAROUSEL ENGINE
   ========================================================== */


   /* ==========================================================
   MODULE 41 — CINEMATIC PORTFOLIO INTERACTION ENGINE

   - Viewport entrance and exit detection
   - Dynamic project entrance
   - Gallery cover and image transitions
   - Previous image crossfade
   - Staggered thumbnail entrance
   - Magnetic cursor interaction
   - Animation cancellation protection
   - Reduced motion support
   - No external libraries
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     41.01 — INITIALIZATION
     ======================================================== */

  const initializePortfolioMotion = () => {

    const portfolio =
      document.getElementById('portfolio');

    if (!portfolio) return;

    if (
      portfolio.dataset.cinematicMotionReady === 'true'
    ) return;

    portfolio.dataset.cinematicMotionReady = 'true';

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    );

    const easing =
      'cubic-bezier(.22, 1, .36, 1)';

    const animations = new Map();

    const imageStates = new WeakMap();

    let visibleElements = new Set();

    portfolio.classList.add('pf103-ready');


    /* ======================================================
       41.02 — REUSABLE CINEMATIC ANIMATION
       ====================================================== */

    const animateEntrance = (
      element,
      {
        duration = 550,
        delay = 0,
        y = 12,
        scale = 1
      } = {}
    ) => {

      if (
        !element ||
        reducedMotion.matches ||
        typeof element.animate !== 'function'
      ) return;

      const previousAnimation =
        animations.get(element);

      if (previousAnimation) {

        previousAnimation.cancel();

      }

      const animation = element.animate(

        [

          {
            '--pf103-opacity': '0',
            '--pf103-y': `${y}px`,
            '--pf103-scale': `${scale}`
          },

          {
            '--pf103-opacity': '1',
            '--pf103-y': '0px',
            '--pf103-scale': '1'
          }

        ],

        {

          duration,

          delay,

          easing,

          fill: 'backwards'

        }

      );

      animations.set(element, animation);

      const cleanup = () => {

        if (
          animations.get(element) === animation
        ) {

          animations.delete(element);

        }

      };

      animation.onfinish = cleanup;

      animation.oncancel = cleanup;

    };


    /* ======================================================
       41.03 — SECTION MOTION ELEMENTS
       ====================================================== */

    const heading = portfolio.querySelector(
      '.portfolio-section-heading-new'
    );

    const tabs = portfolio.querySelector(
      '.portfolio-tabs'
    );

    if (heading) {

      heading.dataset.pf103Motion = 'heading';

    }

    if (tabs) {

      tabs.dataset.pf103Motion = 'tabs';

    }

    portfolio.querySelectorAll(
      '.portfolio-tab-panel'
    ).forEach(panel => {

      panel.dataset.pf103Motion = 'panel';

    });


    /* ======================================================
       41.04 — VIEWPORT ENTRANCE AND EXIT
       ====================================================== */

    const updateViewportState = isVisible => {

      portfolio.dataset.pf103Visible =

        reducedMotion.matches

          ? 'true'

          : String(isVisible);

    };

    if ('IntersectionObserver' in window) {

      const viewportObserver =
        new IntersectionObserver(

          entries => {

            entries.forEach(entry => {

              updateViewportState(
                entry.isIntersecting
              );

            });

          },

          {

            root: null,

            rootMargin: '-10% 0px -10% 0px',

            threshold: 0

          }

        );

      viewportObserver.observe(portfolio);

      const rect =
        portfolio.getBoundingClientRect();

      updateViewportState(

        rect.bottom > window.innerHeight * .1 &&

        rect.top < window.innerHeight * .9

      );

    } else {

      updateViewportState(true);

    }


    /* ======================================================
       41.05 — VISIBILITY PROTECTION
       ====================================================== */

    const isVisible = element => {

      return Boolean(

        element &&

        !element.closest('[hidden]') &&

        element.getClientRects().length

      );

    };


    /* ======================================================
       41.06 — STAGGERED THUMBNAIL ANIMATION
       ====================================================== */

    const animateThumbnails = gallery => {

      const thumbnails = gallery.querySelectorAll(
        '.pg-thumbnail'
      );

      thumbnails.forEach((thumbnail, index) => {

        animateEntrance(

          thumbnail,

          {

            duration: 420,

            delay: Math.min(index * 35, 280),

            y: 6,

            scale: .95

          }

        );

      });

    };


    /* ======================================================
       41.07 — PREVIOUS IMAGE LAYER CLEANUP
       ====================================================== */

    const removeGhost = state => {

      if (!state.ghost) return;

      state.ghost.remove();

      state.ghost = null;

    };


    /* ======================================================
       41.08 — STORE CURRENT IMAGE GEOMETRY
       ====================================================== */

    const captureImage = image => {

      return {

        src: image.currentSrc || image.src,

        left: image.offsetLeft,

        top: image.offsetTop,

        width: image.offsetWidth,

        height: image.offsetHeight

      };

    };


    /* ======================================================
       41.09 — CREATE PREVIOUS IMAGE CROSSFADE LAYER
       ====================================================== */

    const createGhost = (stage, state) => {

      removeGhost(state);

      if (

        !state.last ||

        reducedMotion.matches

      ) return;

      const previous = state.last;

      const ghost = document.createElement('img');

      ghost.className = 'pf103-photo-ghost';

      ghost.src = previous.src;

      ghost.alt = '';

      ghost.draggable = false;

      ghost.setAttribute('aria-hidden', 'true');

      Object.assign(

        ghost.style,

        {

          left: `${previous.left}px`,

          top: `${previous.top}px`,

          width: `${previous.width}px`,

          height: `${previous.height}px`

        }

      );

      stage.appendChild(ghost);

      state.ghost = ghost;

    };


    /* ======================================================
       41.10 — PREVIOUS IMAGE EXIT ANIMATION
       ====================================================== */

    const animateGhostExit = state => {

      const ghost = state.ghost;

      if (!ghost) return;

      if (

        reducedMotion.matches ||

        typeof ghost.animate !== 'function'

      ) {

        removeGhost(state);

        return;

      }

      const animation = ghost.animate(

        [

          {

            opacity: 1,

            scale: '1'

          },

          {

            opacity: 0,

            scale: '.97'

          }

        ],

        {

          duration: 420,

          easing,

          fill: 'forwards'

        }

      );

      animation.onfinish = () => {

        ghost.remove();

        if (state.ghost === ghost) {

          state.ghost = null;

        }

      };

    };


    /* ======================================================
       41.11 — MAIN IMAGE TRANSITION ENGINE
       ====================================================== */

    const synchronizeMainImage = image => {

      const stage = image.closest(
        '.pg-image-stage'
      );

      if (!stage) return;

      let state = imageStates.get(image);

      if (!state) {

        state = {

          requested: null,

          last: null,

          ghost: null,

          pending: false

        };

        imageStates.set(image, state);

      }

      const videoActive = stage.classList.contains(
        'pg-video-active'
      );

      if (

        !isVisible(image) ||

        videoActive ||

        !image.getAttribute('src')

      ) {

        removeGhost(state);

        state.requested = null;

        state.last = null;

        state.pending = false;

        image.classList.remove(
          'pf103-image-pending'
        );

        return;

      }

      const requestedSource = image.src;

      const sourceChanged =

        state.requested !== requestedSource;

      if (sourceChanged) {

        state.requested = requestedSource;

        state.pending = true;

        if (!reducedMotion.matches) {

          createGhost(stage, state);

          image.classList.add(
            'pf103-image-pending'
          );

        }

      }

      /*
         Wait until the actual image is loaded.
         Prevent flashing or broken transitions.
      */

      if (!image.complete) return;

      if (!image.naturalWidth) {

        removeGhost(state);

        state.last = null;

        state.pending = false;

        image.classList.remove(
          'pf103-image-pending'
        );

        return;

      }

      if (state.pending || !state.last) {

        state.pending = false;

        image.classList.remove(
          'pf103-image-pending'
        );

        animateEntrance(

          image,

          {

            duration: 600,

            delay: 0,

            y: 0,

            scale: .96

          }

        );

        animateGhostExit(state);

      }

      state.last = captureImage(image);

    };


    /* ======================================================
       41.12 — GALLERY COVER IMAGE ANIMATION
       ====================================================== */

    const animateCover = cover => {

      const image = cover.querySelector(
        '.pg-cover-image'
      );

      if (!image) return;

      if (

        image.complete &&

        image.naturalWidth

      ) {

        animateEntrance(

          image,

          {

            duration: 650,

            delay: 30,

            y: 0,

            scale: .96

          }

        );

      }

    };


    /* ======================================================
       41.13 — DETECT NEWLY VISIBLE CONTENT
       ====================================================== */

    const synchronizeContent = () => {

      const candidates =
        portfolio.querySelectorAll(

          '.portfolio-tab-panel, ' +

          '.portfolio-featured-project, ' +

          '.portfolio-training-card, ' +

          '.portfolio-tech-card, ' +

          '.pg-cover-view, ' +

          '.pg-gallery-view, ' +

          '.pg-video-container'

        );

      const currentVisible = new Set();

      candidates.forEach(element => {

        // Do not stack legacy entrance animations on Skills & Tools.
        if (element.closest('#portfolioTech')) return;
        if (!isVisible(element)) return;

        currentVisible.add(element);

        if (visibleElements.has(element)) return;

        animateEntrance(

          element,

          {

            duration: 550,

            y: 10

          }

        );

        if (element.matches('.pg-gallery-view')) {

          animateThumbnails(element);

        }

        if (element.matches('.pg-cover-view')) {

          animateCover(element);

        }

      });

      visibleElements = currentVisible;

      portfolio.querySelectorAll(
        '.pg-main-image'
      ).forEach(synchronizeMainImage);

    };


    /* ======================================================
       41.14 — REQUEST ANIMATION FRAME SYNCHRONIZATION
       ====================================================== */

    let contentFrame = 0;

    const scheduleContent = () => {

      if (contentFrame) return;

      contentFrame = requestAnimationFrame(() => {

        contentFrame = 0;

        synchronizeContent();

      });

    };


    /* ======================================================
       41.15 — IMAGE LOAD AND ERROR DETECTION
       ====================================================== */

    portfolio.addEventListener(

      'load',

      event => {

        const image = event.target;

        if (!(image instanceof HTMLImageElement)) {

          return;

        }

        if (image.matches('.pg-main-image')) {

          scheduleContent();

        }

        if (

          image.matches('.pg-cover-image') &&

          isVisible(image)

        ) {

          animateEntrance(

            image,

            {

              duration: 650,

              y: 0,

              scale: .96

            }

          );

        }

      },

      true

    );

    portfolio.addEventListener(

      'error',

      event => {

        if (

          event.target instanceof HTMLImageElement &&

          event.target.matches('.pg-main-image')

        ) {

          scheduleContent();

        }

      },

      true

    );


    /* ======================================================
       41.16 — GALLERY AND PROJECT STATE OBSERVER
       ====================================================== */

    const contentObserver = new MutationObserver(

      records => {

        const relevant = records.some(record => {

          if (record.type === 'childList') {

            return true;

          }

          if (

            record.attributeName === 'class' &&

            !record.target.matches('.pg-image-stage')

          ) {

            return false;

          }

          return true;

        });

        if (relevant) {

          scheduleContent();

        }

      }

    );

    contentObserver.observe(

      portfolio,

      {

        childList: true,

        subtree: true,

        attributes: true,

        attributeFilter: [

          'hidden',

          'src',

          'class'

        ]

      }

    );


    /* ======================================================
       41.17 — MAGNETIC INTERACTION CONFIGURATION
       ====================================================== */

    const magneticSelector = [

      '#portfolioMainTitle',

      '.portfolio-project-name',

      '.portfolio-tab',

      '.pg-open-gallery',

      '.pg-back-cover',

      '.pg-expand-image',

      '.pg-arrow',

      '.pf-project-arrow'

    ].join(', ');

    let activeMagnetic = null;

    let pointerFrame = 0;

    let pointerX = 0;

    let pointerY = 0;


    /* ======================================================
       41.18 — RESET MAGNETIC POSITION
       ====================================================== */

    const resetMagnetic = () => {

      if (activeMagnetic) {

        activeMagnetic.style.removeProperty(
          '--pf103-mx'
        );

        activeMagnetic.style.removeProperty(
          '--pf103-my'
        );

      }

      activeMagnetic = null;

    };


    /* ======================================================
       41.19 — SMOOTH MAGNETIC CURSOR RESPONSE
       ====================================================== */

    const updateMagnetic = () => {

      pointerFrame = 0;

      if (

        !activeMagnetic ||

        reducedMotion.matches ||

        !finePointer.matches

      ) return;

      const rect =
        activeMagnetic.getBoundingClientRect();

      const relativeX =

        (pointerX - rect.left) /

        Math.max(rect.width, 1) -

        .5;

      const relativeY =

        (pointerY - rect.top) /

        Math.max(rect.height, 1) -

        .5;

      const isTitle = activeMagnetic.matches(

        '#portfolioMainTitle, ' +

        '.portfolio-project-name'

      );

      const strength = isTitle ? 5 : 9;

      const x = Math.max(

        -strength / 2,

        Math.min(

          strength / 2,

          relativeX * strength

        )

      );

      const y = Math.max(

        -strength / 2,

        Math.min(

          strength / 2,

          relativeY * strength

        )

      );

      activeMagnetic.style.setProperty(

        '--pf103-mx',

        `${x.toFixed(2)}px`

      );

      activeMagnetic.style.setProperty(

        '--pf103-my',

        `${y.toFixed(2)}px`

      );

    };


    /* ======================================================
       41.20 — POINTER MOVEMENT ENGINE
       ====================================================== */

    portfolio.addEventListener(

      'pointermove',

      event => {

        if (

          reducedMotion.matches ||

          !finePointer.matches ||

          event.pointerType === 'touch'

        ) return;

        const target = event.target.closest(
          magneticSelector
        );

        if (!target) {

          resetMagnetic();

          return;

        }

        if (activeMagnetic !== target) {

          resetMagnetic();

          activeMagnetic = target;

        }

        pointerX = event.clientX;

        pointerY = event.clientY;

        if (!pointerFrame) {

          pointerFrame = requestAnimationFrame(

            updateMagnetic

          );

        }

      },

      { passive: true }

    );

    portfolio.addEventListener(

      'pointerout',

      event => {

        if (!activeMagnetic) return;

        if (

          !event.relatedTarget ||

          !activeMagnetic.contains(event.relatedTarget)

        ) {

          resetMagnetic();

        }

      }

    );

    portfolio.addEventListener(

      'pointerleave',

      resetMagnetic

    );


    /* ======================================================
       41.21 — RESPONSIVE MOTION SYNCHRONIZATION
       ====================================================== */

    window.addEventListener(

      'resize',

      scheduleContent,

      { passive: true }

    );


    /* ======================================================
       41.22 — REDUCED MOTION SUPPORT
       ====================================================== */

    const handleMotionPreference = () => {

      if (reducedMotion.matches) {

        animations.forEach(animation => {

          animation.cancel();

        });

        animations.clear();

        resetMagnetic();

        updateViewportState(true);

        portfolio.querySelectorAll(
          '.pg-main-image'
        ).forEach(image => {

          image.classList.remove(
            'pf103-image-pending'
          );

          const state = imageStates.get(image);

          if (state) {

            removeGhost(state);

            state.pending = false;

          }

        });

      }

      scheduleContent();

    };

    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(

        'change',

        handleMotionPreference

      );

    }


    /* ======================================================
       41.23 — INITIAL CONTENT REVEAL
       ====================================================== */

    scheduleContent();

  };


  /* ========================================================
     41.24 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializePortfolioMotion,

      { once: true }

    );

  } else {

    initializePortfolioMotion();

  }

})();


/* ==========================================================
   END OF MODULE 41 — CINEMATIC PORTFOLIO INTERACTION ENGINE
   ========================================================== */


   /* ==========================================================
   MODULE 43 — ADVANCED CINEMATIC SCROLL MOTION ENGINE

   - Strong visible entrance and exit
   - Smooth frame-based interpolation
   - Cinematic scale and fade
   - Directional scroll response
   - Automatic entrance replay
   - Independent element motion
   - Responsive viewport detection
   - Preserve existing interactions
   - No external libraries
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     43.01 — INITIALIZATION
     ======================================================== */

  const initializeAdvancedPortfolioMotion = () => {

    const portfolio = document.getElementById(
      'portfolio'
    );

    if (!portfolio) return;

    const container = portfolio.querySelector(
      '.portfolio-container'
    );

    if (!container) return;

    if (
      portfolio.dataset.advancedMotionReady === 'true'
    ) return;

    portfolio.dataset.advancedMotionReady = 'true';

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );


    /* ======================================================
       43.02 — PREMIUM MOTION CONFIGURATION
       ====================================================== */

    const config = {

      entranceDistance: 340,

      exitDistance: 280,

      translateDistance: 60,

      minimumScale: .94,

      maximumBlur: 1.2,

      entranceSmoothness: 175,

      exitSmoothness: 105

    };


    /* ======================================================
       43.03 — PORTFOLIO MOTION ELEMENTS
       ====================================================== */

    const selector = [

      '.portfolio-section-heading-new',

      '.portfolio-tabs',

      '.portfolio-tab-panel'

    ].join(', ');

    const getElements = () => {

      return Array.from(container.children)

        .filter(element =>

          element.matches(selector)

        );

    };

    const states = new WeakMap();


    /* ======================================================
       43.04 — INTERPOLATION UTILITIES
       ====================================================== */

    const clamp = (value, min, max) =>

      Math.max(min, Math.min(max, value));

    const lerp = (start, end, amount) =>

      start + (end - start) * amount;

    const smoothStep = value =>

      value * value * (3 - 2 * value);


    /* ======================================================
       43.05 — STABLE ELEMENT GEOMETRY
       ====================================================== */

    const getGeometry = element => {

      let absoluteTop = 0;

      let current = element;

      while (current) {

        absoluteTop += current.offsetTop || 0;

        current = current.offsetParent;

      }

      const top = absoluteTop - window.scrollY;

      return {

        top,

        bottom: top + element.offsetHeight,

        height: element.offsetHeight

      };

    };


    /* ======================================================
       43.06 — ADVANCED VIEWPORT PROGRESS
       ====================================================== */

    const calculateTarget = element => {

      if (reducedMotion.matches) {

        return {

          opacity: 1,

          y: 0,

          scale: 1,

          blur: 0

        };

      }

      const geometry = getGeometry(element);

      const viewportHeight = window.innerHeight;

      const isPanel = element.matches(
        '.portfolio-tab-panel'
      );

      const isHeading = element.matches(
        '.portfolio-section-heading-new'
      );

      const safeTop = Math.min(

        85,

        viewportHeight * .10

      );

      const entranceRange = Math.min(

        config.entranceDistance,

        viewportHeight * .42

      );

      const exitRange = Math.min(

        isPanel

          ? config.exitDistance

          : isHeading

            ? 140

            : 180,

        viewportHeight * .34

      );

      const topDistance =

        geometry.bottom - safeTop;

      const bottomDistance =

        viewportHeight - geometry.top;

      const topProgress = clamp(

        topDistance / exitRange,

        0,

        1

      );

      const bottomProgress = clamp(

        bottomDistance / entranceRange,

        0,

        1

      );

      const progress = smoothStep(

        Math.min(topProgress, bottomProgress)

      );

      const direction =

        topProgress < bottomProgress

          ? -1

          : 1;

      const intensity =

        1 - progress;

      return {

        opacity: progress,

        y:

          direction *

          intensity *

          config.translateDistance,

        scale:

          1 -

          intensity *

          (1 - config.minimumScale),

        blur:

          intensity *

          config.maximumBlur

      };

    };


    /* ======================================================
       43.07 — APPLY CINEMATIC VALUES
       ====================================================== */

    const render = (element, state) => {

      element.style.setProperty(

        '--pf105-opacity',

        state.opacity.toFixed(4)

      );

      element.style.setProperty(

        '--pf105-y',

        `${state.y.toFixed(2)}px`

      );

      element.style.setProperty(

        '--pf105-scale',

        state.scale.toFixed(4)

      );

      element.style.setProperty(

        '--pf105-blur',

        `${state.blur.toFixed(2)}px`

      );

    };


    /* ======================================================
       43.08 — INITIAL POP-UP STATE
       ====================================================== */

    const createState = () => ({

      opacity: 0,

      y: config.translateDistance,

      scale: config.minimumScale,

      blur: config.maximumBlur

    });


         /* ======================================================
       43.09 — FRAME-BASED CINEMATIC ANIMATION

       - Preserve original smooth fade-out
       - Slower upward title movement
       - Slower upward category button movement
       - Independent movement interpolation
       - Preserve fast project card exit
       - Preserve existing entrance animation
       ====================================================== */

    let frame = 0;

    let lastTime = 0;
    let geometryDirty = true;
    let cachedElements = [];
    let cachedTargets = [];


    const animateFrame = time => {

      frame = 0;

      const delta = lastTime

        ? Math.min(time - lastTime, 50)

        : 16.67;

      lastTime = time;

      let stillAnimating = false;

      if (geometryDirty) {
        cachedElements = getElements();
        cachedTargets = cachedElements.filter(element => !element.hidden)
          .map(element => ({ element, target: calculateTarget(element) }));
        geometryDirty = false;
      }
      const elements = cachedElements;
      const targets = cachedTargets;

      /* ====================================================
         HIDDEN ELEMENT CLEANUP
         ==================================================== */

      elements.forEach(element => {

        if (!element.hidden) return;

        states.delete(element);

        element.classList.remove(

          'pf105-animating'

        );

      });


      targets.forEach(({ element, target }) => {

        let state = states.get(element);

        if (!state) {

          // On a Skills tab switch, let the cards handle the entrance.
          // The parent retains its existing scroll-driven motion.
          state = element.id === 'portfolioTech'
            ? { ...target }
            : createState();

          states.set(element, state);

        }


        /* ==================================================
           INDIVIDUAL ELEMENT DETECTION
           ================================================== */

        const exiting =

          target.opacity < state.opacity;


        const isHeading = element.matches(

          '.portfolio-section-heading-new'

        );


        const isTabs = element.matches(

          '.portfolio-tabs'

        );


        const isPanel = element.matches(

          '.portfolio-tab-panel'

        );


        /* ==================================================
           ORIGINAL FADE-OUT SPEED

           Preserve the previous smooth appearance.
           ================================================== */

        let exitSmoothness = config.exitSmoothness;


        if (isHeading) {

          exitSmoothness = 230;

        }


        else if (isTabs) {

          exitSmoothness = 220;

        }


        else if (isPanel) {

          exitSmoothness = 165;

        }


        /* ==================================================
           PRESERVE ORIGINAL ENTRANCE SPEED
           ================================================== */

        const smoothness = exiting

          ? exitSmoothness

          : config.entranceSmoothness;


        /* ==================================================
           DEFAULT FRAME INTERPOLATION
           ================================================== */

        const amount = reducedMotion.matches

          ? 1

          : 1 - Math.exp(

              -delta / smoothness

            );


        /* ==================================================
           INDEPENDENT UPWARD MOVEMENT SPEED

           Slow down upward movement without changing
           the original opacity transition.
           ================================================== */

        const movingUpward =

          target.y < 0 &&

          target.y < state.y;


        let upwardSmoothness = smoothness;


        /*
           PORTOFOLIO TITLE

           Longer and softer upward movement.
        */

        if (exiting && movingUpward && isHeading) {

          upwardSmoothness = 320;

        }


        /*
           PROJECTS / TRAINING / TECH STACK

           Smooth extended upward movement.
        */

        else if (exiting && movingUpward && isTabs) {

          upwardSmoothness = 300;

        }


        /*
           Independent vertical movement interpolation.
        */

        const upwardAmount = reducedMotion.matches

          ? 1

          : 1 - Math.exp(

              -delta / upwardSmoothness

            );


        /* ==================================================
           SMOOTH PROPERTY INTERPOLATION
           ================================================== */

        let moving = false;


        Object.keys(target).forEach(property => {


          /*
             Only vertical movement receives the
             extended animation speed.

             Opacity, scale, and blur remain unchanged.
          */

          const propertyAmount =

            property === 'y' &&

            exiting &&

            movingUpward &&

            (isHeading || isTabs)

              ? upwardAmount

              : amount;


          state[property] = lerp(

            state[property],

            target[property],

            propertyAmount

          );


          if (

            Math.abs(

              state[property] - target[property]

            ) > .002

          ) {

            moving = true;

          }

          else {

            state[property] = target[property];

          }

        });


        /* ==================================================
           ACTIVE MOTION RENDERING
           ================================================== */

        element.classList.toggle(

          'pf105-animating',

          moving

        );


        render(element, state);


        if (moving) {

          stillAnimating = true;

        }

      });


      /* ====================================================
         CONTINUOUS ANIMATION FRAME
         ==================================================== */

      if (stillAnimating) {

        frame = requestAnimationFrame(

          animateFrame

        );

      }

      else {

        lastTime = 0;

      }

    };


    /* ======================================================
       END OF 43.09 — FRAME-BASED CINEMATIC ANIMATION
       ====================================================== */


    /* ======================================================
       43.10 — REQUEST FRAME SYNCHRONIZATION
       ====================================================== */

    const scheduleMotion = () => {
      geometryDirty = true;

      if (frame) return;

      frame = requestAnimationFrame(

        animateFrame

      );

    };


    /* ======================================================
       43.11 — INITIAL ENTRANCE
       ====================================================== */

    getElements().forEach(element => {

      if (element.hidden) return;

      const state = reducedMotion.matches

        ? calculateTarget(element)

        : createState();

      states.set(element, state);

      render(element, state);

    });

    portfolio.classList.add(

      'pf104-ready', // Compatibility class required by CSS Module 105.
      'pf105-ready'

    );


    /* ======================================================
       43.12 — SCROLL AND RESIZE DETECTION
       ====================================================== */

    window.addEventListener(

      'scroll',

      althariqScrollGate(portfolio, scheduleMotion),

      { passive: true }

    );

    window.addEventListener(

      'resize',

      scheduleMotion,

      { passive: true }

    );


    /* ======================================================
       43.13 — TAB CHANGE DETECTION
       ====================================================== */

    const visibilityObserver = new MutationObserver(

      records => {

        if (

          records.some(record =>

            record.target.matches(

              '.portfolio-tab-panel'

            )

          )

        ) {

          scheduleMotion();

        }

      }

    );

    visibilityObserver.observe(

      container,

      {

        subtree: true,

        attributes: true,

        attributeFilter: ['hidden']

      }

    );


    /* ======================================================
       43.14 — RESPONSIVE LAYOUT OBSERVER
       ====================================================== */

    if ('ResizeObserver' in window) {

      const resizeObserver = new ResizeObserver(

        scheduleMotion

      );

      resizeObserver.observe(portfolio);

      resizeObserver.observe(container);

    }


    /* ======================================================
       43.15 — FONT LOADING PROTECTION
       ====================================================== */

    if (document.fonts && document.fonts.ready) {

      document.fonts.ready.then(

        scheduleMotion

      );

    }


    /* ======================================================
       43.16 — REDUCED MOTION SUPPORT
       ====================================================== */

    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(

        'change',

        scheduleMotion

      );

    }


    /* ======================================================
       43.17 — START ADVANCED CINEMATIC ENGINE
       ====================================================== */

    scheduleMotion();

  };


  /* ========================================================
     43.18 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeAdvancedPortfolioMotion,

      { once: true }

    );

  } else {

    initializeAdvancedPortfolioMotion();

  }

})();


/* ==========================================================
   END OF MODULE 43 — ADVANCED CINEMATIC SCROLL MOTION ENGINE
   ========================================================== */

   /* Portfolio coverflow: suspend only the moving card's decorative rim while
   images are transitioning. Repeated clicks extend the same short window. */
const althariqPortfolioClickMotion = (() => {
  const timers = new WeakMap();
  return stage => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = stage.closest('.portfolio-training-card, .portfolio-featured-project') || stage;
    clearTimeout(timers.get(card));
    card.classList.add('pf162-gallery-moving');
    timers.set(card, setTimeout(() => {
      card.classList.remove('pf162-gallery-moving');
      timers.delete(card);
    }, 780));
  };
})();

/* ==========================================================
   MODULE 44 — INTERACTIVE TRAINING CERTIFICATE COVERFLOW

   - Four training programs
   - Eleven certificate images
   - Direct inline certificate gallery
   - Cinematic 3D coverflow layout
   - Click to display next certificate
   - Infinite circular navigation
   - Individual gallery state
   - Full-size certificate modal
   - Keyboard navigation
   - Preserve existing portfolio functionality
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     44.01 — TRAINING DATA CONFIGURATION
     ======================================================== */

  const certificatePath = number =>

    `assets/certificates/certi${number}_page-0001.jpg`;


  const trainingPrograms = [

    {

      id: 'itbox-ccna',

      title:
        'Computer Networking Fundamentals: Complete CCNA Series',

      provider: 'ITBox',

      certificates: [6, 7, 8, 9].map(certificatePath)

    },

    {

      id: 'network-technician',

      title: 'Network Technician Career Path',

      provider: 'Cisco Networking Academy',

      certificates: [1, 2, 3, 4, 5].map(certificatePath)

    },

    {
      "id": "cybersecurity-fundamentals",
      "title": "Cybersecurity & Ethical Hacking",
      "provider": "Cisco Networking Academy",
      "certificateNames": [
        "Junior Cybersecurity Analyst Career Path",
        "Ethical Hacker",
        "Cyber Threat Management",
        "Network Defense",
        "Endpoint Security",
        "Introduction to Cybersecurity"
      ],
      "certificates": [
        "assets/certificates/certi23_page-001.jpg",
        "assets/certificates/certi24_page-001.jpg",
        "assets/certificates/certi25_page-001.jpg",
        "assets/certificates/certi26_page-001.jpg",
        "assets/certificates/certi13_page-001.jpg",
        "assets/certificates/certi12_page-001.jpg"
      ]
    },

    {
      "id": "linux-operating-systems",
      "title": "Linux & Operating Systems Fundamentals",
      "provider": "Cisco Networking Academy",
      "certificateNames": [
        "Operating Systems Basics",
        "Linux Essentials",
        "Linux Unhatched"
      ],
      "certificates": [
        "assets/certificates/certi14_page-001.jpg",
        "assets/certificates/certi15_page-001.jpg",
        "assets/certificates/certi16_page-001.jpg"
      ]
    },

    {
      "id": "python-essentials",
      "title": "Programming & Web Development",
      "provider": "Cisco Networking Academy",
      "certificateNames": [
        "Python Essentials 2",
        "Python Essentials 1",
        "C++ Essentials 1",
        "JavaScript Essentials 2",
        "JavaScript Essentials 1",
        "HTML Essentials"
      ],
      "certificates": [
        "assets/certificates/certi11_page-0001.jpg",
        "assets/certificates/certi10_page-0001.jpg",
        "assets/certificates/certi27_page-001.jpg",
        "assets/certificates/certi29_page-001.jpg",
        "assets/certificates/certi30_page-001.jpg",
        "assets/certificates/certi28_page-001.jpg"
      ]
    },

    {
      id: 'english-for-it',
      title: 'English for IT Series',
      provider: 'Cisco Networking Academy',
      certificateNames: [
        "English for IT 2",
        "English for IT 1",
        "English for IT: People and Quantities",
        "English for IT: Needs and Responsibilities",
        "English for IT: Advice and Time",
        "English for IT: Describing and Comparing"
      ],
      certificates: [
        "assets/certificates/certi17_page-001.jpg",
        "assets/certificates/certi18_page-001.jpg",
        "assets/certificates/certi19_page-001.jpg",
        "assets/certificates/certi20_page-001.jpg",
        "assets/certificates/certi21_page-001.jpg",
        "assets/certificates/certi22_page-001.jpg"
      ]
    }

  ];


  /* ========================================================
     44.02 — SVG ICON LIBRARY
     ======================================================== */

  const icons = {

    certificate: `

      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-linecap="round"
           stroke-linejoin="round"
           aria-hidden="true">

        <path d="M14 2H6a2 2 0 0 0-2 2v16
                 a2 2 0 0 0 2 2h12
                 a2 2 0 0 0 2-2V8Z"/>

        <path d="M14 2v6h6"/>

        <path d="M8 13h8M8 17h6"/>

      </svg>

    `,


    expand: `

      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-linecap="round"
           stroke-linejoin="round"
           aria-hidden="true">

        <path d="M14 4h6v6"/>

        <path d="M20 4L13 11"/>

        <path d="M10 20H4v-6"/>

        <path d="M4 20l7-7"/>

      </svg>

    `,


    previous: `

      <svg viewBox="0 0 24 24"
           aria-hidden="true">

        <path d="M15 4L7 12L15 20"/>

      </svg>

    `,


    next: `

      <svg viewBox="0 0 24 24"
           aria-hidden="true">

        <path d="M9 4L17 12L9 20"/>

      </svg>

    `,


    close: `

      <svg viewBox="0 0 24 24"
           aria-hidden="true">

        <path d="M6 6L18 18M18 6L6 18"/>

      </svg>

    `

  };


  /* ========================================================
     44.03 — HELPER FUNCTIONS
     ======================================================== */

  const formatNumber = number =>

    String(number).padStart(2, '0');


  const wrapIndex = (index, total) =>

    ((index % total) + total) % total;


  const createElement = (

    tag,

    className,

    content

  ) => {

    const element = document.createElement(tag);

    element.className = className;

    if (content !== undefined) {

      element.textContent = content;

    }

    return element;

  };


  /* ========================================================
     44.04 — INITIALIZATION
     ======================================================== */

  const initializeTrainingCertificates = () => {

    const panel = document.getElementById(

      'portfolioTraining'

    );

    if (!panel) return;


    const grid = panel.querySelector(

      '.portfolio-training-grid'

    );

    if (!grid) return;


    if (

      panel.dataset.trainingCertificatesReady === 'true'

    ) return;


    panel.dataset.trainingCertificatesReady = 'true';


    const reducedMotion = window.matchMedia(

      '(prefers-reduced-motion: reduce)'

    );


    /* ======================================================
       44.05 — FULL-SIZE CERTIFICATE VIEWER
       ====================================================== */

    const viewer = document.createElement('dialog');

    viewer.id = 'tr110CertificateViewer';

    viewer.setAttribute(

      'aria-labelledby',

      'tr110ViewerTitle'

    );


    viewer.innerHTML = `

      <div class="tr110-viewer-header">

        <div class="tr110-viewer-heading">

          <h2
            class="tr110-viewer-title"
            id="tr110ViewerTitle"
          ></h2>

          <span
            class="tr110-viewer-provider"
          ></span>

        </div>


        <button
          type="button"
          class="tr110-control tr110-close"
          aria-label="Close certificate"
          title="Close"
        >

          ${icons.close}

        </button>

      </div>


      <div class="tr110-pdf-stage">

        <img
          class="tr110-certificate-image"
          alt="Training certificate"
          draggable="false"
        />

      </div>


      <div class="tr110-viewer-footer">

        <div class="tr110-navigation">

          <button
            type="button"
            class="tr110-control tr110-previous"
            aria-label="Previous certificate"
          >

            ${icons.previous}

          </button>


          <span
            class="tr110-counter"
            aria-live="polite"
          >

            01 / 01

          </span>


          <button
            type="button"
            class="tr110-control tr110-next"
            aria-label="Next certificate"
          >

            ${icons.next}

          </button>

        </div>

      </div>

    `;


    document.body.appendChild(viewer);


    /* ======================================================
       44.06 — VIEWER REFERENCES
       ====================================================== */

    const viewerTitle = viewer.querySelector(

      '.tr110-viewer-title'

    );

    const viewerProvider = viewer.querySelector(

      '.tr110-viewer-provider'

    );

    const viewerImage = viewer.querySelector(

      '.tr110-certificate-image'

    );

    const viewerCounter = viewer.querySelector(

      '.tr110-counter'

    );

    const viewerPrevious = viewer.querySelector(

      '.tr110-previous'

    );

    const viewerNext = viewer.querySelector(

      '.tr110-next'

    );

    const viewerClose = viewer.querySelector(

      '.tr110-close'

    );


    /* ======================================================
       44.07 — VIEWER STATE
       ====================================================== */

    let activeGallery = null;

    let lastFocusedButton = null;


    /* ======================================================
       44.08 — FULL-SIZE CERTIFICATE RENDERING
       ====================================================== */

    const renderViewer = () => {

      if (!activeGallery) return;


      const training = activeGallery.training;

      const index = activeGallery.getIndex();

      const total = training.certificates.length;


      viewerTitle.textContent = training.certificateNames?.[index] ?? training.title;

      viewerProvider.textContent = training.provider;


      viewerImage.classList.remove(

        'tr110-reveal'

      );


      viewerReveal?.cancel();
      viewerImage.src =

        training.certificates[index];


      viewerImage.alt =

        `${training.title} — Certificate ${index + 1}`;


      viewerCounter.textContent =

        `${formatNumber(index + 1)} / ` +

        `${formatNumber(total)}`;


      viewerPrevious.disabled = total <= 1;

      viewerNext.disabled = total <= 1;


      viewerPrevious.style.visibility =

        total <= 1 ? 'hidden' : 'visible';


      viewerNext.style.visibility =

        total <= 1 ? 'hidden' : 'visible';

    };


    /* ======================================================
       44.09 — FULL-SIZE IMAGE REVEAL
       ====================================================== */

    let viewerReveal;
    viewerImage.addEventListener('load', () => {

      if (

        !viewer.open ||

        reducedMotion.matches

      ) return;


      if (!viewerImage.animate) {
        viewerImage.classList.add('tr110-reveal');
        return;
      }
      viewerReveal?.cancel();
      viewerReveal = viewerImage.animate([
        { opacity: 0, transform: 'scale(.98)' },
        { opacity: 1, transform: 'scale(1)' }
      ], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' });

    });


    /* ======================================================
       44.10 — OPEN FULL-SIZE CERTIFICATE
       ====================================================== */

    const openViewer = (gallery, trigger) => {

      activeGallery = gallery;

      lastFocusedButton = trigger;


      if (!viewer.open) {

        viewer.showModal();

      }


      renderViewer();


      viewerClose.focus({

        preventScroll: true

      });

    };


    /* ======================================================
       44.11 — FULL-SIZE VIEWER NAVIGATION
       ====================================================== */

    const navigateViewer = direction => {

      if (!activeGallery) return;


      const total =

        activeGallery.training.certificates.length;


      if (total <= 1) return;


      activeGallery.navigate(direction);

      renderViewer();

    };


    viewerPrevious.addEventListener(

      'click',

      () => navigateViewer(-1)

    );


    viewerNext.addEventListener(

      'click',

      () => navigateViewer(1)

    );


    /* ======================================================
       44.12 — CLOSE VIEWER
       ====================================================== */

    viewerClose.addEventListener('click', () => {

      if (viewer.open) {

        viewer.close();

      }

    });


    viewer.addEventListener('close', () => {

      if (viewer.open) return;


      viewerImage.removeAttribute('src');

      viewerImage.classList.remove(

        'tr110-reveal'

      );


      activeGallery = null;


      if (lastFocusedButton?.isConnected) {

        lastFocusedButton.focus({

          preventScroll: true

        });

      }

      lastFocusedButton = null;

    });


    /* ======================================================
       44.13 — CLICK OUTSIDE VIEWER
       ====================================================== */

    viewer.addEventListener('click', event => {

      if (event.target !== viewer) return;


      const rect = viewer.getBoundingClientRect();


      const outside =

        event.clientX < rect.left ||

        event.clientX > rect.right ||

        event.clientY < rect.top ||

        event.clientY > rect.bottom;


      if (outside) {

        viewer.close();

      }

    });


    /* ======================================================
       44.14 — VIEWER KEYBOARD NAVIGATION
       ====================================================== */

    viewer.addEventListener('keydown', event => {

      if (

        !viewer.open ||

        event.altKey ||

        event.ctrlKey ||

        event.metaKey

      ) return;


      if (event.key === 'ArrowLeft') {

        event.preventDefault();

        navigateViewer(-1);

      }

      else if (event.key === 'ArrowRight') {

        event.preventDefault();

        navigateViewer(1);

      }

    });


    /* ======================================================
       44.15 — CREATE TRAINING CARD
       ====================================================== */

    const createTrainingCard = (

      training

    ) => {

      const total = training.certificates.length;


      /* ====================================================
         INDIVIDUAL CARD STATE
         ==================================================== */

      let activeIndex = 0;


      /* ====================================================
         MAIN TRAINING CARD
         ==================================================== */

      const card = createElement(

        'article',

        'portfolio-training-card tr110-card tr112-card'

      );


      card.dataset.trainingId = training.id;


      /* ====================================================
         TRAINING PROVIDER
         ==================================================== */

      const provider = createElement(

        'span',

        'portfolio-training-provider tr110-provider',

        training.provider

      );


      /* ====================================================
         TRAINING TITLE
         ==================================================== */

      const title = createElement(

        'h3',

        'tr110-title',

        training.title

      );


      /* ====================================================
         CERTIFICATE GALLERY CONTAINER
         ==================================================== */

      const gallery = createElement(

        'div',

        'tr112-gallery'

      );


      /* ====================================================
         INTERACTIVE COVERFLOW STAGE
         ==================================================== */

      const stage = createElement(

        'button',

        'tr112-stage'

      );


      stage.type = 'button';


      stage.setAttribute(

        'aria-label',

        `Next certificate for ${training.title}`

      );


      if (total === 1) {

        stage.classList.add('tr112-single');

        stage.disabled = true;

      }

      else {

        stage.title = 'Click to view next certificate';

      }


      /* ====================================================
         CREATE ALL CERTIFICATE IMAGES
         ==================================================== */

      const slides = training.certificates.map(

        (source, index) => {

          const image = createElement(

            'img',

            'tr112-slide'

          );


          image.src = source;

          image.alt = '';

          image.draggable = false;

          image.decoding = 'async';


          image.dataset.certificateIndex =

            String(index);


          image.dataset.position = 'hidden';


          image.addEventListener('error', () => {

            if (training.certificateNames) {
              image.hidden = true;
              if (slides.every(slide => slide.hidden)) {
                const list = document.createElement('ul');
                for (const name of training.certificateNames) {
                  const item = document.createElement('li');
                  item.textContent = name;
                  list.appendChild(item);
                }
                gallery.replaceChildren(list);
                controls.remove();
              }
              return;
            }
            console.warn(

              'Certificate image not found:',

              source

            );

          });


          stage.appendChild(image);


          return image;

        }

      );


      gallery.appendChild(stage);


      /* ====================================================
         CERTIFICATE FOOTER
         ==================================================== */

      const footer = createElement(

        'div',

        'tr110-footer'

      );


      const count = createElement(

        'span',

        'tr110-certificate-count'

      );


      count.innerHTML = `

        ${icons.certificate}

        <span>

          ${total === 1

            ? '1 Certificate'

            : `${total} Certificates`}

        </span>

      `;


      /* ====================================================
         FOOTER CONTROLS
         ==================================================== */

      const controls = createElement(

        'div',

        'tr112-footer-controls'

      );


      /* ====================================================
         CERTIFICATE COUNTER
         ==================================================== */

      const counter = createElement(

        'span',

        'tr112-counter'

      );


      counter.setAttribute(

        'aria-live',

        'polite'

      );


      /* ====================================================
         EXPAND CERTIFICATE BUTTON
         ==================================================== */

      const expandButton = createElement(

        'button',

        'tr112-expand'

      );


      expandButton.type = 'button';


      expandButton.innerHTML = icons.expand;


      expandButton.title = 'Enlarge certificate';


      expandButton.setAttribute(

        'aria-label',

        `Enlarge certificate for ${training.title}`

      );


      expandButton.setAttribute(

        'aria-haspopup',

        'dialog'

      );


      controls.append(

        counter,

        expandButton

      );


      footer.append(

        count,

        controls

      );


      /* ====================================================
         44.16 — CALCULATE COVERFLOW POSITION

         Active certificate: 0
         Previous certificate: -1
         Next certificate: 1
         Background certificates: -2 and 2
         ==================================================== */

      const calculatePosition = index => {

        const distance = wrapIndex(

          index - activeIndex,

          total

        );


        if (distance === 0) return '0';


        if (distance === 1) return '1';


        if (distance === total - 1) return '-1';


        if (total >= 5) {

          if (distance === 2) return '2';


          if (distance === total - 2) return '-2';

        }


        return 'hidden';

      };


      /* ====================================================
         44.17 — RENDER COVERFLOW
         ==================================================== */

      const renderGallery = () => {

        slides.forEach((slide, index) => {

          const position = calculatePosition(index);


          slide.dataset.position = position;

        });


        counter.textContent =

          `${formatNumber(activeIndex + 1)} / ` +

          `${formatNumber(total)}`;


        stage.setAttribute(

          'aria-label',

          total > 1

            ? `Certificate ${activeIndex + 1} of ${total}. Click for next certificate.`

            : 'Certificate 1 of 1'

        );

      };


      /* ====================================================
         44.18 — INFINITE CERTIFICATE NAVIGATION

         Last certificate automatically returns
         to the first certificate.
         ==================================================== */

      const navigateGallery = direction => {

        if (total <= 1) return;

        althariqPortfolioClickMotion(stage);

        activeIndex = wrapIndex(

          activeIndex + direction,

          total

        );


        renderGallery();

      };


      /* ====================================================
         CLICK CERTIFICATE TO DISPLAY NEXT
         ==================================================== */

      stage.addEventListener('click', () => {

        navigateGallery(1);

      });


      /* ====================================================
         KEYBOARD GALLERY NAVIGATION
         ==================================================== */

      stage.addEventListener('keydown', event => {

        if (

          event.altKey ||

          event.ctrlKey ||

          event.metaKey

        ) return;


        if (event.key === 'ArrowLeft') {

          event.preventDefault();

          navigateGallery(-1);

        }

        else if (event.key === 'ArrowRight') {

          event.preventDefault();

          navigateGallery(1);

        }

      });


      /* ====================================================
         INDIVIDUAL GALLERY CONTROLLER
         ==================================================== */

      const galleryController = {

        training,

        getIndex: () => activeIndex,

        navigate: navigateGallery

      };


      /* ====================================================
         EXPAND CURRENT ACTIVE CERTIFICATE
         ==================================================== */

      expandButton.addEventListener(

        'click',

        event => {

          event.stopPropagation();


          openViewer(

            galleryController,

            expandButton

          );

        }

      );


      /* ====================================================
         44.19 — ASSEMBLE TRAINING CARD
         ==================================================== */

      card.append(

        provider,

        title,

        gallery,

        footer

      );


      renderGallery();


      return card;

    };


    /* ======================================================
       44.20 — RENDER TRAINING CARDS
       ====================================================== */

    const fragment = document.createDocumentFragment();


    trainingPrograms.forEach(

      (training, index) => {

        fragment.appendChild(

          createTrainingCard(training, index)

        );

      }

    );


    grid.replaceChildren(fragment);


        /* ======================================================
       44.21 — STABLE GALLERY ENTRANCE ANIMATION

       - Animate only on first appearance
       - Prevent repeated scroll animations
       - Prevent certificate flickering
       - Preserve coverflow interaction
       - Smooth and stable gallery rendering
       ====================================================== */

    if (

      'IntersectionObserver' in window &&

      !reducedMotion.matches

    ) {

      const galleryObserver = new IntersectionObserver(

        entries => {

          entries.forEach(entry => {

            if (!entry.isIntersecting) return;


            const gallery = entry.target;


            /* ==============================================
               PREVENT REPEATED ENTRANCE ANIMATION
               ============================================== */

            if (

              gallery.dataset.entranceCompleted === 'true'

            ) {

              galleryObserver.unobserve(gallery);

              return;

            }


            /* ==============================================
               MARK GALLERY AS ALREADY ANIMATED
               ============================================== */

            gallery.dataset.entranceCompleted = 'true';


            /* ==============================================
               PLAY SMOOTH ENTRANCE ONLY ONCE
               ============================================== */

            gallery.classList.add(

              'tr112-entering'

            );


            /* ==============================================
               STOP OBSERVING AFTER FIRST APPEARANCE

               Prevent repeated animation when
               scrolling up and down.
               ============================================== */

            galleryObserver.unobserve(gallery);

          });

        },

        {

          threshold: .15

        }

      );


      /* ====================================================
         REGISTER CERTIFICATE GALLERIES
         ==================================================== */

      grid.querySelectorAll(

        '.tr112-gallery'

      ).forEach(gallery => {

        galleryObserver.observe(gallery);

      });

    }


    /* ======================================================
       END OF 44.21 — STABLE GALLERY ENTRANCE ANIMATION
       ====================================================== */

    /* ======================================================
       44.22 — INITIALIZATION COMPLETE
       ====================================================== */

    panel.dataset.trainingCount =

      String(trainingPrograms.length);

  };


  /* ========================================================
     44.23 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeTrainingCertificates,

      { once: true }

    );

  }

  else {

    initializeTrainingCertificates();

  }

})();


/* ==========================================================
   END OF MODULE 44 — INTERACTIVE TRAINING CERTIFICATE COVERFLOW
   ========================================================== */

   /* ==========================================================
   MODULE 45 — DIRECT PROJECT DOCUMENTATION COVERFLOW ENGINE

   - Direct image gallery without cover
   - Nine project documentation items
   - Infinite circular navigation
   - Smooth overlapping image transitions
   - Click to next documentation
   - Full-size image viewer
   - YouTube video as final gallery item
   - Stable scrolling without repeated entrance animations
   - Preserve existing project information
   ========================================================== */


(() => {

  'use strict';


    /* ========================================================
     45.01 — PROJECT DOCUMENTATION CONFIGURATION

     - Eight project documentation images
     - Remove YouTube video
     - Preserve infinite coverflow navigation
     ======================================================== */

  const documentation = [

    {
      type: 'image',
      src: 'assets/projects/project-01.png'
    },

    {
      type: 'image',
      src: 'assets/projects/project-02.png'
    },

    {
      type: 'image',
      src: 'assets/projects/project-03.png'
    },

    {
      type: 'image',
      src: 'assets/projects/project-04.png'
    },

    {
      type: 'image',
      src: 'assets/projects/project-05.png'
    },

    {
      type: 'image',
      src: 'assets/projects/project-06.png'
    },

    {
      type: 'image',
      src: 'assets/projects/project-09.jpg'
    },

    {
      type: 'image',
      src: 'assets/projects/project-10.jpeg'
    }

  ];


  /* ========================================================
     END OF 45.01 — PROJECT DOCUMENTATION CONFIGURATION
     ======================================================== */


  /* ========================================================
     45.02 — SVG ICON LIBRARY
     ======================================================== */

  const icons = {

    previous: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15 4L7 12L15 20"/>
      </svg>
    `,

    next: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 4L17 12L9 20"/>
      </svg>
    `,

    expand: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 4h6v6"/>
        <path d="M20 4L13 11"/>
        <path d="M10 20H4v-6"/>
        <path d="M4 20l7-7"/>
      </svg>
    `,

    close: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 6L18 18M18 6L6 18"/>
      </svg>
    `,

    play: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 3L21 12L7 21Z"/>
      </svg>
    `

  };


  /* ========================================================
     45.03 — HELPER FUNCTIONS
     ======================================================== */

  const formatNumber = number =>

    String(number).padStart(2,'0');


  const wrapIndex = (index,total) =>

    ((index % total) + total) % total;


  const createElement = (tag,className) => {

    const element = document.createElement(tag);

    element.className = className;

    return element;

  };


  /* ========================================================
     45.04 — INITIALIZE DIRECT PROJECT GALLERY
     ======================================================== */

  const initializeProjectCoverflow = () => {

    const panel = document.getElementById(

      'portfolioProjects'

    );

    if (!panel) return;


    const project = Array.from(

      panel.querySelectorAll(

        '.portfolio-featured-project'

      )

    ).find(card => {

      const title = card.querySelector(

        '.portfolio-project-name'

      );

      return title &&

        /Adaptive Traffic/i.test(title.textContent);

    });


    if (!project) return;


    const visual = project.querySelector(

      '.portfolio-project-visual'

    );

    if (!visual) return;


    if (

      visual.dataset.pg116Ready === 'true'

    ) return;


    visual.dataset.pg116Ready = 'true';

    visual.classList.add('project-gallery-ready', 'pg116-ready');
    visual.setAttribute('aria-label', 'Adaptive Traffic Signal Control System project gallery');


    /* ======================================================
       45.05 — GALLERY STATE
       ====================================================== */

    let activeIndex = 0;

    const total = documentation.length;


    const reducedMotion = window.matchMedia(

      '(prefers-reduced-motion: reduce)'

    );


    /* ======================================================
       45.06 — CREATE DIRECT GALLERY CONTAINER
       ====================================================== */

    const gallery = createElement(

      'div',

      'pg116-gallery'

    );

    gallery.id = 'project116Gallery';


    /* ======================================================
       45.07 — CREATE INTERACTIVE COVERFLOW STAGE
       ====================================================== */

    const stage = createElement(

      'button',

      'pg116-stage'

    );

    stage.type = 'button';

    stage.title = 'Click for next documentation';

    stage.setAttribute(

      'aria-label',

      'View next project documentation'

    );


    /* ======================================================
       45.08 — CREATE DOCUMENTATION SLIDES
       ====================================================== */

    const slides = documentation.map(

      (item,index) => {

        const slide = createElement(

          'span',

          'pg116-slide'

        );


        slide.dataset.position = 'hidden';

        slide.dataset.index = String(index);


        const image = document.createElement('img');

        image.src = item.src;

        image.alt = '';

        image.draggable = false;

        image.decoding = 'async';


        if (item.fallback) {

          image.addEventListener(

            'error',

            () => {

              image.src = item.fallback;

            },

            { once: true }

          );

        }


        slide.appendChild(image);


        /* ==================================================
           VIDEO PLAY SYMBOL
           ================================================== */

        if (item.type === 'video') {

          const symbol = createElement(

            'span',

            'pg116-video-symbol'

          );


          symbol.innerHTML = `

            ${icons.play}

            <span>VIDEO</span>

          `;


          slide.appendChild(symbol);

        }


        stage.appendChild(slide);

        return slide;

      }

    );


    /* ======================================================
       45.09 — GALLERY FOOTER
       ====================================================== */

    const footer = createElement(

      'div',

      'pg116-footer'

    );


    footer.innerHTML = `

      <span class="pg116-label">

        Project Documentation

      </span>


      <div class="pg116-controls">

        <button
          type="button"
          class="pg116-control pg116-previous"
          aria-label="Previous documentation"
          title="Previous"
        >

          ${icons.previous}

        </button>


        <span
          class="pg116-counter"
          aria-live="polite"
        >

          01 / 09

        </span>


        <button
          type="button"
          class="pg116-control pg116-next"
          aria-label="Next documentation"
          title="Next"
        >

          ${icons.next}

        </button>


        <button
          type="button"
          class="pg116-control pg116-expand"
          aria-label="Enlarge documentation"
          title="Enlarge"
        >

          ${icons.expand}

        </button>

      </div>

    `;


    const counter = footer.querySelector(

      '.pg116-counter'

    );

    const previousButton = footer.querySelector(

      '.pg116-previous'

    );

    const nextButton = footer.querySelector(

      '.pg116-next'

    );

    const expandButton = footer.querySelector(

      '.pg116-expand'

    );


    /* ======================================================
       45.10 — CALCULATE COVERFLOW POSITIONS
       ====================================================== */

    const calculatePosition = index => {

      const distance = wrapIndex(

        index - activeIndex,

        total

      );


      if (distance === 0) return '0';

      if (distance === 1) return '1';

      if (distance === 2) return '2';

      if (distance === total - 1) return '-1';

      if (distance === total - 2) return '-2';


      return 'hidden';

    };


    /* ======================================================
       45.11 — RENDER CURRENT DOCUMENTATION
       ====================================================== */

    const renderGallery = () => {

      slides.forEach((slide,index) => {

        slide.dataset.position =

          calculatePosition(index);

      });


      counter.textContent =

        `${formatNumber(activeIndex + 1)} / ` +

        `${formatNumber(total)}`;


      stage.setAttribute(

        'aria-label',

        `Documentation ${activeIndex + 1} of ${total}. ` +

        'Click for next documentation.'

      );


      const isVideo =

        documentation[activeIndex].type === 'video';


      expandButton.innerHTML = isVideo

        ? icons.play

        : icons.expand;


      expandButton.title = isVideo

        ? 'Watch project video'

        : 'Enlarge documentation';


      expandButton.setAttribute(

        'aria-label',

        expandButton.title

      );

    };


    /* ======================================================
       45.12 — INFINITE DOCUMENTATION NAVIGATION
       ====================================================== */

    const navigateGallery = direction => {

      althariqPortfolioClickMotion(stage);
      activeIndex = wrapIndex(

        activeIndex + direction,

        total

      );

      renderGallery();

    };


    /* ======================================================
       45.13 — DIRECT IMAGE CLICK
       ====================================================== */

    stage.addEventListener('click',event => {

      event.stopPropagation();

      navigateGallery(1);

    });


    previousButton.addEventListener('click',event => {

      event.stopPropagation();

      navigateGallery(-1);

    });


    nextButton.addEventListener('click',event => {

      event.stopPropagation();

      navigateGallery(1);

    });


    /* ======================================================
       45.14 — KEYBOARD GALLERY NAVIGATION
       ====================================================== */

    stage.addEventListener('keydown',event => {

      if (

        event.altKey ||

        event.ctrlKey ||

        event.metaKey

      ) return;


      if (event.key === 'ArrowLeft') {

        event.preventDefault();

        event.stopPropagation();

        navigateGallery(-1);

      }

      else if (event.key === 'ArrowRight') {

        event.preventDefault();

        event.stopPropagation();

        navigateGallery(1);

      }

    });


    /* ======================================================
       45.15 — CREATE FULL-SIZE PROJECT VIEWER
       ====================================================== */

    const viewer = document.createElement('dialog');

    viewer.id = 'project116Viewer';


    viewer.setAttribute(

      'aria-labelledby',

      'pg116ViewerTitle'

    );


    viewer.innerHTML = `

      <div class="pg116-viewer-header">

        <h2
          class="pg116-viewer-title"
          id="pg116ViewerTitle"
        >

          Adaptive Traffic Signal Control System

        </h2>


        <button
          type="button"
          class="pg116-control pg116-close"
          aria-label="Close documentation"
        >

          ${icons.close}

        </button>

      </div>


      <div class="pg116-viewer-stage">

        <img
          class="pg116-viewer-image"
          alt="Project documentation"
          draggable="false"
        />

      </div>


      <div class="pg116-viewer-footer">

        <button
          type="button"
          class="pg116-control pg116-viewer-previous"
          aria-label="Previous documentation"
        >

          ${icons.previous}

        </button>


        <span
          class="pg116-counter"
          aria-live="polite"
        >

          01 / 09

        </span>


        <button
          type="button"
          class="pg116-control pg116-viewer-next"
          aria-label="Next documentation"
        >

          ${icons.next}

        </button>


        <a
          class="pg116-watch-video"
          target="_blank"
          rel="noopener noreferrer"
          hidden
        >

          Watch on YouTube ↗

        </a>

      </div>

    `;


    document.body.appendChild(viewer);


    /* ======================================================
       45.16 — VIEWER REFERENCES
       ====================================================== */

    const viewerImage = viewer.querySelector(

      '.pg116-viewer-image'

    );

    const viewerCounter = viewer.querySelector(

      '.pg116-counter'

    );

    const viewerPrevious = viewer.querySelector(

      '.pg116-viewer-previous'

    );

    const viewerNext = viewer.querySelector(

      '.pg116-viewer-next'

    );

    const viewerClose = viewer.querySelector(

      '.pg116-close'

    );

    const watchVideo = viewer.querySelector(

      '.pg116-watch-video'

    );


    /* ======================================================
       45.17 — RENDER FULL-SIZE DOCUMENTATION
       ====================================================== */

    const renderViewer = () => {

      const item = documentation[activeIndex];

      const isVideo = item.type === 'video';


      viewerImage.classList.remove(

        'pg116-reveal'

      );


      viewerImage.alt = isVideo

        ? 'Project demonstration video preview'

        : `Project documentation ${activeIndex + 1}`;


      viewerImage.onerror = () => {

        if (item.fallback) {

          viewerImage.onerror = null;

          viewerImage.src = item.fallback;

        }

      };


      viewerReveal?.cancel();
      viewerImage.src = item.src;


      viewerCounter.textContent =

        `${formatNumber(activeIndex + 1)} / ` +

        `${formatNumber(total)}`;


      watchVideo.hidden = !isVideo;


      if (isVideo) {

        watchVideo.href = item.url;

      }

      else {

        watchVideo.removeAttribute('href');

      }

    };


    /* ======================================================
       45.18 — FULL-SIZE IMAGE REVEAL ANIMATION
       ====================================================== */

    let viewerReveal;
    viewerImage.addEventListener('load',() => {

      if (

        !viewer.open ||

        reducedMotion.matches

      ) return;


      if (!viewerImage.animate) {
        viewerImage.classList.add('pg116-reveal');
        return;
      }
      viewerReveal?.cancel();
      viewerReveal = viewerImage.animate([
        { opacity: 0, scale: '.97' },
        { opacity: 1, scale: '1' }
      ], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });

    });


    /* ======================================================
       45.19 — OPEN FULL-SIZE VIEWER
       ====================================================== */

    expandButton.addEventListener('click',event => {

      event.stopPropagation();


      const item = documentation[activeIndex];


      if (item.type === 'video') {

        window.open(

          item.url,

          '_blank',

          'noopener,noreferrer'

        );

        return;

      }


      if (!viewer.open) {

        viewer.showModal();

      }


      renderViewer();


      viewerClose.focus({

        preventScroll: true

      });

    });


    /* ======================================================
       45.20 — VIEWER IMAGE NAVIGATION
       ====================================================== */

    const navigateViewer = direction => {

      navigateGallery(direction);

      renderViewer();

    };


    viewerPrevious.addEventListener(

      'click',

      () => navigateViewer(-1)

    );


    viewerNext.addEventListener(

      'click',

      () => navigateViewer(1)

    );


    /* ======================================================
       45.21 — VIEWER KEYBOARD CONTROLS
       ====================================================== */

    viewer.addEventListener('keydown',event => {

      if (!viewer.open) return;


      if (

        event.altKey ||

        event.ctrlKey ||

        event.metaKey

      ) return;


      if (event.key === 'ArrowLeft') {

        event.preventDefault();

        event.stopPropagation();

        navigateViewer(-1);

      }

      else if (event.key === 'ArrowRight') {

        event.preventDefault();

        event.stopPropagation();

        navigateViewer(1);

      }

    });


    /* ======================================================
       45.22 — CLOSE AND CLEANUP VIEWER
       ====================================================== */

    viewerClose.addEventListener('click',() => {

      viewer.close();

    });


    viewer.addEventListener('close',() => {

      if (viewer.open) return;

      viewerImage.onerror = null;

      viewerImage.removeAttribute('src');

      viewerImage.classList.remove(

        'pg116-reveal'

      );


      expandButton.focus({

        preventScroll: true

      });

    });


    viewer.addEventListener('click',event => {

      if (event.target !== viewer) return;


      const rect = viewer.getBoundingClientRect();


      const outside =

        event.clientX < rect.left ||

        event.clientX > rect.right ||

        event.clientY < rect.top ||

        event.clientY > rect.bottom;


      if (outside) {

        viewer.close();

      }

    });


    /* ======================================================
       45.23 — ASSEMBLE DIRECT COVERFLOW GALLERY
       ====================================================== */

    gallery.append(

      stage,

      footer

    );


    renderGallery();


    /* ======================================================
       45.24 — REPLACE OLD COVER AND GALLERY

       Remove only the old right-side gallery contents.

       Preserve the project card, project information,
       typography, technology tags and existing theme.
       ====================================================== */

    visual.replaceChildren(gallery);


  };


  /* ========================================================
     45.25 — SAFE INITIALIZATION

     Initialize after the previous gallery modules.
     No repeated intersection observer animation.
     ======================================================== */

  if (document.readyState === 'complete') {

    initializeProjectCoverflow();

  }

  else {

    window.addEventListener(

      'load',

      initializeProjectCoverflow,

      { once: true }

    );

  }

})();


/* ==========================================================
   END OF MODULE 45 — DIRECT PROJECT DOCUMENTATION COVERFLOW
   ========================================================== */

   /* ==========================================================
   MODULE 46 — CAPSTONE PROJECT OVERVIEW & CONTRIBUTIONS

   - Final Year Capstone Design information
   - Personal project role and contributions
   - Detailed project overview
   - Updated technology and skill tags
   - Preserve existing project gallery
   - Preserve existing title and typography
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     46.01 — PROJECT CONTENT CONFIGURATION
     ======================================================== */

  const projectContent = {

    academic:

      'FINAL YEAR CAPSTONE DESIGN · TELKOM UNIVERSITY · 2026',


    role:

      'Team Leader & System Integration Lead',


    contribution:

      'Led the overall system integration, designed and implemented ' +
      'the adaptive traffic signal control algorithm, developed the ' +
      'real-time monitoring dashboard application, assembled the ' +
      'physical hardware prototype, and coordinated the technical ' +
      'development of the project as Team Leader.',


    overview: [

      'Developed as a final-year Capstone Design project in ' +
      'Telecommunication Engineering at Telkom University, this ' +
      'project introduces an adaptive traffic signal control prototype ' +
      'that utilizes computer vision and deep learning to dynamically ' +
      'adjust traffic signal durations based on vehicle volume and ' +
      'road capacity.',


      'Powered by Raspberry Pi 5 and YOLOv8, the system integrates ' +
      'live CCTV streaming, automated vehicle detection and ' +
      'classification, adaptive signal control, real-time monitoring ' +
      'dashboards, and physical traffic light modules.'

    ],


    technologies: [

      'Python',

      'YOLOv8',

      'OpenCV',

      'Raspberry Pi 5',

      'Computer Vision',

      'Deep Learning',

      'System Integration',

      'Embedded Systems',

      'GUI Development',

      'Algorithm Design',

      'TCP/IP',

      'GPIO',

      'Traffic Simulation',

      'Team Leadership',

      'Teamwork',

      'Project Management',

      'Attention to Detail'

    ]

  };


  /* ========================================================
     46.02 — HELPER FUNCTION
     ======================================================== */

  const createElement = (tag, className, content) => {

    const element = document.createElement(tag);

    element.className = className;

    if (content !== undefined) {

      element.textContent = content;

    }

    return element;

  };


  /* ========================================================
     46.03 — INITIALIZE PROJECT CONTENT
     ======================================================== */

  const initializeProjectContent = () => {

    const panel = document.getElementById(

      'portfolioProjects'

    );

    if (!panel) return;


    const project = Array.from(

      panel.querySelectorAll(

        '.portfolio-featured-project'

      )

    ).find(card => {

      const title = card.querySelector(

        '.portfolio-project-name'

      );

      return title &&

        /Adaptive Traffic/i.test(title.textContent);

    });


    if (!project) return;


    const info = project.querySelector(

      '.portfolio-project-info'

    );


    if (!info) return;


    if (info.dataset.pf118Ready === 'true') return;


    const subtitle = info.querySelector(

      '.portfolio-project-subtitle'

    );


    const oldDescription = info.querySelector(

      '.portfolio-project-description'

    );


    const tags = info.querySelector(

      '.portfolio-project-tags'

    );


    if (!subtitle || !oldDescription || !tags) return;


    info.dataset.pf118Ready = 'true';

    info.classList.add('pf118-project-info');


    /* ======================================================
       46.04 — ACADEMIC PROJECT INFORMATION
       ====================================================== */

    const academic = createElement(

      'p',

      'pf118-academic',

      projectContent.academic

    );


    subtitle.insertAdjacentElement(

      'afterend',

      academic

    );


    /* ======================================================
       46.05 — PROJECT DETAILS CONTAINER
       ====================================================== */

    const details = createElement(

      'div',

      'pf118-details'

    );


    /* ======================================================
       46.06 — PROJECT ROLE & CONTRIBUTIONS
       ====================================================== */

    const roleSection = createElement(

      'section',

      'pf118-detail-section'

    );


    const roleLabel = createElement(

      'span',

      'pf118-section-label',

      'PROJECT ROLE'

    );


    const roleTitle = createElement(

      'h4',

      'pf118-detail-title',

      projectContent.role

    );


    const contribution = createElement(

      'p',

      'portfolio-project-description pf118-description',

      projectContent.contribution

    );


    roleSection.append(

      roleLabel,

      roleTitle,

      contribution

    );


    /* ======================================================
       46.07 — PROJECT OVERVIEW
       ====================================================== */

    const overviewSection = createElement(

      'section',

      'pf118-detail-section'

    );


    const overviewTitle = createElement(

      'h4',

      'pf118-detail-title',

      'Project Overview'

    );


    overviewSection.appendChild(overviewTitle);


    projectContent.overview.forEach(content => {

      const paragraph = createElement(

        'p',

        'portfolio-project-description pf118-description',

        content

      );


      overviewSection.appendChild(paragraph);

    });


    /* ======================================================
       46.08 — ASSEMBLE PROJECT DETAILS
       ====================================================== */

    details.append(

      roleSection,

      overviewSection

    );


    oldDescription.replaceWith(details);


    /* ======================================================
       46.09 — UPDATE TECHNOLOGY & SKILL TAGS
       ====================================================== */

    const fragment = document.createDocumentFragment();


    projectContent.technologies.forEach(technology => {

      const tag = createElement(

        'span',

        '',

        technology

      );


      fragment.appendChild(tag);

    });


    tags.replaceChildren(fragment);


    /* ======================================================
       46.10 — SCROLL ACCESSIBILITY
       ====================================================== */

    info.tabIndex = 0;


    info.setAttribute(

      'aria-label',

      'Project overview and personal contributions'

    );

  };


  /* ========================================================
     46.11 — SAFE INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeProjectContent,

      { once: true }

    );

  }

  else {

    initializeProjectContent();

  }

})();


/* ==========================================================
   END OF MODULE 46 — CAPSTONE PROJECT OVERVIEW & CONTRIBUTIONS
   ========================================================== */

   /* ==========================================================
   MODULE 47 — PRECISION PROJECT SCROLL ENGINE

   - Fixed-position left scrollbar
   - Dynamic gradient mask
   - Smooth native scrolling
   - Draggable scrollbar
   - Prevent heading clipping
   - No black overlay elements
   - Responsive resize handling
   ========================================================== */


(() => {

  'use strict';


      /* ======================================================
       47.01 — CONFIGURATION
       ====================================================== */

    const config = {

      selector: '.pf118-project-info',

      fadeSize: 95,

      minimumThumb: 48,

      mobileBreakpoint: 900

    };


  /* ========================================================
     47.02 — HELPER FUNCTIONS
     ======================================================== */

  const clamp = (value, min, max) =>

    Math.min(max, Math.max(min, value));


  /* ========================================================
     47.03 — INITIALIZE PROJECT SCROLL PANEL
     ======================================================== */

  const enhancePanel = panel => {

    if (!panel) return;

    if (panel.dataset.pf119Ready === 'true') return;


    const card = panel.closest(

      '.portfolio-featured-project'

    );


    if (!card) return;


    panel.dataset.pf119Ready = 'true';


    panel.classList.add(

      'pf119-scroll-shell'

    );


    card.classList.add(

      'pf119-scroll-host'

    );


    /* ======================================================
       47.04 — REMOVE OLD OVERLAY ELEMENTS
       ====================================================== */

    panel.querySelectorAll(

      '.pf119-scroll-track, ' +

      '.pf119-scroll-thumb, ' +

      '.pf119-fade-top, ' +

      '.pf119-fade-bottom'

    ).forEach(element => element.remove());


    /* ======================================================
       47.05 — CREATE FIXED SCROLLBAR
       ====================================================== */

    const track = document.createElement('div');

    track.className = 'pf119-scroll-track';

    track.hidden = true;

    track.setAttribute('aria-hidden', 'true');


    const thumb = document.createElement('span');

    thumb.className = 'pf119-scroll-thumb';


    track.appendChild(thumb);


    /*
       Attach scrollbar to the card itself.

       It will no longer move together
       with the scrolling text.
    */

    card.appendChild(track);


    /* ======================================================
       47.06 — SCROLL STATE
       ====================================================== */

    let frame = 0;

    let thumbHeight = 0;

    let thumbPosition = 0;

    let dragOffset = 0;

    let activePointer = null;


    const mobile = window.matchMedia(

      `(max-width: ${config.mobileBreakpoint}px)`

    );


    /* ======================================================
       47.07 — UPDATE SCROLLBAR AND GRADIENT MASK
       ====================================================== */

    const update = () => {

      frame = 0;


      const visibleHeight = panel.clientHeight;

      const contentHeight = panel.scrollHeight;


      const scrollMax = Math.max(

        0,

        contentHeight - visibleHeight

      );


      const canScroll =

        !mobile.matches &&

        visibleHeight > 0 &&

        scrollMax > 2;


      panel.classList.toggle(

        'pf119-can-scroll',

        canScroll

      );


      track.hidden = !canScroll;


      if (!canScroll) {

        panel.style.setProperty(

          '--pf119-fade-start',

          '0px'

        );


        panel.style.setProperty(

          '--pf119-fade-end',

          '0px'

        );

        return;

      }


      /* ====================================================
         CURRENT SCROLL POSITION
         ==================================================== */

      const currentScroll = clamp(

        panel.scrollTop,

        0,

        scrollMax

      );


      const progress =

        currentScroll / scrollMax;


      /* ====================================================
         PRECISE SCROLLBAR THUMB SIZE
         ==================================================== */

      const trackHeight = track.clientHeight;


      if (trackHeight <= 0) return;


      thumbHeight = Math.min(

        trackHeight,

        Math.max(

          config.minimumThumb,

          trackHeight *

          (visibleHeight / contentHeight)

        )

      );


      const travel = Math.max(

        0,

        trackHeight - thumbHeight

      );


      thumbPosition =

        travel * progress;


      thumb.style.height =

        `${thumbHeight}px`;


      thumb.style.transform =

        `translate3d(0, ${thumbPosition}px, 0)`;


      /* ====================================================
         47.08 — DYNAMIC TOP AND BOTTOM FADE

         At the top:
         Heading remains completely visible.

         While scrolling:
         Top and bottom text fades naturally.

         At the bottom:
         Final text and tags remain visible.
         ==================================================== */

      const fadeTop = clamp(

        currentScroll,

        0,

        config.fadeSize

      );


      const fadeBottom = clamp(

        scrollMax - currentScroll,

        0,

        config.fadeSize

      );


      panel.style.setProperty(

        '--pf119-fade-start',

        `${fadeTop}px`

      );


      panel.style.setProperty(

        '--pf119-fade-end',

        `${fadeBottom}px`

      );

    };


    /* ======================================================
       47.09 — FRAME-BASED UPDATE
       ====================================================== */

    const scheduleUpdate = () => {

      if (frame) return;


      frame = requestAnimationFrame(

        update

      );

    };


    /* ======================================================
       47.10 — NATIVE SCROLL EVENT
       ====================================================== */

    panel.addEventListener(

      'scroll',

      scheduleUpdate,

      { passive: true }

    );


    /* ======================================================
       47.11 — DRAGGABLE SCROLLBAR
       ====================================================== */

    const moveScrollbar = event => {

      const rect = track.getBoundingClientRect();


      const travel = Math.max(

        0,

        track.clientHeight - thumbHeight

      );


      const scrollMax = Math.max(

        0,

        panel.scrollHeight - panel.clientHeight

      );


      if (!travel || !scrollMax) return;


      const position = clamp(

        event.clientY - rect.top - dragOffset,

        0,

        travel

      );


      panel.scrollTop =

        (position / travel) * scrollMax;


      scheduleUpdate();

    };


    track.addEventListener('pointerdown', event => {

      if (event.button !== 0) return;


      event.preventDefault();

      event.stopPropagation();


      activePointer = event.pointerId;


      const rect = track.getBoundingClientRect();


      const pointerY = event.clientY - rect.top;


      const onThumb =

        pointerY >= thumbPosition &&

        pointerY <= thumbPosition + thumbHeight;


      dragOffset = onThumb

        ? pointerY - thumbPosition

        : thumbHeight / 2;


      track.setPointerCapture(

        event.pointerId

      );


      track.classList.add(

        'pf119-dragging'

      );


      moveScrollbar(event);

    });


    track.addEventListener('pointermove', event => {

      if (event.pointerId !== activePointer) return;


      moveScrollbar(event);

    });


    const stopDragging = event => {

      if (event.pointerId !== activePointer) return;


      activePointer = null;


      track.classList.remove(

        'pf119-dragging'

      );


      if (

        track.hasPointerCapture(event.pointerId)

      ) {

        track.releasePointerCapture(

          event.pointerId

        );

      }

    };


    track.addEventListener(

      'pointerup',

      stopDragging

    );


    track.addEventListener(

      'pointercancel',

      stopDragging

    );


    track.addEventListener(

      'lostpointercapture',

      () => {

        activePointer = null;

        track.classList.remove('pf119-dragging');

      }

    );


    /* ======================================================
       47.12 — RESPONSIVE RESIZE HANDLING
       ====================================================== */

    if ('ResizeObserver' in window) {

      const resizeObserver = new ResizeObserver(

        scheduleUpdate

      );


      resizeObserver.observe(panel);

      resizeObserver.observe(card);


      Array.from(panel.children).forEach(element => {

        resizeObserver.observe(element);

      });

    }


    window.addEventListener(

      'resize',

      scheduleUpdate,

      { passive: true }

    );


    mobile.addEventListener(

      'change',

      scheduleUpdate

    );


    /* ======================================================
       47.13 — WAIT FOR FONT DIMENSIONS
       ====================================================== */

    if (document.fonts) {

      document.fonts.ready.then(

        scheduleUpdate

      );

    }


    /* ======================================================
       47.14 — INITIAL SCROLL POSITION
       ====================================================== */

    panel.scrollTop = 0;


    scheduleUpdate();

  };


  /* ========================================================
     47.15 — INITIALIZATION
     ======================================================== */

  const initialize = () => {

    document.querySelectorAll(

      config.selector

    ).forEach(enhancePanel);

  };


  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initialize,

      { once: true }

    );

  }

  else {

    initialize();

  }


  window.addEventListener(

    'load',

    initialize,

    { once: true }

  );

})();


/* ==========================================================
   END OF MODULE 47 — PRECISION PROJECT SCROLL ENGINE
   ========================================================== */

   /* ==========================================================
   MODULE 48 — INFINITE TRAINING CAROUSEL ENGINE

   - Infinite circular navigation
   - Forward and backward looping
   - Smooth horizontal transitions
   - No bottom progress bar
   - Always active navigation arrows
   - Preserve original training cards
   - Preserve certificate gallery state
   - Responsive desktop and mobile
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     48.01 — INITIALIZATION
     ======================================================== */

  const initializeTrainingCarousel = () => {

    const panel = document.getElementById(
      'portfolioTraining'
    );

    if (!panel) return;


    const grid = panel.querySelector(
      '.portfolio-training-grid'
    );

    if (!grid) return;


    if (grid.dataset.tr120Ready === 'true') return;


    const originalCards = Array.from(

      grid.querySelectorAll(
        '.portfolio-training-card'
      )

    );

    if (originalCards.length < 3) return;


    grid.dataset.tr120Ready = 'true';


    /* ======================================================
       48.02 — CONFIGURATION
       ====================================================== */

    const reducedMotion = window.matchMedia(

      '(prefers-reduced-motion: reduce)'

    );


    const config = {

      settleDelay: 180

    };


    let initialized = false;

    let moving = false;

    let resetting = false;

    let settleTimer = 0;

    let resizeFrame = 0;

    let lastWidth = 0;


    /* ======================================================
       48.03 — CREATE NAVIGATION
       ====================================================== */

    panel.querySelectorAll(

      '.tr120-navigation'

    ).forEach(element => element.remove());


    const navigation = document.createElement('div');

    navigation.className = 'tr120-navigation';

    navigation.hidden = true;


    navigation.innerHTML = `

      <button
        type="button"
        class="tr120-arrow tr120-previous"
        aria-label="Previous training"
        title="Previous training"
      >

        <svg viewBox="0 0 24 24" aria-hidden="true">

          <path d="M15 4L7 12L15 20"/>

        </svg>

      </button>


      <button
        type="button"
        class="tr120-arrow tr120-next"
        aria-label="Next training"
        title="Next training"
      >

        <svg viewBox="0 0 24 24" aria-hidden="true">

          <path d="M9 4L17 12L9 20"/>

        </svg>

      </button>

    `;


    grid.insertAdjacentElement(

      'afterend',

      navigation

    );


    /* ======================================================
       48.04 — NAVIGATION REFERENCES
       ====================================================== */

    const previousButton = navigation.querySelector(

      '.tr120-previous'

    );


    const nextButton = navigation.querySelector(

      '.tr120-next'

    );


    previousButton.disabled = false;

    nextButton.disabled = false;


    /* ======================================================
       48.05 — GET CURRENT CARD ORDER
       ====================================================== */

    const getCards = () => {

      return Array.from(

        grid.children

      ).filter(element =>

        element.matches('.portfolio-training-card')

      );

    };


    /* ======================================================
       48.06 — CALCULATE CARD POSITION
       ====================================================== */

    const getCardPosition = index => {

      const cards = getCards();

      if (!cards[index] || !cards[0]) return 0;


      return cards[index].offsetLeft -

             cards[0].offsetLeft;

    };


    /* ======================================================
       48.07 — INVISIBLE POSITION RESET
       ====================================================== */

    const resetPosition = callback => {

      resetting = true;


      clearTimeout(settleTimer);


      grid.classList.add(

        'tr123-resetting'

      );


      if (callback) {

        callback();

      }


      /*
         Force layout before restoring
         the center carousel position.
      */

      void grid.offsetWidth;


      grid.scrollLeft = getCardPosition(1);


      void grid.offsetWidth;


      grid.classList.remove(

        'tr123-resetting'

      );


      resetting = false;

    };


    /* ======================================================
       48.08 — ROTATE CARD ORDER

       Preserve the actual DOM elements,
       including all certificate click events.
       ====================================================== */

    const rotateForward = () => {

      const cards = getCards();

      if (!cards.length) return;


      grid.appendChild(

        cards[0]

      );

    };


    const rotateBackward = () => {

      const cards = getCards();

      if (!cards.length) return;


      grid.insertBefore(

        cards[cards.length - 1],

        cards[0]

      );

    };


    /* ======================================================
       48.09 — FIND NEAREST VISIBLE CARD
       ====================================================== */

    const getNearestIndex = () => {

      const cards = getCards();

      const current = grid.scrollLeft;


      let nearest = 0;

      let smallestDistance = Infinity;


      cards.forEach((card, index) => {

        const position = getCardPosition(index);

        const distance = Math.abs(

          current - position

        );


        if (distance < smallestDistance) {

          smallestDistance = distance;

          nearest = index;

        }

      });


      return nearest;

    };


    /* ======================================================
       48.10 — SETTLE AND NORMALIZE CAROUSEL
       ====================================================== */

    const settleCarousel = () => {

      clearTimeout(settleTimer);


      if (

        resetting ||

        !initialized ||

        grid.clientWidth <= 0

      ) {

        moving = false;

        return;

      }


      const nearestIndex = getNearestIndex();


      const difference = nearestIndex - 1;


      resetPosition(() => {

        if (difference > 0) {

          for (let i = 0; i < difference; i++) {

            rotateForward();

          }

        }

        else if (difference < 0) {

          for (let i = 0; i < -difference; i++) {

            rotateBackward();

          }

        }

      });


      moving = false;

    };


    /* ======================================================
       48.11 — SMOOTH INFINITE NAVIGATION
       ====================================================== */

    const navigate = direction => {

      if (

        moving ||

        resetting ||

        !initialized ||

        grid.clientWidth <= 0

      ) return;


      moving = true;


      clearTimeout(settleTimer);


      const targetIndex = direction > 0

        ? 2

        : 0;


      grid.scrollTo({

        left: getCardPosition(targetIndex),

        behavior: reducedMotion.matches

          ? 'instant'

          : 'smooth'

      });


      settleTimer = setTimeout(

        settleCarousel,

        config.settleDelay + 250

      );

    };


    /* ======================================================
       48.12 — PREVIOUS AND NEXT EVENTS
       ====================================================== */

    previousButton.addEventListener(

      'click',

      () => navigate(-1)

    );


    nextButton.addEventListener(

      'click',

      () => navigate(1)

    );


    /* ======================================================
       48.13 — NATIVE SWIPE AND TRACKPAD SCROLL
       ====================================================== */

    grid.addEventListener(

      'scroll',

      () => {

        if (

          resetting ||

          !initialized

        ) return;


        clearTimeout(settleTimer);


        settleTimer = setTimeout(

          settleCarousel,

          config.settleDelay

        );

      },

      { passive: true }

    );


    /* ======================================================
       48.14 — KEYBOARD NAVIGATION
       ====================================================== */

    navigation.addEventListener(

      'keydown',

      event => {

        if (event.key === 'ArrowLeft') {

          event.preventDefault();

          navigate(-1);

        }

        else if (event.key === 'ArrowRight') {

          event.preventDefault();

          navigate(1);

        }

      }

    );


    /* ======================================================
       48.15 — INITIAL CAROUSEL POSITION

       Place card 04 before card 01 so that
       backward navigation is immediately available.
       ====================================================== */

    const updateLayout = () => {

      resizeFrame = 0;


      const currentWidth = grid.clientWidth;


      if (currentWidth <= 0) return;


      navigation.hidden = false;


      if (!initialized) {

        resetPosition(() => {

          rotateBackward();

        });


        initialized = true;

        lastWidth = currentWidth;

        return;

      }


      if (currentWidth === lastWidth) return;


      lastWidth = currentWidth;

      moving = false;


      resetPosition();

    };


    /* ======================================================
       48.16 — RESPONSIVE FRAME UPDATE
       ====================================================== */

    const scheduleLayout = () => {

      if (resizeFrame) return;


      resizeFrame = requestAnimationFrame(

        updateLayout

      );

    };


    /* ======================================================
       48.17 — RESPONSIVE RESIZE OBSERVER
       ====================================================== */

    if ('ResizeObserver' in window) {

      const observer = new ResizeObserver(

        scheduleLayout

      );


      observer.observe(grid);

    }


    window.addEventListener(

      'resize',

      scheduleLayout,

      { passive: true }

    );


    /* ======================================================
       48.18 — TRAINING TAB VISIBILITY
       ====================================================== */

    if ('MutationObserver' in window) {

      const observer = new MutationObserver(

        scheduleLayout

      );


      observer.observe(panel, {

        attributes: true,

        attributeFilter: [

          'hidden',

          'class',

          'style',

          'aria-hidden'

        ]

      });

    }


    /* ======================================================
       48.19 — INITIAL RENDER
       ====================================================== */

    scheduleLayout();


    if (document.fonts) {

      document.fonts.ready.then(

        scheduleLayout

      );

    }

  };


  /* ========================================================
     48.20 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeTrainingCarousel,

      { once: true }

    );

  }

  else {

    initializeTrainingCarousel();

  }


  window.addEventListener(

    'load',

    initializeTrainingCarousel,

    { once: true }

  );

})();


/* ==========================================================
   END OF MODULE 48 — INFINITE TRAINING CAROUSEL ENGINE
   ========================================================== */

   /* ==========================================================
   MODULE 49 — COMPACT SKILLS & TOOLS

   - 17 selected skills and tools
   - Unified technology grid
   - No category separation
   - Full-color technology logos
   - Automatic alternative logo fallback
   - Day and Night Mode compatibility
   - Premium glossy card compatibility
   - Responsive compact layout
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     49.01 — TECHNOLOGY ICON SOURCES
     ======================================================== */

  const devicon = (name, variant = 'original') =>

    `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;


  const iconify = (name, color = '') =>

    `https://api.iconify.design/${name.replace(':', '/')}.svg` +

    (color

      ? `?color=${encodeURIComponent(color)}`

      : '');


    /* ========================================================
     49.02 — UNIFIED SKILLS & TOOLS DATA

     - 13 selected skills and tools
     - Cisco Packet Tracer as first item
     - Remove Microsoft Office and Canva
     ======================================================== */

  const technologies = [

    {
      name: 'Cisco Packet Tracer',
      description: 'Network Simulation',
      icon: iconify('simple-icons:cisco', '#1BA0D7'),
      alternativeIcon: iconify('lucide:network', '#1BA0D7'),
      color: '#1BA0D7',
      fallback: 'CPT'
    },

    {
      name: 'TCP/IP',
      description: 'Network Protocols',
      icon: iconify('lucide:network', '#38A4EB'),
      color: '#38A4EB',
      fallback: 'IP'
    },

    {
      name: 'IP Addressing & Subnetting',
      description: 'IP Network Design',
      icon: iconify('lucide:git-fork', '#67A6FF'),
      color: '#67A6FF',
      fallback: 'IP'
    },

    {
      name: 'Routing & Switching',
      description: 'Network Infrastructure',
      icon: iconify('lucide:router', '#31B9E5'),
      color: '#31B9E5',
      fallback: 'R/S'
    },

    {
      name: 'Wireless Communications',
      description: 'Wireless Networking',
      icon: iconify('lucide:wifi', '#4EA6FF'),
      color: '#4EA6FF',
      fallback: 'RF'
    },

    {
      name: 'Python',
      description: 'Programming',
      icon: devicon('python'),
      alternativeIcon: iconify('logos:python'),
      color: '#3776AB',
      fallback: 'Py'
    },

    {
      name: 'HTML5',
      description: 'Web Structure',
      icon: devicon('html5'),
      alternativeIcon: iconify('logos:html-5'),
      color: '#E44D26',
      fallback: 'HTML'
    },

    {
      name: 'CSS3',
      description: 'Web Styling',
      icon: devicon('css3'),
      alternativeIcon: iconify('logos:css-3'),
      color: '#2965F1',
      fallback: 'CSS'
    },

    {
      name: 'JavaScript',
      description: 'Web Development',
      icon: devicon('javascript'),
      alternativeIcon: iconify('logos:javascript'),
      color: '#F7DF1E',
      fallback: 'JS'
    },

    {
      name: 'Machine Learning',
      description: 'Intelligent Systems',
      icon: iconify('lucide:brain-circuit', '#38C6AA'),
      color: '#38C6AA',
      fallback: 'ML'
    },

    {
      name: 'Linux',
      description: 'Operating System',
      icon: devicon('linux'),
      alternativeIcon: iconify('logos:linux-tux'),
      color: '#FCC624',
      fallback: 'Linux'
    },

    {
      name: 'Visual Studio Code',
      description: 'Code Editor',
      icon: devicon('vscode'),
      alternativeIcon: iconify('logos:visual-studio-code'),
      color: '#007ACC',
      fallback: 'VS'
    },

    {
      name: 'GitHub',
      description: 'Code Hosting',
      icon: iconify('simple-icons:github', '#F1F1F1'),
      dayIcon: iconify('simple-icons:github', '#181717'),
      color: '#CCCCCC',
      fallback: 'GH'
    }

  ];

  /* ========================================================
     END OF 49.02 — UNIFIED SKILLS & TOOLS DATA
     ======================================================== */


  /* ========================================================
     49.03 — DOM ELEMENT HELPER
     ======================================================== */

  const createElement = (

    tag,

    className,

    content

  ) => {

    const element = document.createElement(tag);

    element.className = className;


    if (content !== undefined) {

      element.textContent = content;

    }


    return element;

  };


  /* ========================================================
     49.04 — CREATE TECHNOLOGY CARD
     ======================================================== */

  const createTechnologyCard = technology => {


    /* MAIN CARD */

    const card = createElement(

      'div',

      'portfolio-tech-card ts126-card ts130-card'

    );


    card.style.setProperty(

      '--ts126-brand',

      technology.color

    );


    /* LOGO CONTAINER */

    const symbol = createElement(

      'span',

      'portfolio-tech-symbol ts126-symbol'

    );


    symbol.setAttribute(

      'aria-hidden',

      'true'

    );


    /* TECHNOLOGY LOGO */

    const image = createElement(

      'img',

      'ts126-logo'

    );


    image.alt = '';

    image.draggable = false;

    image.decoding = 'async';

    image.loading = 'lazy';


    image.dataset.nightIcon = technology.icon;


    if (technology.dayIcon) {

      image.dataset.dayIcon = technology.dayIcon;

    }


    /* LOGO FALLBACK */

    const fallback = createElement(

      'span',

      'ts126-fallback',

      technology.fallback

    );


    fallback.hidden = true;


    let alternativeAttempted = false;


    /* AUTOMATIC ALTERNATIVE LOGO */

    image.addEventListener('error', () => {

      if (

        technology.alternativeIcon &&

        !alternativeAttempted

      ) {

        alternativeAttempted = true;

        image.src = technology.alternativeIcon;

        return;

      }


      image.hidden = true;

      fallback.hidden = false;

    });


    image.addEventListener('load', () => {

      image.hidden = false;

      fallback.hidden = true;

    });


    /* INITIAL THEME LOGO */

    const isDayMode =

      document.documentElement.classList.contains(

        'theme-day'

      );


    image.src =

      isDayMode && technology.dayIcon

        ? technology.dayIcon

        : technology.icon;


    symbol.append(

      image,

      fallback

    );


    /* TECHNOLOGY NAME */

    const title = createElement(

      'h3',

      'ts126-title',

      technology.name

    );



    /* ASSEMBLE COMPLETE CARD */

    card.append(

      symbol,

      title

    );


    return card;

  };


  /* ========================================================
     49.05 — DAY & NIGHT MODE LOGO COMPATIBILITY
     ======================================================== */

  const updateThemeLogos = grid => {


    const isDayMode =

      document.documentElement.classList.contains(

        'theme-day'

      );


    grid.querySelectorAll(

      '.ts126-logo[data-day-icon]'

    ).forEach(image => {


      const source = isDayMode

        ? image.dataset.dayIcon

        : image.dataset.nightIcon;


      if (image.getAttribute('src') !== source) {

        image.src = source;

      }

    });

  };


  /* 49.05a — SKILLS & TOOLS: SINGLE FLUID ENTRANCE
     Only the real technology cards are animated; no layout writes per frame. */
  const initializeSkillsEntrance = (panel, grid) => {
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cards = Array.from(grid.querySelectorAll('.ts130-card'));
    const running = new Map();
    const pending = new Set();
    const show = card => {
      pending.delete(card);
      card.classList.remove('ts161-pending');
      observer.unobserve(card);
    };
    const observer = new IntersectionObserver(entries => {
      if (panel.hidden || reduced.matches || document.hidden) return;
      const visible = entries.filter(entry => entry.isIntersecting && pending.has(entry.target))
        .map(entry => entry.target).sort((a, b) => cards.indexOf(a) - cards.indexOf(b));
      visible.forEach((card, index) => {
        // Backwards fill keeps the first frame stable during the short stagger.
        const animation = card.animate([
          { opacity: 0, translate: '0 14px' },
          { opacity: 1, translate: '0 0' }
        ], { duration: 520, delay: Math.min(index * 30, 180),
          easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
        running.set(card, animation);
        show(card);
        const cleanup = () => {
          if (running.get(card) === animation) running.delete(card);
        };
        animation.onfinish = cleanup;
        animation.oncancel = cleanup;
      });
    }, { threshold: 0, rootMargin: '0px 0px 24px 0px' });
    const reset = () => {
      running.forEach(animation => animation.cancel());
      running.clear();
      observer.disconnect();
      pending.clear();
      cards.forEach(card => {
        card.classList.toggle('ts161-pending', !reduced.matches);
        if (!reduced.matches) {
          pending.add(card);
          if (!panel.hidden && !document.hidden) observer.observe(card);
        }
      });
    };
    let hidden = panel.hidden;
    new MutationObserver(() => {
      if (hidden === panel.hidden) return;
      hidden = panel.hidden;
      reset();
    }).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
    reduced.addEventListener?.('change', reset);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !panel.hidden && !reduced.matches) {
        pending.forEach(card => { observer.unobserve(card); observer.observe(card); });
      }
    });
    reset();
  };


  /* ========================================================
     49.06 — INITIALIZE UNIFIED SKILLS & TOOLS
     ======================================================== */

  const initializeSkillsAndTools = () => {


    const panel = document.getElementById(

      'portfolioTech'

    );


    if (!panel) return;


    const grid = panel.querySelector(

      '.portfolio-tech-grid'

    );


    if (!grid) return;


    if (grid.dataset.ts130Ready === 'true') return;


    /* REMOVE PREVIOUS GROUPED LAYOUT */

    grid.classList.remove(

      'ts127-grouped'

    );


    /* APPLY NEW COMPACT GRID */

    grid.classList.add(

      'ts126-grid',

      'ts130-flat'

    );


    /* CREATE ALL TECHNOLOGY CARDS */

    const fragment = document.createDocumentFragment();


    technologies.forEach(technology => {

      fragment.appendChild(

        createTechnologyCard(technology)

      );

    });


    /* RENDER ONE UNIFIED GRID */

    grid.replaceChildren(fragment);


    grid.dataset.ts126Ready = 'true';

    grid.dataset.ts130Ready = 'true';

    initializeSkillsEntrance(panel, grid);

    /* SYNCHRONIZE THEME LOGOS */

    updateThemeLogos(grid);


    /* OBSERVE DAY & NIGHT MODE */

    if ('MutationObserver' in window) {

      const themeObserver = new MutationObserver(

        () => updateThemeLogos(grid)

      );


      themeObserver.observe(

        document.documentElement,

        {

          attributes: true,

          attributeFilter: ['class']

        }

      );

    }

  };


  /* ========================================================
     49.07 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeSkillsAndTools,

      { once: true }

    );

  }

  else {

    initializeSkillsAndTools();

  }


  window.addEventListener(

    'load',

    initializeSkillsAndTools,

    { once: true }

  );


})();


/* ==========================================================
   END OF MODULE 49 — COMPACT SKILLS & TOOLS
   ========================================================== */

   /* ==========================================================
   MODULE 50 — REPEATABLE CINEMATIC CONTACT ANIMATION

   - Smooth cinematic entrance
   - Left and right slide animations
   - Soft fade and blur effects
   - Staggered social media cards
   - Sequential form field animations
   - Replay when returning to Contact
   - Automatic scroll visibility detection
   - Preserve contact form input values
   - Preserve existing glossy interactions
   - Day and Night Mode compatibility
   - Responsive animation distances
   - Reduced motion accessibility
   - Compatible with CSS Module 132
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     50.01 — INITIALIZATION
     ======================================================== */

  const initializeContactAnimation = () => {

    const section = document.getElementById('contact');

    if (!section) return;

    if (section.dataset.ct132Ready === 'true') return;

    section.dataset.ct132Ready = 'true';


    /* ======================================================
       50.02 — ANIMATION CONFIGURATION
       ====================================================== */

    const config = {

      easing: 'cubic-bezier(.16, 1, .3, 1)',

      desktopDistance: 48,

      mobileDistance: 24,

      mobileBreakpoint: 700,

      defaultDuration: 1050

    };


    const reducedMotion = window.matchMedia(

      '(prefers-reduced-motion: reduce)'

    );


    const animationItems = new Map();

    const activeAnimations = new Map();


    let contactIsVisible = false;


    /* ======================================================
       50.03 — REGISTER ANIMATION ELEMENTS
       ====================================================== */

    const register = (selector, options = {}) => {

      const elements = section.querySelectorAll(selector);


      elements.forEach((element, index) => {

        animationItems.set(element, {

          direction: options.direction || 'up',

          delay:

            Math.round(((options.delay || 0) + index * (options.stagger || 0)) * .65),

          duration:

            options.duration || config.defaultDuration,

          distance: options.distance || 1,

          scale: options.scale || 1,

          blur: 0

        });

      });

    };


    /* ======================================================
       50.04 — LEFT COLUMN ANIMATIONS
       ====================================================== */


    /* EYEBROW TITLE */

    register('.contact-eyebrow', {

      direction: 'left',

      delay: 0,

      duration: 850,

      distance: .7

    });


    /* MAIN CONTACT TITLE */

    register('.contact-title', {

      direction: 'left',

      delay: 100,

      duration: 1350,

      distance: 1.4,

      scale: .98,

      blur: 5

    });


    /* CONTACT DESCRIPTION */

    register('.contact-description', {

      direction: 'up',

      delay: 220,

      duration: 1050,

      distance: .8,

      blur: 2

    });


    /* OPEN TO WORK AVAILABILITY */

    register('.contact-availability', {

      direction: 'up',

      delay: 320,

      duration: 1000,

      distance: .6,

      scale: .92

    });


    /* CONNECT WITH ME HEADING */

    register('.contact-social-heading', {

      direction: 'left',

      delay: 50,

      duration: 850,

      distance: .7

    });


    /* ======================================================
       50.05 — SOCIAL MEDIA CARD ANIMATIONS
       ====================================================== */

    register('.contact-social', {

      direction: 'up',

      delay: 100,

      stagger: 100,

      duration: 1000,

      distance: .9,

      scale: .96

    });


    /* ======================================================
       50.06 — RIGHT COLUMN FORM CARD
       ====================================================== */

    register('.contact-form-card', {

      direction: 'right',

      delay: 140,

      duration: 1350,

      distance: 1.4,

      scale: .98

    });


    /* ======================================================
       50.07 — FORM HEADING AND DESCRIPTION
       ====================================================== */

    register('.contact-form-heading', {

      direction: 'up',

      delay: 260,

      duration: 950,

      distance: .5

    });


    register('.contact-form-description', {

      direction: 'up',

      delay: 320,

      duration: 950,

      distance: .5

    });


    /* ======================================================
       50.08 — SEQUENTIAL FORM FIELD ANIMATIONS
       ====================================================== */

    register('.contact-form-field', {

      direction: 'up',

      delay: 370,

      stagger: 90,

      duration: 950,

      distance: .65

    });


    /* SEND MESSAGE BUTTON */

    register('.contact-submit', {

      direction: 'up',

      delay: 650,

      duration: 1050,

      distance: .6,

      scale: .96

    });


    /* FORM FOOTNOTE */

    register('.contact-form-note', {

      direction: 'up',

      delay: 100,

      duration: 850,

      distance: .4

    });


    /* ======================================================
       50.09 — CONTACT FOOTER
       ====================================================== */

    register('.contact-bottom', {

      direction: 'up',

      delay: 100,

      duration: 1050,

      distance: .6

    });


    /* ======================================================
       50.10 — REMOVE PREVIOUS REVEAL CLASSES

       Prevent conflicts with older Contact animations.
       Other website sections remain unchanged.
       ====================================================== */

    animationItems.forEach((options, element) => {

      element.classList.remove(

        'cosmic-reveal',

        'cosmic-shown',

        'ct132-pending',

        'ct132-running'

      );


      element.style.removeProperty('--cosmic-delay');


      element.classList.add('ct132-item');

    });


    /* ======================================================
       50.11 — ANIMATION SUPPORT CHECK
       ====================================================== */

    if (

      !('IntersectionObserver' in window)

    ) {

      return;

    }


    /* ======================================================
       50.12 — CALCULATE MOVEMENT DISTANCE
       ====================================================== */

    const getMovement = options => {

      const isMobile =

        window.innerWidth <= config.mobileBreakpoint;


      const baseDistance = isMobile

        ? config.mobileDistance

        : config.desktopDistance;


      const distance =

        baseDistance * options.distance;


      let x = 0;

      let y = 0;


      switch (options.direction) {

        case 'left':

          x = -distance;

          break;


        case 'right':

          x = distance;

          break;


        case 'down':

          y = -distance;

          break;


        default:

          y = distance;

          break;

      }


      /* REDUCE SIDE MOVEMENT ON MOBILE */

      if (isMobile && x !== 0) {

        y = distance * .7;

        x *= .35;

      }


      return { x, y };

    };


    /* ======================================================
       50.13 — CANCEL EXISTING ANIMATION
       ====================================================== */

    // Pre-arm entrance states before the viewport reaches Contact.
    // No forced layout or computed-style reads in the reveal callback.
    const revealProperties = ['opacity', 'translate', 'transition'];
    const prepared = new Map();
    const restoreInline = (element, saved) => {
      for (const [name, value, priority] of saved) {
        if (value) element.style.setProperty(name, value, priority);
        else element.style.removeProperty(name);
      }
    };
    const cancelElementAnimation = element => {
      const active = activeAnimations.get(element);
      if (active) {
        clearTimeout(active.timer);
        activeAnimations.delete(element);
      }
      const state = prepared.get(element);
      if (state) {
        element.style.setProperty('transition', 'none', 'important');
        restoreInline(element, state.saved.filter(([name]) => name !== 'transition'));
        element.classList.remove('ct132-running', 'ct132-pending');
        restoreInline(element, state.saved.filter(([name]) => name === 'transition'));
        prepared.delete(element);
      }
      element.classList.remove('ct132-running');
      if (!activeAnimations.size) section.classList.remove('ct132-entrance-busy');
    };
    const revealElements = elements => {
      if (reducedMotion.matches) return;
      for (const element of elements) {
        const state = prepared.get(element);
        if (!state || !element.classList.contains('ct132-pending')) continue;
        const {options, finalOpacity, finalTranslate} = state;
        const duration = Math.round(options.duration * .82);
        const delay = Math.min(options.delay, 150);
        const timing = `${duration}ms cubic-bezier(.22,.61,.36,1) ${delay}ms`;
        section.classList.add('ct132-entrance-busy');
        element.classList.add('ct132-running');
        element.classList.remove('ct132-pending');
        element.style.setProperty('transition', `opacity ${timing}, translate ${timing}`, 'important');
        element.style.setProperty('opacity', finalOpacity, 'important');
        element.style.setProperty('translate', finalTranslate, 'important');
        const active = {timer: 0};
        activeAnimations.set(element, active);
        active.timer = setTimeout(() => {
          if (activeAnimations.get(element) === active) cancelElementAnimation(element);
        }, duration + delay + 100);
      }
    };


    /* ======================================================
       50.15 — INDIVIDUAL ELEMENT VISIBILITY OBSERVER
       ====================================================== */

    const observer = new IntersectionObserver(

      entries => {
        if (reducedMotion.matches) return;
        const visible = entries.filter(entry => entry.isIntersecting && entry.intersectionRatio > 0);
        revealElements(visible.map(entry => entry.target));
        visible.forEach(entry => observer.unobserve(entry.target));
      },

      {

        root: null,

        threshold: .01,

        rootMargin: '56px 0px 56px 0px'

      }

    );


    /* ======================================================
       50.16 — PREPARE CONTACT ANIMATIONS

       Restore hidden entrance states without replacing
       any form inputs or contact elements.
       ====================================================== */

    const prepareContactAnimations = () => {
      observer.disconnect();
      for (const element of animationItems.keys()) cancelElementAnimation(element);
      if (reducedMotion.matches) return;
      // Read all resting styles together, before writing hidden states.
      for (const [element, options] of animationItems) {
        const saved = revealProperties.map(name => [name,
          element.style.getPropertyValue(name), element.style.getPropertyPriority(name)]);
        const resting = getComputedStyle(element);
        prepared.set(element, {options, saved, finalOpacity: resting.opacity,
          finalTranslate: resting.translate === 'none' ? '0px 0px' : resting.translate});
      }
      for (const [element, state] of prepared) {
        const movement = getMovement(state.options);
        const nested = !!element.closest('.contact-form-card') && !element.matches('.contact-form-card');
        const distance = nested ? .32 : .58;
        element.style.setProperty('transition', 'none', 'important');
        element.style.setProperty('opacity', '0', 'important');
        element.style.setProperty('translate', `${movement.x * distance}px ${movement.y * distance}px`, 'important');
        element.classList.add('ct132-pending');
        observer.observe(element);
      }
    };


    /* ======================================================
       50.17 — START CONTACT ANIMATION SESSION
       ====================================================== */

    const startContactAnimations = () => {

      if (reducedMotion.matches) return;


      animationItems.forEach((options, element) => {

        if (

          element.classList.contains('ct132-pending')

        ) {

          observer.observe(element);

        }

      });

    };


    /* ======================================================
       50.18 — REPEATABLE CONTACT REVEAL

       Enter Contact  : play animations
       Stay in Contact: preserve visible elements
       Leave Contact  : reset animations
       Return Contact : replay animations
       ====================================================== */

    const contactReplayObserver = new IntersectionObserver(

      entries => {

        entries.forEach(entry => {

          const isVisible =

            entry.isIntersecting &&

            entry.intersectionRatio > 0;


          /* ENTER CONTACT SECTION */

          if (isVisible && !contactIsVisible) {

            contactIsVisible = true;


            // Targets are already armed by prepareContactAnimations().

            return;

          }


          /* LEAVE CONTACT SECTION */

          if (!isVisible && contactIsVisible) {

            contactIsVisible = false;


            prepareContactAnimations();

          }

        });

      },

      {

        root: null,

        threshold: [0, .001],

        rootMargin: '160px 0px 160px 0px'

      }

    );


    /* ======================================================
       50.19 — IMMEDIATE VISIBILITY HELPER

       Keep focused elements accessible and usable.
       ====================================================== */

    const showImmediately = element => {

      observer.unobserve(element);


      cancelElementAnimation(element);


      element.classList.remove(

        'ct132-pending',

        'ct132-running'

      );

    };


    /* ======================================================
       50.20 — KEYBOARD AND FORM ACCESSIBILITY
       ====================================================== */

    section.addEventListener(

      'focusin',

      event => {

        animationItems.forEach((options, element) => {

          if (

            element === event.target ||

            element.contains(event.target)

          ) {

            showImmediately(element);

          }

        });

      }

    );


    /* ======================================================
       50.21 — REDUCED MOTION PREFERENCE
       ====================================================== */

    const handleMotionPreference = event => {

      if (event.matches) {

        observer.disconnect();


        animationItems.forEach((options, element) => {

          showImmediately(element);

        });


        section.classList.remove('ct132-ready');

        return;

      }


      section.classList.add('ct132-ready');


      /*
         Do not hide elements while the user
         is currently viewing Contact.
      */

      if (!contactIsVisible) {

        prepareContactAnimations();

      }

    };


    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(

        'change',

        handleMotionPreference

      );

    }


    /* ======================================================
       50.22 — INITIAL ANIMATION PREPARATION
       ====================================================== */

    if (!reducedMotion.matches) {

      section.classList.add('ct132-ready');


      prepareContactAnimations();

    }


    /* START CONTACT VISIBILITY MONITORING */

    contactReplayObserver.observe(section);

    // Pause expensive Contact decorative paints while scrolling, then resume.
    let scrollIdle = 0;
    const resumeDecorations = () => {
      scrollIdle = 0;
      section.classList.remove('ct132-scroll-busy');
    };
    window.addEventListener('scroll', () => {
      if (!contactIsVisible || reducedMotion.matches) return;
      if (!scrollIdle) section.classList.add('ct132-scroll-busy');
      clearTimeout(scrollIdle);
      scrollIdle = setTimeout(resumeDecorations, 150);
    }, {passive: true});
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { clearTimeout(scrollIdle); resumeDecorations(); }
    });



  };


  /* ========================================================
     50.23 — SAFE DOM INITIALIZATION
     ======================================================== */

  const scheduleInitialization = () => {

    requestAnimationFrame(() => {

      initializeContactAnimation();

    });

  };


  if (document.readyState !== 'loading') {

    scheduleInitialization();

  }

  else {

    window.addEventListener(

      'DOMContentLoaded',

      scheduleInitialization,

      { once: true }

    );

  }


})();


/* ==========================================================
   END OF MODULE 50 — REPEATABLE CINEMATIC CONTACT ANIMATION
   ========================================================== */

   /* ==========================================================
   MODULE 51 — ORIGINAL CONTACT SOCIAL MEDIA LOGOS

   - Original full-color Gmail logo
   - LinkedIn blue background and white lettering
   - Gradient Instagram logo
   - Original green WhatsApp logo
   - Preserve existing social media links
   - Automatic logo fallback
   - Day and Night Mode compatibility
   - Preserve Contact entrance animations
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     51.01 — LINKEDIN BLUE & WHITE SVG LOGO

     Fixed original brand colors.
     Independent from website theme colors.
     ======================================================== */

  const linkedinSVG = `

    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
    >

      <rect
        width="24"
        height="24"
        rx="3"
        fill="#0A66C2"
      />

      <path

        fill="#FFFFFF"

        d="M6.5 8.5h3V20h-3V8.5ZM8 3a1.75 1.75
           0 1 0 0 3.5A1.75 1.75 0 0 0 8 3Zm3.6
           5.5h2.9v1.57h.04c.4-.77 1.4-1.94
           3.65-1.94 3.1 0 3.81 2.04 3.81
           4.69V20h-3v-6.3c0-1.5-.03-2.7-1.8-2.7
           -1.8 0-2.6 1.22-2.6 2.7V20h-3V8.5Z"

        transform="translate(-1.5 0) scale(.96)"

      />

    </svg>

  `;


  const linkedinDataURL =

    'data:image/svg+xml;charset=UTF-8,' +

    encodeURIComponent(linkedinSVG);


  /* ========================================================
     51.02 — SOCIAL MEDIA BRAND LOGO CONFIGURATION
     ======================================================== */

  const socialLogos = {


    /* GMAIL */

    email: {

      source:

        'https://api.iconify.design/logos/google-gmail.svg',

      color: '#EA4335'

    },


    /* LINKEDIN — BLUE BACKGROUND & WHITE LETTERING */

    linkedin: {

      source: linkedinDataURL,

      color: '#0A66C2'

    },


    /* INSTAGRAM */

    instagram: {

      source:

        'https://api.iconify.design/skill-icons/instagram.svg',

      color: '#E1306C'

    },


    /* WHATSAPP */

    whatsapp: {

      source:

        'https://api.iconify.design/logos/whatsapp-icon.svg',

      color: '#25D366'

    }

  };


  /* ========================================================
     51.03 — INITIALIZE SOCIAL MEDIA BRAND LOGOS
     ======================================================== */

  const initializeSocialLogos = () => {


    const contact = document.getElementById(

      'contact'

    );


    if (!contact) return;


    const cards = contact.querySelectorAll(

      '.contact-social'

    );


    /* ======================================================
       PROCESS EACH SOCIAL MEDIA CARD
       ====================================================== */

    cards.forEach(card => {


      /* PREVENT DUPLICATE INITIALIZATION */

      if (

        card.dataset.ct134Ready === 'true'

      ) return;


      /* GET SOCIAL MEDIA NAME */

      const name = card.querySelector(

        '.contact-social-name'

      );


      /* GET EXISTING ICON CONTAINER */

      const symbol = card.querySelector(

        '.contact-social-icon'

      );


      if (!name || !symbol) return;


      /* DETECT SOCIAL MEDIA PLATFORM */

      const platform = name.textContent

        .trim()

        .toLowerCase();


      const logo = socialLogos[platform];


      if (!logo) return;


      card.dataset.ct134Ready = 'true';


      /* ====================================================
         APPLY SOCIAL MEDIA BRAND CLASSES
         ==================================================== */

      card.classList.add(

        'ct134-social',

        `ct134-${platform}`

      );


      card.style.setProperty(

        '--ct134-brand',

        logo.color

      );


      /* ====================================================
         CREATE BRAND LOGO IMAGE
         ==================================================== */

      const image = document.createElement('img');


      image.className = 'ct134-brand-logo';

      image.alt = '';

      image.draggable = false;

      image.decoding = 'async';

      image.loading = 'eager';


      /* ====================================================
         SUCCESSFUL LOGO LOADING

         Replace only the existing icon.
         Preserve all contact card functionality.
         ==================================================== */

      image.addEventListener(

        'load',

        () => {

          symbol.replaceChildren(image);


          symbol.classList.add(

            'ct134-brand-icon'

          );


          symbol.setAttribute(

            'aria-hidden',

            'true'

          );

        },

        { once: true }

      );


      /* ====================================================
         AUTOMATIC LOGO FALLBACK

         Keep the original icon if loading fails.
         ==================================================== */

      image.addEventListener(

        'error',

        () => {

          card.dataset.ct134Ready = 'false';

        },

        { once: true }

      );


      /* ====================================================
         LOAD BRAND LOGO
         ==================================================== */

      image.src = logo.source;


    });

  };


  /* ========================================================
     51.04 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeSocialLogos,

      { once: true }

    );

  }

  else {

    initializeSocialLogos();

  }


  /* ========================================================
     51.05 — FINAL INITIALIZATION SAFETY CHECK
     ======================================================== */

  window.addEventListener(

    'load',

    initializeSocialLogos,

    { once: true }

  );


})();


/* ==========================================================
   END OF MODULE 51 — ORIGINAL CONTACT SOCIAL MEDIA LOGOS
   ========================================================== */

   /* ==========================================================
   MODULE 52 — INTERACTIVE CONTACT GLASS CURSOR ENGINE

   - Real-time cursor tracking
   - Smooth metallic text reflections
   - Interactive background star parallax
   - Natural interpolation
   - Automatic pointer reset
   - Preserve existing Contact animations
   - No additional particle canvas
   - Reduced motion accessibility
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     52.01 — INITIALIZATION
     ======================================================== */

  const initializeContactGlass = () => {

    const section = document.getElementById(

      'contact'

    );


    if (!section) return;


    if (section.dataset.ct135Ready === 'true') return;


    const headings = Array.from(

      section.querySelectorAll(

        '.contact-title, ' +

        '.contact-title em, ' +

        '.contact-form-heading'

      )

    );


    if (!headings.length) return;


    section.dataset.ct135Ready = 'true';

    section.classList.add('ct135-ready');


    /* ======================================================
       52.02 — INTERACTION CONFIGURATION
       ====================================================== */

    const config = {

      textEase: .12,

      starEase: .065,

      starDistanceX: 9,

      starDistanceY: 7,

      settleThreshold: .08

    };


    const reducedMotion = window.matchMedia(

      '(prefers-reduced-motion: reduce)'

    );


    const finePointer = window.matchMedia(

      '(hover: hover) and (pointer: fine)'

    );


    /* ======================================================
       52.03 — POINTER STATE
       ====================================================== */

    let pointerX = 0;

    let pointerY = 0;

    let pointerActive = false;

    let frame = 0;


    let starX = 0;

    let starY = 0;


    /* ======================================================
       52.04 — INDIVIDUAL HEADING STATES
       ====================================================== */

    const headingStates = headings.map(element => ({

      element,

      x: null,

      y: null

    }));


    /* ======================================================
       52.05 — MATHEMATICAL HELPERS
       ====================================================== */

    const lerp = (start, end, amount) => {

      return start + (end - start) * amount;

    };


    const clamp = (value, min, max) => {

      return Math.min(

        Math.max(value, min),

        max

      );

    };


    /* ======================================================
       52.06 — POINTER POSITION CALCULATION
       ====================================================== */

    const getHeadingTarget = rect => {


      /* DEFAULT GLOSSY REFLECTION POSITION */

      if (!pointerActive) {

        return {

          x: rect.width * .5,

          y: rect.height * .35

        };

      }


      /* REAL CURSOR POSITION RELATIVE TO TEXT */

      return {

        x: pointerX - rect.left,

        y: pointerY - rect.top

      };

    };


    /* ======================================================
       52.07 — STAR PARALLAX TARGET
       ====================================================== */

    const getStarTarget = () => {

      if (!pointerActive) {

        return {

          x: 0,

          y: 0

        };

      }


      const rect = section.getBoundingClientRect();


      const visibleTop = Math.max(

        rect.top,

        0

      );


      const visibleBottom = Math.min(

        rect.bottom,

        window.innerHeight

      );


      const visibleHeight = Math.max(

        visibleBottom - visibleTop,

        1

      );


      const normalizedX = clamp(

        (

          (pointerX - rect.left) /

          Math.max(rect.width, 1)

        ) * 2 - 1,

        -1,

        1

      );


      const normalizedY = clamp(

        (

          (pointerY - visibleTop) /

          visibleHeight

        ) * 2 - 1,

        -1,

        1

      );


      return {

        x: normalizedX * config.starDistanceX,

        y: normalizedY * config.starDistanceY

      };

    };


    /* ======================================================
       52.08 — SMOOTH ANIMATION FRAME
       ====================================================== */

    const updateFrame = () => {


      frame = 0;


      if (

        reducedMotion.matches ||

        !finePointer.matches

      ) return;


      let needsAnotherFrame = false;


      /* ====================================================
         UPDATE GLOSSY TEXT REFLECTIONS
         ==================================================== */

      const boxes = headingStates.map(state => state.element.getBoundingClientRect());
      headingStates.forEach((state, i) => {
        const rect = boxes[i];
        const target = getHeadingTarget(rect);
        if (state.x === null || state.y === null) {
          state.x = rect.width * .5;

          state.y = rect.height * .35;

        }


        state.x = lerp(

          state.x,

          target.x,

          config.textEase

        );


        state.y = lerp(

          state.y,

          target.y,

          config.textEase

        );


        state.element.style.setProperty(

          '--ct135-mx',

          `${state.x.toFixed(2)}px`

        );


        state.element.style.setProperty(

          '--ct135-my',

          `${state.y.toFixed(2)}px`

        );


        if (

          Math.abs(target.x - state.x) >

          config.settleThreshold ||

          Math.abs(target.y - state.y) >

          config.settleThreshold

        ) {

          needsAnotherFrame = true;

        }

      });


      /* ====================================================
         UPDATE COSMIC STAR PARALLAX
         ==================================================== */

      /* STOP RENDERING WHEN MOTION HAS SETTLED */

      if (needsAnotherFrame) {

        frame = requestAnimationFrame(

          updateFrame

        );

      }

    };


    /* ======================================================
       52.09 — REQUEST ANIMATION FRAME
       ====================================================== */

    const queueFrame = () => {

      if (

        frame ||

        reducedMotion.matches ||

        !finePointer.matches

      ) return;


      frame = requestAnimationFrame(

        updateFrame

      );

    };


    /* ======================================================
       52.10 — REAL-TIME POINTER TRACKING
       ====================================================== */

    section.addEventListener(

      'pointermove',

      event => {


        if (

          reducedMotion.matches ||

          !finePointer.matches ||

          event.pointerType === 'touch'

        ) return;


        pointerActive = true;

        pointerX = event.clientX;

        pointerY = event.clientY;


        queueFrame();


      },

      { passive: true }

    );


    /* ======================================================
       52.11 — SMOOTH POINTER LEAVE RESET
       ====================================================== */

    const resetPointer = () => {


      pointerActive = false;


      queueFrame();

    };


    section.addEventListener(

      'pointerleave',

      resetPointer

    );


    section.addEventListener(

      'pointercancel',

      resetPointer

    );


    window.addEventListener(

      'blur',

      resetPointer

    );


    /* ======================================================
       52.12 — SCROLL POSITION SYNCHRONIZATION
       ====================================================== */

    window.addEventListener(

      'scroll',

      () => {

        if (!pointerActive) return;


        const rect = section.getBoundingClientRect();


        if (

          rect.bottom <= 0 ||

          rect.top >= window.innerHeight

        ) {

          resetPointer();

          return;

        }


        queueFrame();

      },

      { passive: true }

    );


    /* ======================================================
       52.13 — RESPONSIVE RESIZE RESET
       ====================================================== */

    const resetGeometry = () => {


      headingStates.forEach(state => {

        state.x = null;

        state.y = null;

      });


      queueFrame();

    };


    window.addEventListener(

      'resize',

      resetGeometry,

      { passive: true }

    );


    if (document.fonts) {

      document.fonts.ready.then(

        resetGeometry

      );

    }


    /* ======================================================
       52.14 — RESET ALL INTERACTIVE STYLES
       ====================================================== */

    const resetAll = () => {


      if (frame) {

        cancelAnimationFrame(frame);

        frame = 0;

      }


      pointerActive = false;


      headingStates.forEach(state => {


        state.x = null;

        state.y = null;


        state.element.style.removeProperty(

          '--ct135-mx'

        );


        state.element.style.removeProperty(

          '--ct135-my'

        );

      });


      starX = 0;

      starY = 0;


      section.style.removeProperty(

        '--ct135-star-x'

      );


      section.style.removeProperty(

        '--ct135-star-y'

      );

    };


    /* ======================================================
       52.15 — ACCESSIBILITY AND DEVICE CHANGES
       ====================================================== */

    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(

        'change',

        resetAll

      );

    }


    if (finePointer.addEventListener) {

      finePointer.addEventListener(

        'change',

        resetAll

      );

    }


    /* ======================================================
       52.16 — INITIAL RENDER
       ====================================================== */

    queueFrame();


  };


  /* ========================================================
     52.17 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeContactGlass,

      { once: true }

    );

  } else {

    initializeContactGlass();

  }


  window.addEventListener(

    'load',

    initializeContactGlass,

    { once: true }

  );


})();


/* ==========================================================
   END OF MODULE 52 — INTERACTIVE CONTACT GLASS CURSOR ENGINE
   ========================================================== */

   /* ==========================================================
   MODULE 54 — INTERACTIVE LIQUID GLASS BUTTON ENGINE

   - Real-time pointer tracking
   - Smooth cursor reflection
   - Interactive 3D tilt
   - Magnetic arrow movement
   - Smooth pointer leave reset
   - Frame-based interpolation
   - Preserve existing form submission
   - Reduced motion accessibility
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     54.01 — INITIALIZATION
     ======================================================== */

  const initializeGlassButton = () => {

    const button = document.getElementById(

      'contactSubmit'

    );


    if (!button) return;


    if (button.dataset.ct138Ready === 'true') return;


    button.dataset.ct138Ready = 'true';


    /* ======================================================
       54.02 — INTERACTION CONFIGURATION
       ====================================================== */

    const config = {

      tiltX: 9,

      tiltY: 7,

      arrowDistance: 5,

      smoothing: .13,

      settleThreshold: .025

    };


    const finePointer = window.matchMedia(

      '(hover: hover) and (pointer: fine)'

    );


    const reducedMotion = window.matchMedia(

      '(prefers-reduced-motion: reduce)'

    );


    /* ======================================================
       54.03 — CURRENT ANIMATION STATE
       ====================================================== */

    const current = {

      x: 50,

      y: 50,

      rotateX: 0,

      rotateY: 0,

      arrowX: 0,

      arrowY: 0

    };


    const target = {

      ...current

    };


    let frame = 0;


    /* ======================================================
       54.04 — MATHEMATICAL HELPERS
       ====================================================== */

    const clamp = (value, min, max) => {

      return Math.min(

        Math.max(value, min),

        max

      );

    };


    const lerp = (start, end, amount) => {

      return start + (end - start) * amount;

    };


    /* ======================================================
       54.05 — APPLY INTERACTIVE CSS VARIABLES
       ====================================================== */

    const applyStyles = () => {


      button.style.setProperty(

        '--ct138-x',

        `${current.x.toFixed(2)}%`

      );


      button.style.setProperty(

        '--ct138-y',

        `${current.y.toFixed(2)}%`

      );


      button.style.setProperty(

        '--ct138-rx',

        `${current.rotateX.toFixed(3)}deg`

      );


      button.style.setProperty(

        '--ct138-ry',

        `${current.rotateY.toFixed(3)}deg`

      );


      button.style.setProperty(

        '--ct138-arrow-x',

        `${current.arrowX.toFixed(3)}px`

      );


      button.style.setProperty(

        '--ct138-arrow-y',

        `${current.arrowY.toFixed(3)}px`

      );

    };


    /* ======================================================
       54.06 — SMOOTH ANIMATION FRAME
       ====================================================== */

    const updateFrame = () => {

      frame = 0;


      if (

        reducedMotion.matches ||

        !finePointer.matches

      ) return;


      let needsAnotherFrame = false;


      Object.keys(current).forEach(key => {


        current[key] = lerp(

          current[key],

          target[key],

          config.smoothing

        );


        const difference = Math.abs(

          target[key] - current[key]

        );


        if (difference > config.settleThreshold) {

          needsAnotherFrame = true;

        }

        else {

          current[key] = target[key];

        }


      });


      applyStyles();


      if (needsAnotherFrame) {

        frame = requestAnimationFrame(

          updateFrame

        );

      }

    };


    /* ======================================================
       54.07 — REQUEST ANIMATION FRAME
       ====================================================== */

    const queueFrame = () => {

      if (

        frame ||

        reducedMotion.matches ||

        !finePointer.matches

      ) return;


      frame = requestAnimationFrame(

        updateFrame

      );

    };


    /* ======================================================
       54.08 — REAL-TIME POINTER POSITION
       ====================================================== */

    const handlePointerMove = event => {


      if (

        reducedMotion.matches ||

        !finePointer.matches ||

        event.pointerType === 'touch' ||

        button.disabled

      ) return;


      const rect = button.getBoundingClientRect();


      const x = clamp(

        (event.clientX - rect.left) /

        Math.max(rect.width, 1),

        0,

        1

      );


      const y = clamp(

        (event.clientY - rect.top) /

        Math.max(rect.height, 1),

        0,

        1

      );


      const normalizedX = x * 2 - 1;

      const normalizedY = y * 2 - 1;


      /* CURSOR GLASS REFLECTION */

      target.x = x * 100;

      target.y = y * 100;


      /* 3D GLASS TILT */

      target.rotateX =

        -normalizedY * config.tiltX;


      target.rotateY =

        normalizedX * config.tiltY;


      /* MAGNETIC ARROW RESPONSE */

      target.arrowX =

        normalizedX * config.arrowDistance;


      target.arrowY =

        normalizedY * config.arrowDistance;


      queueFrame();

    };


    /* ======================================================
       54.09 — SMOOTH RESET
       ====================================================== */

    const resetPointer = () => {


      target.x = 50;

      target.y = 50;


      target.rotateX = 0;

      target.rotateY = 0;


      target.arrowX = 0;

      target.arrowY = 0;


      queueFrame();

    };


    /* ======================================================
       54.10 — POINTER EVENT REGISTRATION
       ====================================================== */

    button.addEventListener(

      'pointerenter',

      handlePointerMove,

      { passive: true }

    );


    button.addEventListener(

      'pointermove',

      handlePointerMove,

      { passive: true }

    );


    button.addEventListener(

      'pointerleave',

      resetPointer

    );


    button.addEventListener(

      'pointercancel',

      resetPointer

    );


    window.addEventListener(

      'blur',

      resetPointer

    );


    /* ======================================================
       54.11 — IMMEDIATE RESET
       ====================================================== */

    const resetImmediately = () => {


      if (frame) {

        cancelAnimationFrame(frame);

        frame = 0;

      }


      Object.assign(target, {

        x: 50,

        y: 50,

        rotateX: 0,

        rotateY: 0,

        arrowX: 0,

        arrowY: 0

      });


      Object.assign(current, target);


      applyStyles();

    };


    /* ======================================================
       54.12 — OBSERVE FORM SUBMISSION STATE
       ====================================================== */

    if ('MutationObserver' in window) {


      const buttonObserver = new MutationObserver(

        () => {

          if (button.disabled) {

            resetImmediately();

          }

        }

      );


      buttonObserver.observe(button, {

        attributes: true,

        attributeFilter: ['disabled']

      });

    }


    /* ======================================================
       54.13 — ACCESSIBILITY AND DEVICE CHANGES
       ====================================================== */

    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(

        'change',

        resetImmediately

      );

    }


    if (finePointer.addEventListener) {

      finePointer.addEventListener(

        'change',

        resetImmediately

      );

    }


    /* ======================================================
       54.14 — INITIAL GLASS STATE
       ====================================================== */

    resetImmediately();


  };


  /* ========================================================
     54.15 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeGlassButton,

      { once: true }

    );

  }

  else {

    initializeGlassButton();

  }


})();


/* ==========================================================
   END OF MODULE 54 — INTERACTIVE LIQUID GLASS BUTTON ENGINE
   ========================================================== */
   
   /* ==========================================================
   MODULE 55 — PORTFOLIO TITLE SPELLING CORRECTION

   - Correct Portofolio to Portfolio
   - Preserve original typography
   - Preserve glossy reflections
   - Preserve scroll animations
   ========================================================== */

(() => {

  'use strict';

  const initializePortfolioTitle = () => {

    const title = document.getElementById(
      'portfolioMainTitle'
    );

    if (!title) return;

    const correctSpelling = () => {

      const walker = document.createTreeWalker(
        title,
        NodeFilter.SHOW_TEXT
      );

      let node;

      while ((node = walker.nextNode())) {

        const corrected = node.nodeValue
          .replace(/Portofolio/g, 'Portfolio')
          .replace(/PORTOFOLIO/g, 'PORTFOLIO')
          .replace(/portofolio/g, 'portfolio');

        if (node.nodeValue !== corrected) {

          node.nodeValue = corrected;

        }

      }

    };

    correctSpelling();

    const observer = new MutationObserver(
      correctSpelling
    );

    observer.observe(title, {

      childList: true,
      subtree: true,
      characterData: true

    });

  };

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      initializePortfolioTitle,
      { once: true }
    );

  } else {

    initializePortfolioTitle();

  }

})();

/* ==========================================================
   END OF MODULE 55 — PORTFOLIO TITLE SPELLING CORRECTION
   ========================================================== */

   /* ==========================================================
   MODULE 56 — GLOBAL ANTI-COPY PROTECTION ENGINE

   - Disable right-click context menu
   - Disable unauthorized text copying
   - Disable text cutting
   - Disable image dragging
   - Restrict common copy shortcuts
   - Windows and macOS compatibility
   - Mobile browser compatibility
   - Preserve all contact form inputs
   - Preserve website interactions
   ========================================================== */


(() => {

  'use strict';


  /* ========================================================
     56.01 — SAFE INITIALIZATION
     ======================================================== */

  const initializeContentProtection = () => {

    const root = document.documentElement;


    if (root.dataset.contentProtection === 'true') {

      return;

    }


    root.dataset.contentProtection = 'true';


    /* ======================================================
       56.02 — EDITABLE ELEMENT EXCEPTION

       Allow normal editing inside Contact form fields.
       ====================================================== */

    const isEditable = element => {

      if (!(element instanceof Element)) {

        return false;

      }


      return Boolean(

        element.closest(

          'input, textarea, select, ' +

          '[contenteditable="true"], ' +

          '[contenteditable="plaintext-only"]'

        ) ||

        element.isContentEditable

      );

    };


    /* ======================================================
       56.03 — DISABLE RIGHT-CLICK CONTEXT MENU
       ====================================================== */

    document.addEventListener(

      'contextmenu',

      event => {

        if (isEditable(event.target)) return;


        event.preventDefault();

      },

      true

    );


    /* ======================================================
       56.04 — DISABLE TEXT COPYING
       ====================================================== */

    document.addEventListener(

      'copy',

      event => {

        if (isEditable(event.target)) return;


        event.preventDefault();

      },

      true

    );


    /* ======================================================
       56.05 — DISABLE TEXT CUTTING
       ====================================================== */

    document.addEventListener(

      'cut',

      event => {

        if (isEditable(event.target)) return;


        event.preventDefault();

      },

      true

    );


    /* ======================================================
       56.06 — DISABLE TEXT SELECTION
       ====================================================== */

    document.addEventListener(

      'selectstart',

      event => {

        if (isEditable(event.target)) return;


        event.preventDefault();

      },

      true

    );


    /* ======================================================
       56.07 — DISABLE IMAGE AND CONTENT DRAGGING
       ====================================================== */

    document.addEventListener(

      'dragstart',

      event => {

        if (isEditable(event.target)) return;


        event.preventDefault();

      },

      true

    );


    /* ======================================================
       56.08 — KEYBOARD SHORTCUT PROTECTION

       Windows:
       Ctrl + C
       Ctrl + X
       Ctrl + A
       Ctrl + S
       Ctrl + U

       macOS:
       Command + C
       Command + X
       Command + A
       Command + S
       Command + Option + U
       ====================================================== */

    document.addEventListener(

      'keydown',

      event => {

        const key = event.key.toLowerCase();

        const modifier =

          event.ctrlKey || event.metaKey;


        const editable = isEditable(event.target);


        if (!modifier) return;


        /* BLOCK SAVE PAGE AND VIEW SOURCE SHORTCUTS */

        if (key === 's' || key === 'u') {

          event.preventDefault();

          return;

        }


        /* ALLOW NORMAL EDITING INSIDE FORM INPUTS */

        if (editable) return;


        /* BLOCK COPY, CUT, AND SELECT ALL */

        if (

          key === 'c' ||

          key === 'x' ||

          key === 'a'

        ) {

          event.preventDefault();

        }

      },

      true

    );


    /* ======================================================
       56.09 — PROTECT ALL EXISTING IMAGES
       ====================================================== */

    const protectImages = () => {

      document.querySelectorAll(

        'img, svg, canvas, video'

      ).forEach(element => {

        if (element.getAttribute('draggable') !== 'false') {

          element.setAttribute(

            'draggable',

            'false'

          );

        }

      });

    };


    protectImages();


    /* ======================================================
       56.10 — PROTECT DYNAMICALLY GENERATED CONTENT

       Includes:
       - Project documentation
       - Certificate galleries
       - Skills & Tools logos
       - Contact social media logos
       - Image viewers
       ====================================================== */

    if ('MutationObserver' in window) {

      const observer = new MutationObserver(

        mutations => {

          mutations.forEach(mutation => {

            mutation.addedNodes.forEach(node => {

              if (!(node instanceof Element)) return;


              if (node.matches('img, svg, canvas, video')) {

                node.setAttribute(

                  'draggable',

                  'false'

                );

              }


              node.querySelectorAll(

                'img, svg, canvas, video'

              ).forEach(element => {

                element.setAttribute(

                  'draggable',

                  'false'

                );

              });

            });

          });

        }

      );


      observer.observe(document.body, {

        childList: true,

        subtree: true

      });

    }

  };


  /* ========================================================
     56.11 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeContentProtection,

      { once: true }

    );

  }

  else {

    initializeContentProtection();

  }


})();


/* ==========================================================
   END OF MODULE 56 — GLOBAL ANTI-COPY PROTECTION ENGINE
   ========================================================== */

   /* ==========================================================
   MODULE 57 — CV SYNCHRONIZED EDUCATION & EXPERIENCE

   - Exact Education content from CV
   - Exact Work Experience content from CV
   - Exact Leadership Experience content from CV
   - Preserve original font size
   - Preserve original typography
   - Preserve logos and skill tags
   - Preserve timeline and scroll animations
   - Compatible with CSS Module 143 and 144
   ========================================================== */

(() => {

  'use strict';


  /* ========================================================
     57.01 — EDUCATION DATA
     ======================================================== */

  const education = {

    gpa: '3.57/4.00',

    coursework:

      'Throughout my academic journey, I developed a strong foundation in telecommunications, computer networking, wireless and mobile communications, programming and automation, digital signal processing, data security, and embedded systems & IoT.'

  };


  /* ========================================================
     57.02 — EXPERIENCE DATA
     ======================================================== */

  const experiences = [


    /* ======================================================
       EXPERIENCE 01
       DIGITAL SIGNAL PROCESSING LABORATORY ASSISTANT
       ====================================================== */

    {

      title:
        'Digital Signal Processing Laboratory Assistant',

      descriptions: [

        'Conducted 16 laboratory teaching sessions totaling 40 hours for the Digital Signal Processing practicum.',

        'Taught and guided students in applying key DSP concepts, including ADC/DAC, discrete-time systems, Z-transform, Fourier transform, and FIR/IIR digital filters through practical laboratory exercises.',

        'Taught students to implement and analyze digital signal processing concepts using MATLAB.'

      ]

    },


    /* ======================================================
       EXPERIENCE 02
       VESSEL TRAFFIC SERVICES INTERNSHIP
       ====================================================== */

    {

      title:
        'Vessel Traffic Services (VTS) Intern',

      descriptions: [

        'Conducted real-time vessel traffic monitoring using AIS and VHF Marine Radio, including vessel data analysis, vessel-to-port communication, and daily traffic reporting.',

        'Performed routine inspections and maintenance of VTS communication equipment, including AIS, VHF Marine Radio, and supporting systems.',

        'Completed approximately 240 hours of hands-on operational experience in maritime traffic monitoring, emergency communication procedures, and VTS operations.'

      ]

    },


    /* ======================================================
       EXPERIENCE 03
       HUMAN RESOURCES DIVISION MEMBER
       ====================================================== */

    {

      title:
        'Human Resources Division Member',

      descriptions: [

        'Prepared MoUs and partnership documents with laboratories, student associations, and other organizations.',

        'Managed DSP Laboratory’s social media, publishing activity updates and announcements, and responding to inquiries.',

        'Led the recruitment and onboarding of new DSP Laboratory Assistants as the Organizing Committee Chair.'

      ]

    }

  ];


  /* ========================================================
     57.03 — NORMALIZE TEXT
     ======================================================== */

  const normalize = value => {

    return String(value)

      .replace(/\s+/g, ' ')

      .trim()

      .toLowerCase();

  };


  /* ========================================================
     57.04 — CREATE BULLET POINT
     ======================================================== */

  const createBullet = content => {

    const bullet = document.createElement('span');

    bullet.className = 'cv143-bullet';

    bullet.setAttribute('role', 'listitem');

    if (content instanceof Node) {

      bullet.appendChild(content);

    }

    else {

      bullet.textContent = content;

    }

    return bullet;

  };


  /* ========================================================
     57.05 — UPDATE EDUCATION DESCRIPTION
     ======================================================== */

  const updateEducation = section => {

    const educationPanel = section.querySelector(

      '.journey-panel-education'

    );

    if (!educationPanel) return;


    const description = educationPanel.querySelector(

      '.journey-description'

    );

    if (!description) return;


    if (description.dataset.cv143Ready === 'true') {

      return;

    }


    /* PRESERVE ORIGINAL DESCRIPTION TYPOGRAPHY */

    description.classList.remove(

      'cv143-education-description'

    );

    description.classList.add(

      'cv143-description'

    );

    description.setAttribute(

      'role',

      'list'

    );


    /* CUMULATIVE GPA */

    const gpaContent = document.createDocumentFragment();

    const gpaValue = document.createElement('strong');

    gpaValue.textContent = education.gpa;

    gpaContent.append(

      document.createTextNode('Cumulative GPA: '),

      gpaValue

    );


    const gpaBullet = createBullet(

      gpaContent

    );


    /* COMPLETE COURSEWORK FROM CV */

    const courseworkBullet = createBullet(

      education.coursework

    );


    /* UPDATE EDUCATION CONTENT */

    description.replaceChildren(

      gpaBullet,

      courseworkBullet

    );


    description.dataset.cv143Ready = 'true';

  };


  /* ========================================================
     57.06 — UPDATE EXPERIENCE DESCRIPTION
     ======================================================== */

  const updateExperiences = section => {

    const items = section.querySelectorAll(

      '.journey-item'

    );


    items.forEach(item => {

      const title = item.querySelector(

        '.journey-item-title'

      );


      const description = item.querySelector(

        '.journey-description'

      );


      if (!title || !description) return;


      if (description.dataset.cv143Ready === 'true') {

        return;

      }


      /* MATCH EXPERIENCE BY TITLE */

      const currentTitle = normalize(

        title.textContent

      );


      const experience = experiences.find(entry =>

        currentTitle === normalize(entry.title)

      );


      if (!experience) return;


      /* CREATE DESCRIPTION BULLETS */

      const fragment = document.createDocumentFragment();


      experience.descriptions.forEach(content => {

        fragment.appendChild(

          createBullet(content)

        );

      });


      /* PRESERVE ORIGINAL DESCRIPTION ELEMENT */

      description.classList.add(

        'cv143-description'

      );


      description.setAttribute(

        'role',

        'list'

      );


      description.replaceChildren(fragment);


      description.dataset.cv143Ready = 'true';

    });

  };


  /* ========================================================
     57.07 — INITIALIZE CV CONTENT
     ======================================================== */

  const initializeCVDetails = () => {

    const section = document.getElementById(

      'experience'

    );


    if (!section) return;


    updateEducation(section);

    updateExperiences(section);

    /* 57.07A — Grouped text lift (same as About Me).
       Stable hover areas; no additional pointer listeners or animation loop. */
    const wrapJourneyCopy = block => {
      if (!block || block.classList.contains('journey-copy-lift')) return;
      const inner = document.createElement('i');
      inner.className = 'journey-copy-lift-inner';
      while (block.firstChild) inner.append(block.firstChild);
      block.append(inner);
      block.classList.add('journey-copy-lift');
    };
    section.querySelectorAll(
      '.journey-period, .journey-organization-with-logo > span, ' +
      '.journey-description .cv143-bullet, .journey-highlight-label'
    ).forEach(wrapJourneyCopy);
    section.querySelectorAll('.journey-description:not(.cv143-description)').forEach(wrapJourneyCopy);
    section.querySelectorAll('.journey-item-title').forEach(title => {
      // Keep the existing degree subtitle separate, including its typography.
      if (title.dataset.journeyLiftReady) return;
      title.dataset.journeyLiftReady = 'true';
      const textNodes = Array.from(title.childNodes).filter(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
      if (textNodes.length) {
        const hit = document.createElement('i');
        hit.className = 'journey-copy-title-hit';
        title.insertBefore(hit, textNodes[0]);
        textNodes.forEach(n => hit.append(n));
        wrapJourneyCopy(hit);
      }
      title.querySelectorAll(':scope > span').forEach(wrapJourneyCopy);
    });

  };


  /* ========================================================
     57.08 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeCVDetails,

      { once: true }

    );

  }

  else {

    initializeCVDetails();

  }


  /* ========================================================
     57.09 — FINAL CONTENT SYNCHRONIZATION
     ======================================================== */

  if (document.readyState !== 'complete') {

    window.addEventListener(

      'load',

      initializeCVDetails,

      { once: true }

    );

  }


})();


/* ==========================================================
   END OF MODULE 57 — CV SYNCHRONIZED EDUCATION & EXPERIENCE
   ========================================================== */

   /* ==========================================================
   MODULE 58 — COMPACT PROFESSIONAL ABOUT ME

   - Concise professional summary
   - CV-aligned information
   - Preserve original typography
   - Preserve layout and animations
   ========================================================== */

(() => {

  'use strict';


  /* ========================================================
     58.01 — ABOUT ME CONTENT
     ======================================================== */

  const aboutParagraphs = [

    'I am a Telecommunication Engineering graduate from Telkom University with a GPA of 3.57/4.00 and a strong interest in networking, telecommunications, and intelligent systems.',

    'My practical experience includes working as a Digital Signal Processing Laboratory Assistant and completing an internship in Vessel Traffic Services (VTS).',

    'I also led a Capstone Design project on adaptive traffic signal control using computer vision and deep learning, strengthening my technical, problem-solving, and leadership skills.'

  ];


  /* ========================================================
     58.02 — UPDATE ABOUT ME CONTENT
     ======================================================== */

  const initializeAboutContent = () => {

    const container = document.getElementById(

      'aboutParagraphs'

    );

    if (!container) return;


    const paragraphs = container.querySelectorAll('p');


    aboutParagraphs.forEach((content, index) => {

      if (paragraphs[index]) {

        paragraphs[index].textContent = content;

      }

    });

  };


  /* ========================================================
     58.03 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializeAboutContent,

      { once: true }

    );

  } else {

    initializeAboutContent();

  }


})();


/* ==========================================================
   END OF MODULE 58 — COMPACT PROFESSIONAL ABOUT ME
   ========================================================== */

   /* ==========================================================
   MODULE 59 — PROFILE LOCATION CORRECTION

   - Update location to Jakarta, Indonesia
   - Preserve original typography
   - Preserve layout and animations
   ========================================================== */

(() => {

  'use strict';

  const updateProfileLocation = () => {

    document.querySelectorAll(
      '.about-location'
    ).forEach(element => {

      element.textContent = 'Based in Jakarta, Indonesia';

    });

  };


  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      updateProfileLocation,

      { once: true }

    );

  } else {

    updateProfileLocation();

  }

})();


/* ==========================================================
   END OF MODULE 59 — PROFILE LOCATION CORRECTION
   ========================================================== */

   /* ==========================================================
   MODULE 60 — INTERACTIVE 3D PORTRAIT FLIP CARD

   - Replace cursor spotlight with click-to-flip
   - Front portrait: about1.png
   - Back portrait: about2.png
   - Smooth 180 degree card rotation
   - Mobile tap support
   - Keyboard accessibility
   - Prevent overlapping images
   - Preserve existing section animations
   ========================================================== */

(() => {

  'use strict';


  /* ========================================================
     60.01 — INITIALIZATION
     ======================================================== */

  const initializePortraitFlip = () => {

    const section =

      document.getElementById('about');


    if (!section) return;


    const shell =

      section.querySelector('.about-photo-shell');


    if (

      !shell ||

      shell.dataset.gc151Ready === 'true'

    ) return;


    const mainPhoto =

      shell.querySelector('.about-main-photo');


    if (!mainPhoto) return;


    /* ======================================================
       60.02 — ORIGINAL ALTERNATE PORTRAIT
       ====================================================== */

    let alternatePhoto =

      shell.querySelector('.about-hover-photo');


    if (!alternatePhoto) {

      alternatePhoto =

        document.createElement('img');


      alternatePhoto.className =

        'about-hover-photo';


      alternatePhoto.src =

        'assets/photos/about2.png';


      alternatePhoto.alt =

        mainPhoto.alt || 'Alternate portrait';


      alternatePhoto.draggable = false;

    }


    alternatePhoto.alt =

      mainPhoto.alt || 'Alternate portrait';


    alternatePhoto.removeAttribute('aria-hidden');
    alternatePhoto.loading = 'eager';
    alternatePhoto.decoding = 'async';


    /* ======================================================
       60.03 — ORIGINAL PHOTO FALLBACK
       ====================================================== */

    const fallback =

      shell.querySelector('.about-photo-fallback');


    /* ======================================================
       60.04 — CREATE 3D CARD ROTOR
       ====================================================== */

    const rotor =

      document.createElement('div');


    rotor.className = 'gc151-rotor';


    /* ======================================================
       60.05 — CREATE FRONT CARD FACE
       ====================================================== */

    const frontFace =

      document.createElement('div');


    frontFace.className =

      'gc151-face gc151-front';


    frontFace.setAttribute(

      'aria-hidden',

      'false'

    );


    // Keep the responsive image source attached when building the flip card.
    frontFace.appendChild(mainPhoto.closest('picture') || mainPhoto);


    if (fallback) {

      frontFace.appendChild(fallback);

    }


    /* ======================================================
       60.06 — CREATE BACK CARD FACE
       ====================================================== */

    const backFace =

      document.createElement('div');


    backFace.className =

      'gc151-face gc151-back';


    backFace.setAttribute(

      'aria-hidden',

      'true'

    );


    backFace.appendChild(alternatePhoto);


    /* ======================================================
       60.07 — BUILD COMPLETE FLIP CARD
       ====================================================== */

    rotor.append(

      frontFace,

      backFace

    );


    shell.replaceChildren(rotor);


    shell.classList.remove(

      'photo-interacting'

    );


    shell.classList.add(

      'gc151-ready'

    );


    shell.dataset.gc151Ready = 'true';

    // Phone only: if the optimized front portrait is missing or cannot decode,
    // retry the original PNG instead of leaving the flip card empty.
    const mobileFrontSource = mainPhoto.closest('picture')?.querySelector('source[srcset="assets/photos/about1-mobile.webp"]');
    const retryMobileFrontPhoto = () => {
      if (!mobileFrontSource?.isConnected ||
          !window.matchMedia('(max-width: 600px) and (orientation: portrait)').matches) return;
      if (mainPhoto.currentSrc &&
          !mainPhoto.currentSrc.endsWith('/assets/photos/about1-mobile.webp')) return;
      mainPhoto.addEventListener('load', () => {
        if (fallback) fallback.hidden = true;
      }, { once: true });
      // Removing the failed picture source lets the browser use the existing img src.
      mobileFrontSource.remove();
    };
    mainPhoto.addEventListener('error', retryMobileFrontPhoto);
    if (mainPhoto.complete && mainPhoto.naturalWidth === 0) retryMobileFrontPhoto();

    // Match the card to the front photo's real aspect ratio, not the viewport.
    // Keep that ratio on both sides so the existing 3D flip never changes size.
    const syncPortraitRatio = () => {
      if (mainPhoto.naturalWidth > 0 && mainPhoto.naturalHeight > 0) {
        shell.style.setProperty(
          '--gc151-photo-ratio',
          String(mainPhoto.naturalWidth / mainPhoto.naturalHeight)
        );
      }
    };
    mainPhoto.addEventListener('load', syncPortraitRatio);
    syncPortraitRatio();


    /* ======================================================
       60.08 — DISABLE OLD SPOTLIGHT APPEARANCE
       ====================================================== */

    shell.style.removeProperty('--spot-x');

    shell.style.removeProperty('--spot-y');


    section.classList.remove(

      'is-photo-interactive'

    );


    section.style.setProperty(

      '--about-photo-pointer-x',

      '0px'

    );


    section.style.setProperty(

      '--about-photo-pointer-y',

      '0px'

    );


    section.style.setProperty(

      '--about-photo-rotate-y',

      '0deg'

    );


    /* ======================================================
       60.09 — ACCESSIBILITY CONFIGURATION
       ====================================================== */

    shell.setAttribute(

      'role',

      'button'

    );


    shell.setAttribute(

      'tabindex',

      '0'

    );


    shell.setAttribute(

      'aria-label',

      'Flip portrait card'

    );


    shell.setAttribute(

      'aria-pressed',

      'false'

    );


    shell.setAttribute(

      'title',

      'Click to flip portrait'

    );


    /* ======================================================
       60.10 — ALTERNATE IMAGE READINESS
       ====================================================== */

    let alternateReady =

      alternatePhoto.complete &&

      alternatePhoto.naturalWidth > 0;


    const updateAvailability = () => {

      shell.setAttribute(

        'aria-disabled',

        String(!alternateReady)

      );

    };


    alternatePhoto.addEventListener(

      'load',

      () => {

        alternateReady = true;

        updateAvailability();

      }

    );


    alternatePhoto.addEventListener(

      'error',

      () => {

        alternateReady = false;

        setFlipped(false);

        updateAvailability();

      }

    );


    /* ======================================================
       60.11 — FLIP CARD STATE
       ====================================================== */

    let isFlipped = false;


    const setFlipped = (nextState) => {

      isFlipped = nextState;


      shell.classList.toggle(

        'gc151-flipped',

        isFlipped

      );


      shell.setAttribute(

        'aria-pressed',

        String(isFlipped)

      );


      frontFace.setAttribute(

        'aria-hidden',

        String(isFlipped)

      );


      backFace.setAttribute(

        'aria-hidden',

        String(!isFlipped)

      );

    };


    /* ======================================================
       60.12 — TOGGLE PORTRAIT
       ====================================================== */

    let turnTimer = 0;
    const finishTurn = () => {
      clearTimeout(turnTimer);
      shell.classList.remove('gc151-turning');
      shell.dispatchEvent(new Event('gc151-turn-finished'));
    };
    rotor.addEventListener('transitionend', event => {
      if (event.target === rotor && event.propertyName === 'transform') finishTurn();
    });
    const togglePortrait = () => {
      alternateReady = alternatePhoto.complete && alternatePhoto.naturalWidth > 0;
      updateAvailability();
      if (!alternateReady || shell.classList.contains('gc151-turning')) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setFlipped(!isFlipped); return; }
      shell.classList.add('gc151-turning');
      // Decode both portrait textures before the first turn when available.
      setFlipped(!isFlipped);
      turnTimer = setTimeout(finishTurn, 1100);
    };
    shell.addEventListener('gc151-swipe', togglePortrait);
    [mainPhoto, alternatePhoto].forEach(img => { if (img.decode) img.decode().catch(()=>{}); });


    /* ======================================================
       60.13 — CLICK AND MOBILE TAP INTERACTION
       ====================================================== */

    // Touch swipe: either horizontal direction flips once; vertical scrolling stays native.
    let touchSwipe = null;
    let suppressTouchClick = false;
    let suppressTouchClickTimer = 0;
    const clearTouchSwipe = () => { touchSwipe = null; };
    shell.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      clearTimeout(suppressTouchClickTimer);
      suppressTouchClick = false;
      touchSwipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
      try { shell.setPointerCapture(event.pointerId); } catch (_) {}
    }, { passive: true });
    shell.addEventListener('pointerup', event => {
      if (!touchSwipe || touchSwipe.id !== event.pointerId) return;
      const dx = event.clientX - touchSwipe.x;
      const dy = event.clientY - touchSwipe.y;
      clearTouchSwipe();
      if (Math.abs(dx) < 35 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
      suppressTouchClick = true;
      suppressTouchClickTimer = setTimeout(() => { suppressTouchClick = false; }, 500);
      shell.dispatchEvent(new Event('gc151-swipe'));
    }, { passive: true });
    shell.addEventListener('pointercancel', clearTouchSwipe, { passive: true });
    shell.addEventListener('lostpointercapture', clearTouchSwipe, { passive: true });
    shell.addEventListener('click', event => {
      if (suppressTouchClick) {
        event.preventDefault();
        event.stopImmediatePropagation();
        suppressTouchClick = false;
        clearTimeout(suppressTouchClickTimer);
        return;
      }
      togglePortrait();
    });


    /* ======================================================
       60.14 — KEYBOARD INTERACTION
       ====================================================== */

    shell.addEventListener(

      'keydown',

      event => {

        if (

          event.key === 'Enter' ||

          event.key === ' '

        ) {

          event.preventDefault();


          if (!event.repeat) {

            togglePortrait();

          }

        }

      }

    );


    /* ======================================================
       60.15 — SET DEFAULT FRONT PORTRAIT
       ====================================================== */

    setFlipped(false);

    updateAvailability();

  };


  /* ========================================================
     60.16 — SAFE DOM INITIALIZATION
     ======================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initializePortraitFlip,

      { once: true }

    );

  }

  else {

    initializePortraitFlip();

  }


  if (document.readyState !== 'complete') {

    window.addEventListener(

      'load',

      initializePortraitFlip,

      { once: true }

    );

  }


})();


/* ==========================================================
   END OF MODULE 60 — INTERACTIVE 3D PORTRAIT FLIP CARD
   ========================================================== */

   /* ==========================================================
   MODULE 61 — PORTRAIT CURSOR INTERACTION

   - Shared water optics handled by Module 62
   - Smooth 3D cursor tilt
   - Dynamic light reflection
   - Magnetic card movement
   - Smooth return to neutral position
   - Preserve existing portrait flip
   - Responsive performance optimization
   ========================================================== */

(() => {

  'use strict';


  /* ========================================================
     61.01 — GLOBAL CONFIGURATION
     ======================================================== */

  const config = {

    tiltX: 18,

    tiltY: 24,

    movement: 10,

    hoverScale: 1.025,

    smoothing: .20,

    reflection: 0

  };


  const clamp = (value, min, max) =>

    Math.min(max, Math.max(min, value));


  const lerp = (start, end, amount) =>

    start + (end - start) * amount;


  /* ========================================================
     61.06 — INITIALIZE INTERACTIVE GLASS CARD
     ======================================================== */

  const initializeGlassCard = () => {

    const section = document.getElementById('about');


    if (!section) return;


    const shell = section.querySelector(

      '.about-photo-shell.gc151-ready'

    );


    if (

      !shell ||

      shell.dataset.gc153Ready === 'true'

    ) return;


    const center = section.querySelector(

      '.about-center'

    ) || shell;


    const root = document.documentElement;


    const reducedMotion = window.matchMedia(

      '(prefers-reduced-motion: reduce)'

    );


    const precisePointer = window.matchMedia(

      '(hover: hover) and (pointer: fine)'

    );


    shell.dataset.gc153Ready = 'true';


    shell.classList.add('gc153-interactive');


    /* ======================================================
       61.08 — INTERACTION STATE
       ====================================================== */

    const neutral = {

      x: 50,

      y: 50,

      rotateX: 0,

      rotateY: 0,

      moveX: 0,

      moveY: 0,

      scale: 1,

      reflection: 0

    };


    const current = { ...neutral };

    const target = { ...neutral };


    let frame = 0;

    let lastTime = 0;

    let active = false;
    let swipeSamples = [];
    let lastSwipe = -Infinity;
    const clearSwipe = () => { swipeSamples = []; };
    const detectSwipe = event => {
      const now = performance.now();
      const sample = { x: event.clientX, y: event.clientY, t: now };
      swipeSamples = swipeSamples.filter(p => now - p.t <= 120);
      const start = swipeSamples[0];
      swipeSamples.push(sample);
      if (!start || now - lastSwipe < 1100 || shell.getAttribute('aria-disabled') === 'true') return false;
      const dx = sample.x-start.x, dy = sample.y-start.y;
      const dt = now-start.t;
      if (dt < 8 || Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy)*1.25 || Math.abs(dx)/dt < 1.25) return false;
      lastSwipe = now;
      clearSwipe();
      shell.dispatchEvent(new Event('gc151-swipe'));
      return shell.classList.contains('gc151-turning');
    };


    /* ======================================================
       61.09 — APPLY CURRENT GLASS TRANSFORMATION
       ====================================================== */

    const applyState = () => {

      shell.style.setProperty(

        '--gc153-x',

        `${current.x.toFixed(2)}%`

      );


      shell.style.setProperty(

        '--gc153-y',

        `${current.y.toFixed(2)}%`

      );


      shell.style.setProperty(

        '--gc153-rotate-x',

        `${current.rotateX.toFixed(3)}deg`

      );


      shell.style.setProperty(

        '--gc153-rotate-y',

        `${current.rotateY.toFixed(3)}deg`

      );


      shell.style.setProperty(

        '--gc153-move-x',

        `${current.moveX.toFixed(3)}px`

      );


      shell.style.setProperty(

        '--gc153-move-y',

        `${current.moveY.toFixed(3)}px`

      );


      shell.style.setProperty(

        '--gc153-scale',

        current.scale.toFixed(4)

      );


      shell.style.setProperty(

        '--gc153-reflection',

        current.reflection.toFixed(4)

      );

    };


    /* ======================================================
       61.10 — SMOOTH PHYSICS ANIMATION
       ====================================================== */

    const animate = now => {

      frame = 0;


      if (document.hidden) {

        lastTime = 0;

        return;

      }


      const dt = lastTime

        ? Math.min((now - lastTime) / 16.667, 3)

        : 1;


      lastTime = now;


      const smoothing =

        1 - Math.pow(

          1 - config.smoothing,

          dt

        );


      let settled = true;


      Object.keys(current).forEach(key => {

        const difference = Math.abs(

          target[key] - current[key]

        );


        const threshold =

          key === 'scale' ||

          key === 'reflection'

            ? .0005

            : .02;


        if (difference <= threshold) {

          current[key] = target[key];

        }

        else {

          settled = false;


          current[key] = lerp(

            current[key],

            target[key],

            smoothing

          );

        }

      });


      applyState();


      if (!settled) {

        frame = requestAnimationFrame(animate);

      }

      else {

        lastTime = 0;


        if (!active) {

          shell.classList.remove(

            'gc153-active'

          );

        }

      }

    };


    const scheduleAnimation = () => {

      if (!frame && !document.hidden) {

        frame = requestAnimationFrame(animate);

      }

    };


    /* ======================================================
       61.11 — RESPONSIVE CURSOR INTERACTION
       ====================================================== */

    const handlePointerMove = event => {

      if (

        reducedMotion.matches ||

        !precisePointer.matches ||

        event.pointerType === 'touch' || shell.classList.contains('gc151-turning')

      ) return;


      if (detectSwipe(event)) return;

      const rect = center.getBoundingClientRect();


      if (!rect.width || !rect.height) return;


      const x = clamp(

        (event.clientX - rect.left) / rect.width,

        0,

        1

      );


      const y = clamp(

        (event.clientY - rect.top) / rect.height,

        0,

        1

      );


      const nx = (x - .5) * 2;

      const ny = (y - .5) * 2;


      active = true;


      shell.classList.add('gc153-active');


      /* LIGHT POSITION */

      target.x = x * 100;

      target.y = y * 100;


      /* 3D CARD ROTATION */

      target.rotateX = -ny * config.tiltX;

      target.rotateY = nx * config.tiltY;


      /* SUBTLE MAGNETIC MOVEMENT */

      target.moveX = nx * config.movement;

      target.moveY = ny * config.movement;


      /* GLASS LIFT */

      target.scale = config.hoverScale;


      /* SPECULAR REFLECTION */

      target.reflection = config.reflection;


      scheduleAnimation();

    };


    /* ======================================================
       61.12 — SMOOTH RETURN TO ORIGINAL POSITION
       ====================================================== */

    const resetInteraction = () => {
      clearSwipe();
      if (shell.classList.contains('gc151-turning')) return;
      active = false;


      Object.assign(target, neutral);


      if (reducedMotion.matches) {

        if (frame) {

          cancelAnimationFrame(frame);

          frame = 0;

        }


        Object.assign(current, neutral);

        applyState();

        shell.classList.remove('gc153-active');

        return;

      }


      scheduleAnimation();

    };


    /* ======================================================
       61.13 — INTERACTION EVENT LISTENERS
       ====================================================== */

    shell.addEventListener(

      'pointermove',

      handlePointerMove,

      { passive: true }

    );


    shell.addEventListener(

      'pointerleave',

      resetInteraction

    );


    shell.addEventListener(

      'pointercancel',

      resetInteraction

    );


    shell.addEventListener(

      'blur',

      resetInteraction

    );


    window.addEventListener(

      'blur',

      resetInteraction

    );


    /* ======================================================
       61.14 — PRESERVE ORIGINAL CLICK FLIP

       The original Module 60 remains responsible
       for switching between portrait images.
       ====================================================== */

    const freezeDuringTurn = () => {
      clearSwipe();
      if (!shell.classList.contains('gc151-turning')) { resetInteraction(); return; }
      if (frame) cancelAnimationFrame(frame);
      frame=0; lastTime=0; Object.assign(target,current);
    };
    shell.addEventListener('click', freezeDuringTurn);
    shell.addEventListener('gc151-swipe', freezeDuringTurn);
    shell.addEventListener('gc151-turn-finished', resetInteraction);
    shell.addEventListener('pointerenter', clearSwipe, {passive:true});

    /* ======================================================
       61.16 — DAY AND NIGHT MODE SYNCHRONIZATION
       ====================================================== */

    let previousTheme =

      root.classList.contains('theme-day');


    const themeObserver = new MutationObserver(() => {

      const currentTheme =

        root.classList.contains('theme-day');


      if (previousTheme === currentTheme) return;


      previousTheme = currentTheme;


      resetInteraction();

    });


    themeObserver.observe(root, {

      attributes: true,

      attributeFilter: ['class']

    });


    /* ======================================================
       61.17 — PERFORMANCE & ACCESSIBILITY
       ====================================================== */

    document.addEventListener(

      'visibilitychange',

      () => {

        if (document.hidden) {

          if (frame) {

            cancelAnimationFrame(frame);

            frame = 0;

          }


          active = false;

          lastTime = 0;

          Object.assign(current, neutral);

          Object.assign(target, neutral);

          applyState();


          shell.classList.remove('gc153-active');

        }

        

      }

    );


    if (reducedMotion.addEventListener) {

      reducedMotion.addEventListener(

        'change',

        resetInteraction

      );

    }


    if (precisePointer.addEventListener) {

      precisePointer.addEventListener(

        'change',

        resetInteraction

      );

    }


    /* ======================================================
       61.18 — START OPTICAL GLASS ENGINE
       ====================================================== */

    applyState();



  };


  /* ========================================================
     61.19 — SAFE INITIALIZATION AFTER FLIP CARD
     ======================================================== */

  const initialize = () => {

    if (

      document.querySelector(

        '#about .gc151-ready'

      )

    ) {

      initializeGlassCard();

      return;

    }


    const section = document.getElementById('about');


    if (!section) return;


    const observer = new MutationObserver(() => {

      if (

        section.querySelector('.gc151-ready')

      ) {

        observer.disconnect();

        initializeGlassCard();

      }

    });


    observer.observe(section, {

      childList: true,

      subtree: true,

      attributes: true,

      attributeFilter: ['class']

    });

  };


  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initialize,

      { once: true }

    );

  }

  else {

    initialize();

  }


})();


/* ==========================================================
   END OF MODULE 61 — PORTRAIT CURSOR INTERACTION
   ========================================================== */

/* ==========================================================
   MODULE 62 — ABOUT TITLE PROXIMITY & GROUPED TEXT LIFT
   Title glyphs move without changing color. Supporting copy
   lifts as a whole using CSS, not per-letter JavaScript.
   ========================================================== */
(() => {
  'use strict';
  function boot() {
    const section = document.getElementById('about');
    if (!section || section.dataset.proximityReady) return;
    section.dataset.proximityReady = 'true';
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const portrait = section.querySelector('.about-photo-shell');
    if (portrait && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        for (const e of entries) e.target.classList.toggle(e.target===section?'about-gloss-visible':'wg-portrait-visible', e.isIntersecting);
      });
      observer.observe(portrait);
      observer.observe(section);
    } else { if (portrait) portrait.classList.add('wg-portrait-visible'); section.classList.add('about-gloss-visible'); }
    const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, {granularity:'grapheme'}) : null;
    const groups = [];
    const active = new Set();
    let point = null, frame = 0, dirty = true;
    const config = { titleRadius: 135, titleLift: 15, titleSpread: 5, titleScale: .10 };
    const glyphs = text => segmenter ? Array.from(segmenter.segment(text), p => p.segment) : Array.from(text);
    function wrapTitle(block) {
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {acceptNode(node) {
        return node.data.trim() && !node.parentElement.closest('.about-glossy-dot,.about-name > span,svg,.eyebrow-line,.signature-line') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }});
      const nodes = []; let node;
      while ((node = walker.nextNode())) nodes.push(node);
      const letters = [];
      for (const n of nodes) {
        const fragment = document.createDocumentFragment();
        for (const part of n.data.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { fragment.append(document.createTextNode(part)); continue; }
          const word = document.createElement('i'); word.className = 'about-prox-word';
          for (const char of glyphs(part)) {
            const letter = document.createElement('i'); letter.className = 'about-prox-letter';
            letter.textContent = char; word.append(letter); letters.push(letter);
          }
          fragment.append(word);
        }
        n.replaceWith(fragment);
      }
      {
        block.classList.add('about-prox-title');
        letters.forEach((el,i) => el.style.setProperty('--ap-gloss-delay', `${-800+i*72}ms`));
        const dot = block.querySelector('.about-glossy-dot, :scope > span');
        if (dot) { dot.classList.add('about-prox-dot'); letters.push(dot); }
      }
      if (letters.length) groups.push({block, letters, rect: null, boxes: []});
    }
    section.querySelectorAll('.about-name,.about-right-title').forEach(wrapTitle);
    // Keep the hit area stationary, and move the entire inner text together.
    section.querySelectorAll('.about-eyebrow,.about-role,.about-location,.about-copy p,.about-signature').forEach(block => {
      const inner = document.createElement('span');
      inner.className = 'about-copy-lift-inner';
      if (getComputedStyle(block).display === 'flex') inner.classList.add('about-copy-lift-flex');
      while (block.firstChild) inner.append(block.firstChild);
      block.append(inner);
      block.classList.add('about-copy-lift');
    });
    // Portfolio: reuse grouped copy motion, leaving the title and gallery engines intact.
    const portfolio = document.getElementById('portfolio');
    if (portfolio) {
      const selectors = [
        '.portfolio-project-subtitle', '.portfolio-project-description',
        '.portfolio-index', '.portfolio-project-type', '.pf118-academic',
        '.pf118-section-label', '.pf118-detail-title', '.portfolio-project-tags > span',
        '.pg116-label', '.tr110-provider', '.tr110-period', '.tr110-title',
        '.tr110-certificate-count > span', '.ts126-title'
      ].join(',');
      function wrapPortfolioCopy() {
        portfolio.querySelectorAll(selectors).forEach(block => {
          if (block.classList.contains('portfolio-copy-lift') || !block.textContent.trim()) return;
          // Project tags already style every descendant span as a pill.
          // Use an inline text wrapper that does not inherit a second pill.
          const inner = document.createElement(block.matches('.portfolio-project-tags > span') ? 'i' : 'span');
          inner.className = 'portfolio-copy-lift-inner';
          while (block.firstChild) inner.append(block.firstChild);
          block.append(inner);
          block.classList.add('portfolio-copy-lift');
        });
      }
      wrapPortfolioCopy();
      if (document.readyState !== 'complete') window.addEventListener('load',wrapPortfolioCopy,{once:true});
    }
    function clearLetter(el) {
      el.classList.remove('about-prox-near');
      for (const key of ['--ap-x','--ap-y','--ap-scale']) el.style.removeProperty(key);
    }
    function reset() {
      if(frame) cancelAnimationFrame(frame); frame=0; point=null;
      for(const el of active) clearLetter(el); active.clear();
      dirty=true;
    }
    function measure() {
      // Measure only on entry, resize or scroll; no per-frame text scanning.
      for(const group of groups) {
        group.rect=group.block.getBoundingClientRect();
        group.boxes=group.letters.map(el=>{
          const r=el.getBoundingClientRect();
          return {el,x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height};
        });
      }
      dirty=false;
    }
    function render() {
      frame=0;
      if (!point || reduced.matches || !fine.matches || document.hidden) {reset();return;}
      if(dirty) measure();
      const {x,y}=point, next=new Set();
      for (const group of groups) {
        const radius=config.titleRadius;
        const r=group.rect;
        if(!r || x<r.left-radius || x>r.right+radius || y<r.top-radius || y>r.bottom+radius) continue;
        for(const b of group.boxes) {
          if(!b.w || !b.h) continue;
          const dx=x-b.x, dy=y-b.y;
          const distance=Math.hypot(dx,dy);
          if(distance>=radius) continue;
          const t=1-distance/radius, strength=t*t*(3-2*t);
          const el=b.el;
          next.add(el);
          const lift=config.titleLift;
          const spread=config.titleSpread;
          el.style.setProperty('--ap-x',`${(-dx/radius*spread*strength).toFixed(2)}px`);
          el.style.setProperty('--ap-y',`${(-lift*strength).toFixed(2)}px`);
          el.style.setProperty('--ap-scale',(1+strength*config.titleScale).toFixed(3));
          el.classList.add('about-prox-near');
        }
      }
      for(const el of active) if(!next.has(el)) clearLetter(el);
      active.clear(); for(const el of next) active.add(el);
      // No continuous RAF while the pointer is idle. CSS transitions settle.
    }
    section.addEventListener('pointermove', e=>{
      if(e.pointerType==='touch' || !fine.matches || reduced.matches || document.hidden) return;
      if(!point) dirty=true;
      point={x:e.clientX,y:e.clientY};
      if(!frame) frame=requestAnimationFrame(render);
    },{passive:true});
    section.addEventListener('pointerleave',reset,{passive:true});
    section.addEventListener('pointercancel',reset,{passive:true});
    window.addEventListener('blur',reset);
    // Release transformed glyphs on scroll and remeasure after transitions settle.
    function invalidate(){if(point || frame || active.size) reset(); else dirty=true;}
    window.addEventListener('scroll',invalidate,{passive:true});
    window.addEventListener('resize',invalidate,{passive:true});
    document.fonts?.ready.then(()=>{dirty=true;});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
    fine.addEventListener?.('change',reset); reduced.addEventListener?.('change',reset);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true}); else boot();
})();

/* 62.01 — Contact: responsive title glyphs and grouped supporting text.
   Scoped to Contact. Existing form, card and entrance animations remain. */
(() => {
  'use strict';
  function bootContactText() {
    const section = document.getElementById('contact');
    if (!section || section.dataset.contactText62) return;
    section.dataset.contactText62 = 'true';
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined,{granularity:'grapheme'}) : null;
    const groups = [], active = new Set();
    let frame = 0, point = null, dirty = true;
    const radius = 135;

    // Keep line breaks, emphasis, font and text content intact.
    section.querySelectorAll('.contact-title,.contact-form-heading').forEach(block => {
      const walker = document.createTreeWalker(block,NodeFilter.SHOW_TEXT);
      const nodes = []; let node;
      while ((node=walker.nextNode())) if(node.data.trim()) nodes.push(node);
      const letters = [];
      for (const n of nodes) {
        const fragment = document.createDocumentFragment();
        for (const part of n.data.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { fragment.append(document.createTextNode(part)); continue; }
          const word = document.createElement('span'); word.className='ct62-word';
          const chars = segmenter ? Array.from(segmenter.segment(part),v=>v.segment) : Array.from(part);
          for (const ch of chars) {
            const letter = document.createElement('span'); letter.className='ct62-letter';
            letter.textContent=ch; word.append(letter); letters.push(letter);
          }
          fragment.append(word);
        }
        n.replaceWith(fragment);
      }
      if(letters.length) { block.classList.add('ct62-title'); groups.push({block,letters,boxes:[],rect:null}); }
    });

    // Wrap only text, not icons, decorative rims, or form controls.
    const selector = '.contact-eyebrow,.contact-description,.contact-social-heading,.contact-social-name,.contact-social-detail,.contact-form-description,.contact-form-field label,.contact-form-note,.contact-bottom > span,.contact-bottom > a,.contact-availability';
    section.querySelectorAll(selector).forEach(block => {
      if(!block.textContent.trim()) return;
      const inner=document.createElement('span'); inner.className='ct62-copy-inner';
      if(block.matches('.contact-availability')) {
        for(const n of Array.from(block.childNodes)) if(n.nodeType===Node.TEXT_NODE) inner.append(n);
      } else { while(block.firstChild) inner.append(block.firstChild); }
      block.append(inner); block.classList.add('ct62-copy');
    });

    function clear(el) { for(const key of ['--ct62-dx','--ct62-dy','--ct62-scale']) el.style.removeProperty(key); }
    function reset() {
      if(frame) cancelAnimationFrame(frame); frame=0;point=null;
      for(const el of active) clear(el); active.clear();dirty=true;
    }
    function measure() {
      const measurements = groups.map(group => {
        const r = group.block.getBoundingClientRect();
        const w = group.block.clientWidth || r.width, h = group.block.clientHeight || r.height;
        return {group,r,w,h,boxes:group.letters.map(el=>({el,b:el.getBoundingClientRect()}))};
      });
      for (const {group,r,w,h,boxes} of measurements) {
        group.rect=r;
        const sx=w/(r.width||1),sy=h/(r.height||1);
        group.block.style.setProperty('--ct62-bg-width',`${w*3}px`);
        group.block.style.setProperty('--ct62-bg-height',`${h}px`);
        group.block.style.setProperty('--ct62-travel',`${-2*w}px`);
        group.boxes=boxes.map(({el,b})=>{
          el.style.setProperty('--ct62-bg-x',`${(b.left-r.left)*sx}px`);
          el.style.setProperty('--ct62-bg-y',`${(b.top-r.top)*sy}px`);
          return {el,x:b.left+b.width/2,y:b.top+b.height/2,w:b.width,h:b.height};
        });
      }
      dirty=false;
    }
    function render() {
      frame=0;
      if(!point||!fine.matches||reduced.matches||document.hidden){reset();return;}
      if(dirty) measure();
      const next=new Set();
      for(const g of groups) {
        const r=g.rect;
        if(!r||point.x<r.left-radius||point.x>r.right+radius||point.y<r.top-radius||point.y>r.bottom+radius) continue;
        for(const b of g.boxes) {
          if(!b.w||!b.h) continue;
          const dx=point.x-b.x,dy=point.y-b.y,d=Math.hypot(dx,dy);
          if(d>=radius) continue;
          const t=1-d/radius,s=t*t*(3-2*t);
          b.el.style.setProperty('--ct62-dx',`${(-dx/radius*5*s).toFixed(2)}px`);
          b.el.style.setProperty('--ct62-dy',`${(-15*s).toFixed(2)}px`);
          b.el.style.setProperty('--ct62-scale',(1+.10*s).toFixed(3)); next.add(b.el);
        }
      }
      for(const el of active) if(!next.has(el)) clear(el);
      active.clear();for(const el of next) active.add(el);
    }
    section.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch'||!fine.matches||reduced.matches||document.hidden)return;
      point={x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(render);
    },{passive:true});
    section.addEventListener('pointerleave',reset,{passive:true});
    section.addEventListener('pointercancel',reset,{passive:true});
    window.addEventListener('blur',reset);
    window.addEventListener('scroll',()=>{if(point || frame || active.size) reset(); else dirty=true;},{passive:true});
    const refresh=()=>{reset();measure();};
    window.addEventListener('resize',refresh,{passive:true});
    document.fonts?.ready.then(refresh);
    if('ResizeObserver' in window){const ro=new ResizeObserver(refresh);for(const g of groups)ro.observe(g.block);}
    document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
    fine.addEventListener?.('change',reset);reduced.addEventListener?.('change',reset);
    // Pause this shared heading sweep when Contact is outside the viewport.
    if('IntersectionObserver' in window) {
      const io=new IntersectionObserver(entries=>{
        for(const entry of entries) section.classList.toggle('ct62-offscreen',!entry.isIntersecting);
      });
      io.observe(section);
    }
    // No idle pointer RAF; CSS handles the return motion.
    measure();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootContactText,{once:true});else bootContactText();
})();

/* END OF MODULE 62 — ABOUT TITLE PROXIMITY & GROUPED TEXT LIFT */


/* MODULE 63 — SCROLL TRANSITION PERFORMANCE: prewarm nearby sections. */
(() => {
  const boot = () => {
    if (!('IntersectionObserver' in window)) return;
    const sections = document.querySelectorAll('#main-content > section:not(#intro)');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('scroll-motion-distant', !entry.isIntersecting);
    }, {rootMargin: '200px 0px 200px 0px', threshold: 0});
    sections.forEach(section => observer.observe(section));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, {once:true});
  else boot();
})();

/* MODULE 64 — CELESTIAL STAR CURSOR: lightweight, isolated canvas effects.
   Native SVG pointer = zero smoothing lag. Canvas is decorative, click-through,
   bounded in size and runs only while an effect is visible. */
(() => {
  'use strict';
  const boot = () => {
    const root = document.documentElement;
    const fine = matchMedia('(any-hover:hover) and (any-pointer:fine)');
    const reduced = matchMedia('(prefers-reduced-motion:reduce)');
    const canvas = document.createElement('canvas');
    canvas.id = 'ma-star-cursor-effects';
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d', {alpha:true});
    document.body.appendChild(canvas);
    let width=0,height=0,dpr=1,frame=0,previous=null,point=null,lastEmit=0;
    const trail=[],particles=[],ripples=[];
    // Erase only the preceding frame's painted bounds, including antialiasing.
    let left=Infinity, topEdge=Infinity, right=-Infinity, bottom=-Infinity;
    function includePoint(x,y,pad){
      left=Math.min(left,x-pad); topEdge=Math.min(topEdge,y-pad);
      right=Math.max(right,x+pad); bottom=Math.max(bottom,y+pad);
    }
    function eraseCursor(){
      if(right>left) ctx.clearRect(Math.floor(left),Math.floor(topEdge),
        Math.ceil(right)-Math.floor(left),Math.ceil(bottom)-Math.floor(topEdge));
      left=topEdge=Infinity; right=bottom=-Infinity;
    }
    const excluded = 'textarea,input:not([type]),input:is([type="text"],[type="email"],[type="search"],[type="url"],[type="tel"],[type="password"],[type="number"]),[contenteditable="true"],[contenteditable="plaintext-only"],:disabled,[aria-disabled="true"],.is-unavailable,iframe';
    const allowed = () => fine.matches && !reduced.matches && !document.hidden && !!ctx;
    const color = (day,alpha) => day ? `rgba(65,65,65,${alpha})` : `rgba(255,255,255,${alpha})`;
    const cap = (array,max) => { if(array.length>max) array.splice(0,array.length-max); };
    const clear = () => {
      const needsClear = !!(frame || trail.length || particles.length || ripples.length);
      if(frame) cancelAnimationFrame(frame);
      frame=0; previous=null; point=null; lastEmit=0;
      trail.length=particles.length=ripples.length=0;
      if(ctx && needsClear) eraseCursor();
    };
    const resize = () => {
      clear();
      if(!ctx || !fine.matches) { canvas.width=canvas.height=1; return; }
      width=window.innerWidth; height=window.innerHeight;
      dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(5000000/Math.max(1,width*height)));
      canvas.width=Math.max(1,Math.round(width*dpr)); canvas.height=Math.max(1,Math.round(height*dpr));
      ctx.setTransform(canvas.width/Math.max(1,width),0,0,canvas.height/Math.max(1,height),0,0);
    };
    const schedule = () => { if(!frame && allowed()) frame=requestAnimationFrame(draw); };
    const star = (x,y,r,alpha,day) => {
      ctx.fillStyle=color(day,alpha);ctx.beginPath();
      ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x+r*.13,y-r*.14,x+r*.72,y);
      ctx.quadraticCurveTo(x+r*.13,y+r*.14,x,y+r);ctx.quadraticCurveTo(x-r*.13,y+r*.14,x-r*.72,y);
      ctx.quadraticCurveTo(x-r*.13,y-r*.14,x,y-r);ctx.fill();
    };
    function draw(now) {
      frame=0;
      if(!allowed()){clear();return;}
      const day=root.classList.contains('theme-day');
      eraseCursor();
      while(trail.length && now-trail[0].t>410) trail.shift();
      for(const p of trail) includePoint(p.x,p.y,12);
      ctx.lineCap='round';ctx.lineJoin='round';
      // Short tapered silver ribbon, layered rather than applying expensive full-screen blur.
      for(let i=1;i<trail.length;i++){
        const a=trail[i-1],b=trail[i];
        const life=Math.max(0,1-(now-b.t)/410);
        if(!life) continue;
        const midX=(a.x+b.x)/2,midY=(a.y+b.y)/2;
        const end=trail[i+1] ? {x:midX,y:midY} : b;
        const start=i===1?a:{x:(trail[i-2].x+a.x)/2,y:(trail[i-2].y+a.y)/2};
        ctx.beginPath();ctx.moveTo(start.x,start.y);ctx.quadraticCurveTo(a.x,a.y,end.x,end.y);
        ctx.strokeStyle=color(day,life*(day?.035:.045));ctx.lineWidth=12*life+1;ctx.stroke();
        ctx.strokeStyle=color(day,life*(day?.09:.13));ctx.lineWidth=5*life+.6;ctx.stroke();
        ctx.strokeStyle=color(day,life*(day?.31:.66));ctx.lineWidth=1.5*life+.25;ctx.stroke();
      }
      for(let i=particles.length-1;i>=0;i--){
        const p=particles[i],age=now-p.t,life=1-age/p.duration;
        if(life<=0){particles.splice(i,1);continue;}
        const x=p.x+p.vx*age*.001,y=p.y+p.vy*age*.001;
        includePoint(x,y,14);
        const a=life*life*p.alpha;
        if(p.spark){
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-p.vx*.035*life,y-p.vy*.035*life);
          ctx.strokeStyle=color(day,a*.9);ctx.lineWidth=1.2*life+.3;ctx.stroke();
        }
        if(p.star) star(x,y,p.r*(.45+.55*life),a,day);
        else {ctx.fillStyle=color(day,a);ctx.beginPath();ctx.arc(x,y,p.r*(.5+.5*life),0,Math.PI*2);ctx.fill();}
      }
      for(let i=ripples.length-1;i>=0;i--){
        const r=ripples[i],p=(now-r.t)/440;
        if(p>=1){ripples.splice(i,1);continue;}
        includePoint(r.x,r.y,58);
        const ease=1-(1-p)**3;
        for(let j=0;j<2;j++){
          const progress=Math.max(0,ease-j*.19);if(!progress)continue;
          ctx.beginPath();ctx.arc(r.x,r.y,5+progress*(j?34:47),0,Math.PI*2);
          ctx.strokeStyle=color(day,(1-p)*(j?.20:.36));ctx.lineWidth=1;ctx.stroke();
        }
      }
      // No cursor-generated hover glow or border; preserve native element styling.
      if(trail.length||particles.length||ripples.length) schedule();
    }
    const targetOf = e => e.target instanceof Element ? e.target : null;
    function onMove(e){
      if(e.pointerType==='touch'){root.classList.remove('ma-star-pointer');clear();return;}
      if(!fine.matches) return;
      if (!root.classList.contains('ma-star-pointer')) root.classList.add('ma-star-pointer');
      if(!allowed()) return;
      const target=targetOf(e);
      if(target?.closest(excluded)){clear();return;}
      const now=performance.now(),x=e.clientX,y=e.clientY;
      point={x,y};
      if(previous){
        const dx=x-previous.x,dy=y-previous.y,d=Math.hypot(dx,dy);
        if(d>2 && d<180 && now-previous.t<120){
          if(!trail.length) trail.push(previous);
          trail.push({x,y,t:now});cap(trail,28);
          if(now-lastEmit>23){
            lastEmit=now;
            const n=d>22?2:1;
            for(let i=0;i<n;i++){
              const big=Math.random()<.32,spread=big?13:9;
              particles.push({x:x-dx*Math.random()+(Math.random()-.5)*spread,y:y-dy*Math.random()+(Math.random()-.5)*spread,t:now,duration:300+Math.random()*220,vx:(Math.random()-.5)*24,vy:(Math.random()-.5)*24,r:big?2.8+Math.random()*2.8:.65+Math.random()*1.1,alpha:big?.95:.72,star:big});
            }
            cap(particles,65);
          }
        } else if(d>=180 || now-previous.t>=120) trail.length=0;
      }
      previous={x,y,t:now};schedule();
    }
    function onClick(e){
      if(e.pointerType==='touch'||e.button!==0||!allowed()||targetOf(e)?.closest(excluded)) return;
      const t=performance.now(),x=e.clientX,y=e.clientY;
      ripples.push({x,y,t});cap(ripples,3);
      for(let i=0;i<12;i++){
        const angle=i*Math.PI/6+(Math.random()-.5)*.26,speed=45+Math.random()*95;
        particles.push({x,y,t,duration:240+Math.random()*140,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,r:1.2+Math.random()*1.4,alpha:.92,spark:true,star:i%3===0});
      }
      cap(particles,65);schedule();
    }
    function sync(){
      root.classList.toggle('ma-star-pointer',fine.matches);
      resize();
    }
    window.addEventListener('pointermove',onMove,{passive:true,capture:true});
    window.addEventListener('pointerdown',onClick,{passive:true,capture:true});
    window.addEventListener('pointerout',e=>{if(!e.relatedTarget || (e.relatedTarget instanceof Element && e.relatedTarget.closest('iframe')))clear();},{passive:true,capture:true});
    window.addEventListener('pointercancel',clear,{passive:true});
    window.addEventListener('blur',clear);
    window.addEventListener('resize',resize,{passive:true});
    // Avoid a line spanning the viewport during scroll/navigation.
    window.addEventListener('scroll',clear,{passive:true,capture:true});
    document.addEventListener('visibilitychange',clear);
    fine.addEventListener?.('change',sync);reduced.addEventListener?.('change',sync);
    // Repaint cursor effects if the user switches theme.
    let wasDay=root.classList.contains('theme-day');
    new MutationObserver(()=>{const day=root.classList.contains('theme-day');if(day!==wasDay){wasDay=day;if(point)schedule();}}).observe(root,{attributes:true,attributeFilter:['class']});
    sync();
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();


/* MODULE 66 — PHONE PAGE ZOOM LOCK
   Scope the viewport and gesture changes to phone-sized touch screens. */
(() => {
  'use strict';
  const phone = window.matchMedia(
    '(max-width: 600px) and (orientation: portrait) and (hover: none) and (pointer: coarse), ' +
    '(max-width: 960px) and (max-height: 600px) and (orientation: landscape) and (hover: none) and (pointer: coarse)'
  );
  const root = document.documentElement;
  const viewport = document.querySelector('meta[name="viewport"]');
  const original = viewport ? viewport.getAttribute('content') : null;
  const locked = 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no';
  const options = {capture: true, passive: false};
  let active = false;
  const preventGesture = event => {
    if (active && event.cancelable) event.preventDefault();
  };
  const preventMultiMove = event => {
    if (event.touches.length > 1) preventGesture(event);
  };
  const stopMultiMove = event => {
    if (event.touches.length < 2) document.removeEventListener('touchmove', preventMultiMove, true);
  };
  const onTouchStart = event => {
    if (event.touches.length < 2) return;
    preventGesture(event);
    document.addEventListener('touchmove', preventMultiMove, options);
  };
  function sync() {
    const next = phone.matches;
    if (next === active) return;
    active = next;
    root.classList.toggle('ma-phone-no-zoom', active);
    if (viewport) {
      if (active) viewport.setAttribute('content', locked);
      else if (original === null) viewport.removeAttribute('content');
      else viewport.setAttribute('content', original);
    }
    if (active) {
      // Safari can ignore viewport scale limits; cancel only multi-touch gestures.
      document.addEventListener('gesturestart', preventGesture, options);
      document.addEventListener('gesturechange', preventGesture, options);
      document.addEventListener('touchstart', onTouchStart, options);
      document.addEventListener('touchend', stopMultiMove, {capture: true, passive: true});
      document.addEventListener('touchcancel', stopMultiMove, {capture: true, passive: true});
    } else {
      document.removeEventListener('gesturestart', preventGesture, true);
      document.removeEventListener('gesturechange', preventGesture, true);
      document.removeEventListener('touchstart', onTouchStart, true);
      document.removeEventListener('touchmove', preventMultiMove, true);
      document.removeEventListener('touchend', stopMultiMove, true);
      document.removeEventListener('touchcancel', stopMultiMove, true);
    }
  }
  if (phone.addEventListener) phone.addEventListener('change', sync);
  else phone.addListener(sync);
  sync();
})();


/* MODULE 67 — PHONE TEXT-ONLY TOUCH RESPONSE
   Touch the existing glyphs or text hit areas; never animate cards on scroll. */
(() => {
  'use strict';
  const phone = matchMedia('(max-width: 600px) and (orientation: portrait) and (hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference), (max-width: 960px) and (max-height: 600px) and (orientation: landscape) and (hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)');
  const glyphGroups = '#about .about-prox-title,#contact .ct62-title';
  const glyphs = '.about-prox-letter,.about-prox-dot,.ct62-letter';
  const grouped = '#about .about-copy-lift,#experience .journey-copy-lift,#portfolio .portfolio-copy-lift,#contact .ct62-copy,#portfolio :is(#portfolioMainTitle,.portfolio-project-name).smooth-metallic-title,#intro :is(.intro-title,.intro-welcome),#floatingPanel .panel-btn';
  const excluded = 'input,textarea,select,[contenteditable],:disabled,[aria-disabled="true"],iframe';
  let finger=null, timer=0, frame=0, point=null;
  const active=new Set();
  const vars=['--ap-x','--ap-y','--ap-scale','--ct62-dx','--ct62-dy','--ct62-scale','--ma-text-x','--ma-text-y'];
  const clearElement=el=>{
    el.classList.remove('ma-text-touch');
    for(const key of vars)el.style.removeProperty(key);
  };
  function reset(){
    clearTimeout(timer);timer=0;
    if(frame)cancelAnimationFrame(frame);frame=0;
    finger=null;point=null;
    for(const el of active)clearElement(el);
    active.clear();
  }
  function hit(target){
    if(!(target instanceof Element)||target.closest(excluded))return null;
    return target.closest('.story-heading-letter')||target.closest(glyphGroups)||target.closest(grouped);
  }
  function render(){
    frame=0;
    if(!phone.matches||!finger||!point||document.hidden){reset();return;}
    const {target,boxes}=finger;
    const {x,y}=point, next=new Set();
    if(boxes){
      // Same distance, easing, lift, spread and scale as desktop title proximity.
      const radius=135;
      for(const b of boxes){
        const dx=x-b.x,dy=y-b.y,d=Math.hypot(dx,dy);
        if(d>=radius)continue;
        const t=1-d/radius,s=t*t*(3-2*t),el=b.el;
        const contact=el.classList.contains('ct62-letter');
        el.style.setProperty(contact?'--ct62-dx':'--ap-x',`${(-dx/radius*5*s).toFixed(2)}px`);
        el.style.setProperty(contact?'--ct62-dy':'--ap-y',`${(-15*s).toFixed(2)}px`);
        el.style.setProperty(contact?'--ct62-scale':'--ap-scale',(1+.10*s).toFixed(3));
        next.add(el);
      }
    }else{
      let el=target;
      if(target.matches('.story-heading-letter')){
        const under=hit(document.elementFromPoint(x,y));
        if(under?.matches('.story-heading-letter'))el=under;
      }
      el.classList.add('ma-text-touch');next.add(el);
      if(el.matches('#intro :is(.intro-title,.intro-welcome)')){
        const r=finger.rect;
        const dx=Math.max(-1,Math.min(1,(x-r.left)/Math.max(1,r.width)*2-1));
        const dy=Math.max(-1,Math.min(1,(y-r.top)/Math.max(1,r.height)*2-1));
        el.style.setProperty('--ma-text-x',`${dx*8}px`);
        el.style.setProperty('--ma-text-y',`${dy*6}px`);
      }
    }
    for(const el of active)if(!next.has(el))clearElement(el);
    active.clear();for(const el of next)active.add(el);
  }
  function down(e){
    if(!phone.matches||e.pointerType!=='touch'||!e.isPrimary||document.hidden)return;
    reset();
    const target=hit(e.target);if(!target)return;
    const rect=target.getBoundingClientRect();
    const boxes=target.matches(glyphGroups)?Array.from(target.querySelectorAll(glyphs),el=>{
      const r=el.getBoundingClientRect();return {el,x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height};
    }).filter(b=>b.w&&b.h):null;
    finger={id:e.pointerId,target,boxes,rect,x:e.clientX,y:e.clientY,start:performance.now()};
    point={x:e.clientX,y:e.clientY};render();
  }
  function move(e){
    if(!finger||e.pointerId!==finger.id)return;
    // Native vertical scrolling cancels decorative feedback, never the scroll.
    if(Math.abs(e.clientY-finger.y)>12 && Math.abs(e.clientY-finger.y)>Math.abs(e.clientX-finger.x)){reset();return;}
    const r=finger.rect;
    if(e.clientX<r.left-12||e.clientX>r.right+12||e.clientY<r.top-12||e.clientY>r.bottom+12){reset();return;}
    point={x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(render);
  }
  function up(e){
    if(!finger||e.pointerId!==finger.id)return;
    // A brief tap remains visible for one short beat, then returns smoothly.
    const delay=Math.max(0,180-(performance.now()-finger.start));
    if(frame)cancelAnimationFrame(frame);frame=0;finger=null;point=null;
    timer=setTimeout(reset,delay);
  }
  window.addEventListener('pointerdown',down,{capture:true,passive:true});
  window.addEventListener('pointermove',move,{capture:true,passive:true});
  window.addEventListener('pointerup',up,{capture:true,passive:true});
  window.addEventListener('pointercancel',e=>{if(finger?.id===e.pointerId)reset();},{capture:true,passive:true});
  window.addEventListener('scroll',reset,{capture:true,passive:true});
  window.addEventListener('blur',reset);
  window.addEventListener('pagehide',reset);
  window.addEventListener('resize',reset,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
  if(phone.addEventListener)phone.addEventListener('change',reset);else phone.addListener(reset);
})();

/* MODULE 68 — PHONE HORIZONTAL PAGE LOCK
   Correct document-only horizontal offsets (including browser focus scrolling).
   Never reset a nested gallery's scrollLeft or cancel touch gestures. */
(() => {
  'use strict';
  const phone = matchMedia('(max-width: 600px) and (orientation: portrait) and (hover: none) and (pointer: coarse), (max-width: 960px) and (max-height: 600px) and (orientation: landscape) and (hover: none) and (pointer: coarse)');
  function centerPage() {
    if (!phone.matches) return;
    const root = document.scrollingElement;
    if (Math.abs(window.scrollX) > 0.5 || (root && Math.abs(root.scrollLeft) > 0.5)) {
      window.scrollTo({left: 0, top: window.scrollY, behavior: 'instant'});
    }
  }
  window.addEventListener('scroll', centerPage, {passive: true});
  window.addEventListener('resize', centerPage, {passive: true});
  window.addEventListener('pageshow', centerPage);
  if (phone.addEventListener) phone.addEventListener('change', centerPage);
  else phone.addListener(centerPage);
  centerPage();
})();
