import type { MarkdownRenderer } from "vitepress";
import { getWebsiteResolver } from "../config/i18n.ts";
import { ENV } from "../constants.ts";

export const fullscreenCodePlugin = (md: MarkdownRenderer) => {
  const fence = md.renderer.rules.fence!;
  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const renderedFence = fence(tokens, idx, options, env, self);

    if (!env.localeIndex) {
      return renderedFence;
    }

    const locale = env.localeIndex === "root" ? "en_us" : env.localeIndex;
    const resolver = getWebsiteResolver(locale);

    const title = md.utils.escapeHtml(resolver("code.enter_fullscreen"));
    const icon = `<span class="vpi-lucide-maximize-2" ${ENV === "dev" ? `style="--icon: url('/_vpi/lucide/maximize-2.svg')"` : ""}></span>`;
    const button = `<button class="fullscreen" title="${title}" aria-label="${title}">${icon}</button>`;

    return renderedFence.replace(/^<div\b[^>]*>/, (divOpen) => `${divOpen}${button}`);
  };
};
