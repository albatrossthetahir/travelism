// ---------- Smooth Scroll (Lenis) ----------
const lenis = new Lenis({ duration: 1.8, smooth: true });

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

document.addEventListener("DOMContentLoaded", () => {

  const mainEl = document.querySelector("#main-slider");
  const thumbEl = document.querySelector("#thumbnail-slider");

  if (!mainEl || !thumbEl) return;

  const main = new Splide(mainEl, {
    type: "loop",
    perPage: 1,
    perMove: 1,
    pagination: false,
    arrows: false,
    autoplay: true,
    interval: 4000,
    speed: 1000,
    easing: "ease-in-out",
  });

  const thumbnails = new Splide(thumbEl, {
    perPage: 3,
    focus: 0,
    gap: 10,
    pagination: false,
    isNavigation: true,
    arrows: false,
    drag: false,
    rewind: false,
    focus: "center",
    breakpoints: {
      768: {
        perPage: 1,
      }
    }
  });

  main.sync(thumbnails);
  main.mount();
  thumbnails.mount();


  /* ---------- GSAP Animations ---------- */
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.matchMedia({

    // ✅ Desktop (>= 768px)
    "(min-width: 768px)": function () {
      gsap.fromTo("#circlePath",
        { attr: { r: 200 } },  // default radius for desktop
        {
          attr: { r: 2000 },
          ease: "power1.out",
          scrollTrigger: {
            trigger: "#circleVideo",
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          }
        }
      );
    },

    // ✅ Mobile (< 768px)
    "(max-width: 767px)": function () {
      gsap.fromTo("#circlePath",
        { attr: { r: 150 } },  // smaller starting radius for mobile
        {
          attr: { r: 2000 },
          ease: "power1.out",
          scrollTrigger: {
            trigger: "#circleVideo",
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          }
        }
      );
    }

  });


  const letterLtems = document.querySelectorAll(".letter-item");

  letterLtems.forEach((item) => {
    const topImg = item.querySelector(".letter-img.top");
    const bottomImg = item.querySelector(".letter-img.bottom");

    gsap.set(bottomImg, { y: "100%" });
    gsap.set(topImg, { y: "120%" });
  });

  gsap.to(".letter-img.top", {
    y: "0%",
    duration: 0.6,
    ease: "power3.out",
    stagger: 0.08,
    delay: 0.2,
  });

  letterLtems.forEach((item) => {
    const topImg = item.querySelector(".letter-img.top");
    const bottomImg = item.querySelector(".letter-img.bottom");

    const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } });

    tl.to(topImg, { y: "-100%", duration: 0.5 }, 0)
      .to(bottomImg, { y: "0%", duration: 0.5 }, "-=0.35");

    item.addEventListener("mouseenter", () => tl.play());
    item.addEventListener("mouseleave", () => tl.reverse());
  });
 

  /* Split paragraph into words */
  const paragraph = document.querySelector(".reveal-text");
  const words = paragraph.innerText.split(" ");
  paragraph.innerHTML = words.map(word => `<span>${word}&nbsp;</span>`).join("");


  /* Animate each word from gray → black */
  gsap.to(".reveal-text span", {
    color: "#000",
    stagger: 0.05,
    ease: "none",
    scrollTrigger: {
      trigger: ".reveal-text",
      start: "top 42%",
      end: "bottom 58%",
      scrub: true,
    }
  });

  /* Box apear one by one animation */
  gsap.to(".box", {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.3,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#box_section",
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });

  /* Reveal image */
  gsap.registerPlugin(ScrollTrigger);

  let revealContainers = document.querySelectorAll(".reveal-img");

  revealContainers.forEach((container) => {
    let image = container.querySelector("img");
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        toggleActions: "restart none none reset"
      }
    });

    tl.set(container, { autoAlpha: 1 });
    tl.from(container, 1.5, {
      xPercent: -100,
      ease: Power2.out
    });
    tl.from(image, 1.5, {
      xPercent: 100,
      scale: 1.3,
      delay: -1.5,
      ease: Power2.out
    });
  });




  

  
  const tl = gsap.timeline();

  const cards = gsap.utils.toArray('.ab-box') 
  const parentWidth = document.getElementById('box_wrap');
  const childWidth = document.getElementById('box_inner');
  const amountToScroll = childWidth.offsetWidth - parentWidth.offsetWidth;
  console.clear();
  console.log(amountToScroll);

  gsap.timeline({
    scrollTrigger: {
      trigger:'#box_wrap',
      start: "top-=96 top",
      end: "+=220%",
      pin: ['.outermost-parent', '.pinFor-text'],
      pinSpacing: true,
      scrub: 1,
      toggleActions: "play none none reverse",
      markers:false
    }
  }).from('.ab-box',{ 
    opacity: 0,
    yPercent:100, 
    duration: 1,
    stagger: 0.3,
    ease: "Power4.easeOut",
  })


});
