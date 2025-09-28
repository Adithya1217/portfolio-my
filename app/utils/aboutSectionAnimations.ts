import { inView, animate } from "motion";

const whoAmIAnimation = () => {
  inView(".whoAmICard", (info) => {
    animate(
      info.target,
      {
        opacity: [0, 0.2, 0.8, 1],
        transform: ["translateX(-100px)", "none"],
      },
      { duration: 0.5, delay: 0.1 }
    );
  });
};

const verticalImageAnimation = () => {
  inView(".verticalImage", (info) => {
    animate(
      info.target,
      {
        opacity: [0, 0.2, 0.8, 1],
        transform: ["translateY(-100px)", "none"],
      },
      { duration: 0.5, delay: 0.2 }
    );
  });
};

const educationContentAnimation = () => {
  inView(".educationContent", (info) => {
    animate(
      info.target,
      {
        transform: ["translateY(20px)", "none"],
        scale: [0.95, 1],
      },
      {
        duration: 0.5,
        delay: 0.3,
        easing: [0.2, 0, 0, 1], // Smooth easing
      }
    );
  });
};

const techonologyIconListAnimation = () => {
  inView(".technologyIconList", (info) => {
    animate(
      info.target,
      {
        opacity: [0, 0.2, 0.8, 1],
        transform: ["translateY(100px)", "none"],
      },
      { duration: 0.5, delay: 0.4 }
    );
  });
};

const professionAnimation = () => {
  inView(".professionCard", (info) => {
    animate(
      info.target,
      {
        opacity: [0, 0.2, 0.8, 1],
        transform: ["translateX(-100px)", "none"],
      },
      { duration: 0.5, delay: 0.5 }
    );
  });
};

const quoteAnimation = () => {
  inView(".quoteCard", (info) => {
    animate(
      info.target,
      {
        opacity: [0, 0.2, 0.8, 1],
        transform: ["translateX(100px)", "none"],
      },
      { duration: 0.5, delay: 0.5 }
    );
  });
};

const mobileAnimation = () => {
  inView(".mobile-animation", (info) => {
    animate(info.target, { opacity: 1 }, { duration: 0.5, delay: 0.2 });
  });
};

export default {
  whoAmIAnimation,
  professionAnimation,
  quoteAnimation,
  techonologyIconListAnimation,
  verticalImageAnimation,
  educationContentAnimation,
  mobileAnimation,
};

// Fallback helper: reveal elements that may remain hidden (opacity-0) on first paint.
export function revealNow() {
  try {
    const hiddenEls = document.querySelectorAll('.opacity-0');
    hiddenEls.forEach((el) => {
      if (el instanceof HTMLElement) {
        el.style.transition = 'opacity 0.2s ease';
        el.style.opacity = '1';
      }
    });
  } catch (e) {
    // noop
  }
}
