"use client";

import { createContext, useContext, useMemo } from "react";
import { freshDefaults } from "@backend/content/defaults";

/* The server reads the store once per request and hands the whole document to
   this provider; every component then reads its own section from context
   instead of importing the file in /data. Editing in the panel and reloading
   is all it takes for the change to show. */

const ContentContext = createContext(null);

export function ContentProvider({ value, children }) {
  const content = useMemo(() => value ?? freshDefaults(), [value]);
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useContent() {
  return useContext(ContentContext) ?? freshDefaults();
}

/** Roles and skill levels are stored as lists so they can be added to and
    reordered; components want them keyed. */
export function keyBy(list, key = "key") {
  const out = {};
  for (const item of list || []) if (item?.[key]) out[item[key]] = item;
  return out;
}

export function useRoles() {
  const { roles } = useContent();
  return useMemo(() => keyBy(roles), [roles]);
}

export function useSkillBars() {
  const { skillBars } = useContent();
  return useMemo(() => {
    const out = {};
    for (const row of skillBars || []) if (row?.key) out[row.key] = row.bars || [];
    return out;
  }, [skillBars]);
}
