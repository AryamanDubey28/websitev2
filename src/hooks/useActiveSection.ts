"use client";

import { useEffect, useMemo, useState } from "react";

interface UseActiveSectionOptions extends IntersectionObserverInit {
  defaultActive?: string;
}

export function useActiveSection(
  sectionIds: string[],
  { threshold = 0.35, rootMargin, defaultActive }: UseActiveSectionOptions = {}
) {
  const [activeSection, setActiveSection] = useState(
    defaultActive ?? sectionIds[0] ?? ""
  );

  const memoizedIds = useMemo(() => [...new Set(sectionIds)], [sectionIds]);

  useEffect(() => {
    if (memoizedIds.length === 0 || typeof window === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold, rootMargin }
    );

    memoizedIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [memoizedIds, threshold, rootMargin]);

  return activeSection;
}
