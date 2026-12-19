import { useEffect, useState } from "react";

import { COPY } from "@/content/copy";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

import { ArrowRight } from "./Icons";
import { btnPrimary, FINAL_EMAIL_ID, goToSignup } from "./ui";

/** Mobile-only bar pinned to the bottom; hides while a signup form is on screen. */
export function StickyCta() {
  const [formInView, setFormInView] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setFormInView(visible.size > 0);
    });
    document.querySelectorAll("[data-signup-zone]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const shown = !formInView;

  return (
    <aside
      aria-label={COPY.sticky.label}
      inert={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-foreground bg-background transition-transform duration-200 md:hidden",
        shown ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3 pr-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-5">
        <p className="label-mono truncate">{COPY.sticky.text}</p>
        <a
          href="#signup"
          onClick={(e) => {
            e.preventDefault();
            track("cta_click", { location: "sticky_mobile" });
            goToSignup(FINAL_EMAIL_ID);
          }}
          className={cn(btnPrimary, "h-12 shrink-0 px-5")}
        >
          {COPY.sticky.cta}
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </aside>
  );
}
