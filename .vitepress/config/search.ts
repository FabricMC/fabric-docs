import { transformFile } from "../plugins/transformFiles.ts";
import type { ThemeConfig } from "../types.d.ts";

export const getSearchConfig = (): ThemeConfig["search"] => ({
  options: {
    _render: async (src, env, md) => {
      src = transformFile(src, env.path);
      const html = await md.renderAsync(src, env);

      return env.frontmatter?.search === false ? "" : html;
    },
  },
  provider: "local",
});
