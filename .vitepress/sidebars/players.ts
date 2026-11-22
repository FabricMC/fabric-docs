import type { Sidebar } from "../types.d.ts";

export default {
  base: "/players",
  link: "/",
  items: [
    //
    "/installing-java/",
    "/installing-fabric/",
    "/updating-fabric/",
    "/finding-mods",
    "/installing-mods",
    {
      base: "/players/troubleshooting",
      items: [
        //
        "/uploading-logs",
        "/crash-reports",
        "/dependency-overrides",
      ],
    },
    "/faq",
  ],
} satisfies Sidebar;
