import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    const seen = new WeakSet();
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -35px 0px" });

    const observeReveals = (root = document) => {
      root.querySelectorAll?.(".reveal4").forEach((node) => {
        if (!seen.has(node)) {
          seen.add(node);
          revealObserver.observe(node);
        }
      });
    };
    observeReveals();
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node.nodeType === 1) {
          if (node.matches?.(".reveal4")) observeReveals(node.parentElement || document);
          else observeReveals(node);
        }
      }));
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    let ticking = false;
    const updateParallax = () => {
      document.querySelectorAll(".parallax4").forEach((node) => {
        const rect = node.getBoundingClientRect();
        const speed = Number(node.dataset.speed || 0.16);
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
        node.style.setProperty("--parallax-y", `${offset}px`);
      });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };
    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      revealObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
