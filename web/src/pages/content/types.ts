import type { Page } from "../../data.js";

/** What every page content component receives: the relative path to the site root and the page entry. */
export type ContentProps = { root: string; page: Page };
