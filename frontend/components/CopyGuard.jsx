"use client";

import { useEffect } from "react";

/* A deterrent against casual copying on the public site: no right-click menu,
 * no select-and-copy, no image dragging, and the usual DevTools / view-source /
 * save shortcuts do nothing.
 *
 * It is only a deterrent. Anyone can still open DevTools from the browser
 * menu, turn JavaScript off, or read the page source - whatever a browser can
 * show, it can copy. Form fields stay fully usable, and the email/phone copy
 * buttons keep working because they write to the clipboard directly.
 */

/* Form fields, and anything marked data-allow-copy (the contact details), can
   still be selected, copied and right-clicked. */
const isField = (el) => {
  const node = el?.nodeType === 3 ? el.parentElement : el; // text node → its element
  return !!node?.closest?.("input, textarea, select, [contenteditable='true'], [data-allow-copy]");
};

/* Ctrl+C is aimed at the page, not the selected text: allow it only when the
   whole selection sits inside an allowed area. */
const selectionAllowed = () => {
  const sel = window.getSelection();
  return !!sel && !sel.isCollapsed && isField(sel.anchorNode) && isField(sel.focusNode);
};

export default function CopyGuard() {
  useEffect(() => {
    const stop = (e) => {
      if (isField(e.target)) return;
      if ((e.type === "copy" || e.type === "cut") && selectionAllowed()) return;
      e.preventDefault();
    };

    const onKey = (e) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const blocked =
        key === "f12" ||
        (mod && e.shiftKey && ["i", "j", "c", "k"].includes(key)) || // DevTools panels
        (e.metaKey && e.altKey && ["i", "j", "c", "u"].includes(key)) || // same on macOS
        (mod && ["u", "s", "p"].includes(key)) || // view source, save, print
        (mod && ["c", "x"].includes(key) && !isField(e.target) && !selectionAllowed()) || // copy, cut
        (mod && key === "a" && !isField(e.target)); // select all
      if (blocked) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener("contextmenu", stop);
    document.addEventListener("copy", stop);
    document.addEventListener("cut", stop);
    document.addEventListener("dragstart", stop);
    document.addEventListener("selectstart", stop);
    window.addEventListener("keydown", onKey, true);
    document.documentElement.classList.add("copy-guard");

    return () => {
      document.removeEventListener("contextmenu", stop);
      document.removeEventListener("copy", stop);
      document.removeEventListener("cut", stop);
      document.removeEventListener("dragstart", stop);
      document.removeEventListener("selectstart", stop);
      window.removeEventListener("keydown", onKey, true);
      document.documentElement.classList.remove("copy-guard");
    };
  }, []);

  return null;
}
