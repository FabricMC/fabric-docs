import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import * as tinyglobby from "tinyglobby";
import { ALL_VERSIONS, AT, LATEST_VERSION, LOCALES, OLD_VERSIONS } from "../constants.ts";
import type { Config, Sidebar, ThemeConfig, Translations } from "../types.d.ts";

const translationFileCache = new Map<string, Record<string, any>>();
const readTranslationFile = <T extends Record<string, any>>(file: string, locale: string): T => {
  const filePath = path.join(AT, "translated", locale === "en_us" ? ".." : locale, file);
  if (!translationFileCache.has(filePath)) {
    try {
      translationFileCache.set(filePath, JSON.parse(fs.readFileSync(filePath, "utf-8")));
    } catch {
      return {} as T;
    }
  }

  return translationFileCache.get(filePath) as T;
};

type Resolver<T extends Record<string, any>> = <K extends string & keyof T>(k: K) => T[K];
const getResolver = <T extends Record<string, any>>(file: string, locale: string): Resolver<T> => {
  const strings = readTranslationFile<T>(file, locale);
  const fallback = readTranslationFile<T>(file, "en_us");

  return (k) => strings[k] || fallback[k];
};

export const getWebsiteResolver = (locale: string): Resolver<Translations["website"]> => {
  const file = "website_translations.json";
  const resolver = getResolver<Translations["website"]>(file, locale);

  if (locale === "en_us") {
    for (const k of Object.keys(readTranslationFile(file, locale))) {
      if (!/^([/][/])?[a-z0-9_.]*$/.test(k)) {
        console.warn(`${file}: unusual character in key '${k}'`);
      }
    }
  }

  return (k) => {
    const returned = resolver(k);

    if (locale === "en_us" && !returned) {
      console.warn(`${file}: missing translation for key '${k}'`);
    }

    return returned;
  };
};

const sidebars = await Promise.all(
  tinyglobby
    .globSync("*.ts", {
      cwd: path.join(AT, ".vitepress", "sidebars"),
      onlyFiles: true,
      absolute: true,
    })
    .map(async (f) => (await import(pathToFileURL(f).href)).default as Sidebar)
);

const files = new Set(
  tinyglobby.globSync("**/*.md", {
    cwd: AT,
    onlyFiles: true,
    ignore: ["node_modules/**/*"],
  })
);

export const getSidebarConfig = (locale: string) => {
  const returned: ThemeConfig["sidebar"] = {};

  const file = "sidebar_translations.json";
  const resolver = getResolver<Translations["sidebar"]>(file, locale);

  for (const v of ALL_VERSIONS) {
    for (const s of sidebars) {
      const sidebarPrefix = `${locale === "en_us" ? "" : `/${locale}`}${v === LATEST_VERSION ? "" : `/${v}`}`;

      const getNormalizedSidebar = (rawSidebar: Sidebar["items"], parentBase = "") =>
        rawSidebar.flatMap((rawItem) => {
          const i = typeof rawItem === "string" ? { link: rawItem } : { ...rawItem };
          const base = i.base || parentBase;
          const link = `${base}${i.link || ""}`;

          const getFileAtVersion = (version = v) =>
            path.posix.join(
              OLD_VERSIONS.includes(version) ? "versions" : "",
              version === LATEST_VERSION ? "" : version,
              `${link.replace(/^[/]/, "").replace(/[/]$/, "/index")}.md`
            );

          const k = (i.text || link) as keyof Translations["sidebar"];
          i.text = resolver(k) || (link.endsWith("/") ? resolver("introduction") : "");
          if (locale === "en_us" && !i.text) {
            console.warn(`${file}: missing translation for key '${k}'`);
          }

          i.items = getNormalizedSidebar(i.items || [], base);
          if (i.items.length === 0) {
            if (!i.link) {
              return [];
            }

            delete i.items;
            delete i.collapsed;
          }

          i.base = `${sidebarPrefix}${base}`;

          if (i.link && !files.has(getFileAtVersion())) {
            const existsInAnyVersion = ALL_VERSIONS.some((v) => files.has(getFileAtVersion(v)));
            if (!existsInAnyVersion && v === LATEST_VERSION && locale === "en_us") {
              console.warn(`${s.base}: broken sidebar link to '${link}'`);
            }

            return [];
          }

          return [i];
        });

      returned[`${sidebarPrefix}${s.base}/`] = getNormalizedSidebar([s]);
    }
  }

  return returned;
};

export const getLocaleConfig = () => {
  const returned: Config["locales"] = {};

  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames
  const intlLocaleOverrides: Record<string, string> = {
    zh_cn: "zh-Hans",
    zh_tw: "zh-Hant",
  };

  // https://developer.crowdin.com/language-codes
  const crowdinLocaleOverrides: Record<string, string> = {
    en_us: "",
    es_es: "es-ES",
    pt_br: "pt-BR",
    zh_cn: "zh-CN",
    zh_tw: "zh-TW",
  };

  for (const l of LOCALES) {
    const intlLocale =
      intlLocaleOverrides[l] || l.replace(/..$/, (m) => m.toUpperCase()).replace("_", "-");
    const crowdinLocale = crowdinLocaleOverrides[l] ?? l.split("_")[0];

    const label = new Intl.DisplayNames(intlLocale, {
      languageDisplay: "standard",
      style: "short",
      type: "language",
    })
      .of(intlLocale)!
      .replace(/^\p{CWU}/u, (firstChar) => firstChar.toLocaleUpperCase(intlLocale));

    const resolver = getWebsiteResolver(l);

    returned[l === "en_us" ? "root" : l] = {
      lang: intlLocale,
      label,

      title: resolver("title"),
      description: resolver("description"),

      markdown: {
        codeCopyButton: {
          copiedText: resolver("code.copied"),
          tooltipText: resolver("code.copy"),
        },

        container: {
          cautionLabel: resolver("container.caution"),
          dangerLabel: resolver("container.danger"),
          detailsLabel: resolver("container.details"),
          importantLabel: resolver("container.important"),
          infoLabel: resolver("container.info"),
          noteLabel: resolver("container.note"),
          tipLabel: resolver("container.tip"),
          warningLabel: resolver("container.warning"),
          customContainers: {
            prerequisites: resolver("container.prerequisites"),
          },
        },
      },

      themeConfig: {
        authors: {
          heading: resolver("authors.heading"),
          noGitHub: resolver("authors.no_github"),
        },

        banner: {
          local: {
            build: resolver("banner.local.build"),
            dev: resolver("banner.local.dev"),
          },
          pr: {
            text: resolver("banner.pr"),
            link: resolver("banner.pr.link"),
          },
        },

        code: {
          enterFullscreen: resolver("code.enter_fullscreen"),
          exitFullscreen: resolver("code.exit_fullscreen"),
          wrap: resolver("code.wrap"),
        },

        darkModeSwitchLabel: resolver("mode_switcher"),

        darkModeSwitchTitle: resolver("mode_dark"),

        docFooter: {
          next: resolver("footer.next"),
          prev: resolver("footer.prev"),
        },

        download: {
          text: resolver("download.button"),
        },

        editLink:
          l === "en_us"
            ? {
                pattern: "https://github.com/FabricMC/fabric-docs/edit/main/:path",
                text: resolver("edit_github"),
              }
            : {
                pattern: `https://crowdin.com/project/fabricmc/${crowdinLocale}`,
                text: resolver("edit_crowdin"),
              },

        footer: {
          // TODO(upstream): if vuejs/vitepress#5390 is merged, use Markdown
          copyright: resolver("footer.copyright").replace(
            "%s",
            [
              '<a href="https://github.com/FabricMC/fabric-docs/blob/-/LICENSE" target="_blank" rel="noreferrer">',
              resolver("footer.license"),
              "</a>",
            ].join("")
          ),
          message: resolver("footer.message"),
        },

        langMenuLabel: resolver("lang_switcher"),

        lastUpdated: {
          text: resolver("last_updated"),
        },

        lightModeSwitchTitle: resolver("mode_light"),

        nav: [
          {
            text: resolver("nav.home"),
            link: "https://fabricmc.net/",
            noIcon: true,
          },
          {
            text: resolver("nav.contribute"),
            link: `${l === "en_us" ? "" : `/${l}`}/contributing`,
          },
          {
            text: resolver("nav.repo"),
            items: [
              {
                text: "Fabric API",
                link: "https://github.com/FabricMC/fabric",
              },
              {
                text: "Fabric Loader",
                link: "https://github.com/FabricMC/fabric-loader",
              },
              {
                text: "Fabric Loom",
                link: "https://github.com/FabricMC/fabric-loom",
              },
              {
                text: "Fabric Annotater",
                link: "https://github.com/FabricMC/mcsrc",
              },
            ],
          },
          {
            component: "VersionSwitcher",
          },
        ],

        notFound: {
          code: resolver("404.code"),
          title: resolver("404.title"),
          pooh: resolver("404.title.pooh"),
          quotes: resolver("404.quotes"),

          crowdinLinkLabel: resolver("404.crowdin_link.label"),
          crowdinLinkText: resolver("404.crowdin_link"),

          englishLinkLabel: resolver("404.english_link.label"),
          englishLinkText: resolver("404.english_link"),

          linkLabel: resolver("404.link.label"),
          linkText: resolver("404.link"),
        },

        outline: {
          label: resolver("outline"),
        },

        references: {
          files: resolver("references.files"),
          resources: resolver("references.resources"),
        },

        returnToTopLabel: resolver("return_to_top"),

        search: {
          options: {
            translations: {
              button: {
                buttonAriaLabel: resolver("search.button"),
                buttonText: resolver("search.button"),
              },
              modal: {
                backButtonTitle: resolver("search.back"),
                displayDetails: resolver("search.display_details"),
                noResultsText: resolver("search.no_results"),
                resetButtonTitle: resolver("search.reset"),
                footer: {
                  closeKeyAriaLabel: resolver("search.footer.close.key"),
                  closeText: resolver("search.footer.close"),
                  navigateDownKeyAriaLabel: resolver("search.footer.down.key"),
                  navigateText: resolver("search.footer.navigate"),
                  navigateUpKeyAriaLabel: resolver("search.footer.up.key"),
                  selectKeyAriaLabel: resolver("search.footer.select.key"),
                  selectText: resolver("search.footer.select"),
                },
              },
            },
          },
        },

        sidebar: getSidebarConfig(l),

        sidebarMenuLabel: resolver("sidebar_menu"),

        siteTitle: resolver("title"),

        skipToContentLabel: resolver("skip_to_content"),

        socialLinks: [
          {
            icon: "simple-icons:github",
            link: "https://github.com/FabricMC/fabric-docs",
            ariaLabel: resolver("social.github"),
          },
          {
            icon: "simple-icons:discord",
            link: "https://discord.fabricmc.net/",
            ariaLabel: resolver("social.discord"),
          },
          {
            icon: "simple-icons:crowdin",
            link: `https://crowdin.com/project/fabricmc/${crowdinLocale}`,
            ariaLabel: resolver("social.crowdin"),
          },
        ],

        version: {
          switcherTitle: resolver("version.switcher.title"),
          noOtherVersions: resolver("version.switcher.none"),
        },

        versionSwitcher: false,

        video: {
          title: resolver("video.warning.title"),
          description: resolver("video.warning.description"),
          button: resolver("video.warning.button"),
        },
      },
    };
  }

  return returned;
};
