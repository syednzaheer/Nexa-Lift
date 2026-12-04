"use client";
import { useEffect } from "react";

export function MotionRoot() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("motion-ready");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: .14, rootMargin: "0px 0px -36px 0px" });
    const observe = (scope: ParentNode) => scope.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(element => observer.observe(element));
    observe(document);
    const changes = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => { if (node instanceof HTMLElement) { if (node.matches("[data-reveal]")) observer.observe(node); observe(node); } })));
    changes.observe(document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); changes.disconnect(); root.classList.remove("motion-ready"); };
  }, []);
  return null;
}
