/**
 * Entropic site configuration. Make site-specific changes here; keep the type
 * import and `satisfies EntropicConfig` for editor completion and configuration
 * checks.
 *
 * Optional fields inherit defaults when omitted or set to undefined (without
 * quotes). For example, home.asciiArt: undefined uses the built-in banner;
 * replace undefined with a backtick string to supply your own multiline
 * artwork.
 *
 * Theme defaults (ASCII banner, colors, fonts, sizes, effects, and text grid)
 * live in src/config/defaults.ts. General feature and volume defaults are
 * applied in src/config/resolve.ts; option-specific defaults are described
 * beside the fields. Customize values here instead of copying defaults or
 * editing those internal files.
 *
 * Appearance, textmode, effects, and particle page overrides merge by field,
 * ignoring undefined values. Arrays replace the entire list; numeric ranges
 * need both endpoints. false, 0, "", and [] keep their documented meanings and
 * do not select defaults. For example, itemPrefix: "" hides the prefix, while
 * asciiArt: "" is invalid. Use null only where explicitly supported, such as
 * buttons.artwork.fallback: null. Required fields still need values, including
 * site identity, the selected artwork mode's required parameters, and the
 * email/key settings when WKD is enabled.
 *
 * Use pnpm dev to preview edits; configuration changes may restart the dev
 * server. Production values are captured by pnpm build and require a rebuild to
 * change. pnpm check:config validates values; pnpm check also checks types and
 * formatting.
 */
import type { EntropicConfig } from "./src/config/types";

export default {
  // Site identity. url is an HTTP(S) origin without a subpath, query, or
  // fragment; canonical links, Open Graph, RSS, and sitemap addresses use it.
  site: {
    url: "https://www.cubeyond.net/",
    name: "Entropic",
    description: "Security research, reverse engineering, exploitation notes, and CTF write-ups.",
    // Sharing image: src is a path from public/ (starting with /), or an
    // absolute HTTP(S) URL. width and height are the image dimensions in px.
    // alt conveys the image's meaningful text/content for accessibility.
    // type is the actual image MIME type; omit it if unknown.
    socialImage: {
      src: "/assets/social/entropic-og.jpg",
      alt: "Entropic — Research Philes: vulnerability research, reverse engineering, and exploitation notes.",
      type: "image/jpeg",
      width: 1200,
      height: 630
    }
  },
  home: {
    sectionPrefix: undefined,
    itemPrefix: undefined,
    asciiArt: `
  ██████  ██░ ██  ██▓ ██░ ██  ██▓ ██▀███  
▒██    ▒ ▓██░ ██▒▓██▒▓██░ ██▒▓██▒▓██ ▒ ██▒
░ ▓██▄   ▒██▀▀██░▒██▒▒██▀▀██░▒██▒▓██ ░▄█ ▒
  ▒   ██▒░▓█ ░██ ░██░░▓█ ░██ ░██░▒██▀▀█▄  
▒██████▒▒░▓█▒░██▓░██░░▓█▒░██▓░██░░██▓ ▒██▒
▒ ▒▓▒ ▒ ░ ▒ ░░▒░▒░▓   ▒ ░░▒░▒░▓  ░ ▒▓ ░▒▓░
░ ░▒  ░ ░ ▒ ░▒░ ░ ▒ ░ ▒ ░▒░ ░ ▒ ░  ░▒ ░ ▒░
░  ░  ░   ░  ░░ ░ ▒ ░ ░  ░░ ░ ▒ ░  ░░   ░ 
      ░   ░  ░  ░ ░   ░  ░  ░ ░     ░
   `,

    sections: [
      {
        title: "Hi, I'm Shihir",
        items: [
          {
            label: "A CSE student diving into cybersecurity and exploring my interests."
          }
        ]
      },
      {
        title: "about me",
        items: [
          {
            label: "Read more about me",
            href: "/about/"
          }
        ]
      },
      {
        title: "projects",
        items: [
          {
            label: "IDS project",
            href: "/projects/ids/"
          },
          {
            label: "TCP chat server",
            href: "/projects/tcp-chat-server/"
          }
        ]
      },
      {
        title: "learning",
        items: [
          {
            label: "What I'm currently learning",
            href: "/learning/"
          }
        ]
      },
      {
        title: "blogs",
        items: [
          {
            label: "Read my blogs and devlogs",
            href: "/blogs/"
          }
        ]
      }
    ]
  },
  // Article features and reading behavior.
  philes: {
    // Inspect selected numbers and bytes. Defaults to true; false disables it.
    inspect: true,
    // Share and open links to selected article text. Defaults to true.
    fragmentLinks: true,
    // Each article keeps one algorithm, chosen from its URL. false hides all article artwork.
    // Frontmatter decoration: maze (or life, sort, bits, asm, reorder, false) pins an article's effect.
    decoration: {
      effects: ["life", "maze", "sort", "bits", "asm", "reorder"],
      animated: true, // New effects only: false keeps a still frame.
      speed: 1 // New effects only: playback multiplier, 0.25..4. Life keeps its original behavior.
    }
  },

  // 88x31 buttons. Each item has label, imageSrc, and exactly one action:
  // href: an HTTP(S), mailto:, or local URL; copyText: the text to copy when
  // clicked.
  // imageSrc: /assets/88x31/name.gif maps to public/assets/88x31/name.gif;
  // HTTP(S) image URLs also work.
  buttons: {
    shuffleOnBuild: false,

    items: [
      {
        label: "GitHub",
        href: "https://github.com/Sh1h1r",
        imageSrc: "/assets/88x31/github.png"
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/shihir-yadav-34242434b",
        imageSrc: "/assets/88x31/linkedin.png"
      },
      {
        label: "E-mail",
        href: "mailto:shihir.yad@gmail.com",
        imageSrc: "/assets/88x31/email.gif"
      },
      {
        label: "Discord",
        href: "https://discord.com/users/882224550685835326",
        imageSrc: "/assets/88x31/discord.gif"
      }
    ],

    artwork: false
  },
  theme: {
    // theme.appearance groups are colors, fonts, and sizing; supply only the
    // fields you want to override.
    // Optional theme.appearance.fonts example:
    // { asciiFamily: "MyMono", asciiUrl: "/assets/fonts/my-mono.woff2",
    //   asciiFormat: "woff2" }.
    // asciiFamily names the font; asciiUrl points to its file; asciiFormat
    // matches that file's format.
    // Optional theme.appearance.sizing example:
    // { textSize: "14px", textCell: "8px", homeSize: "14px" }.
    // textSize is the ASCII text size; textCell is one character's width;
    // homeSize is the homepage text size.
    // sizing also accepts cjkSize and cjkLinkSize for ordinary and linked CJK
    // glyphs. All sizes are CSS lengths.
    appearance: {
      // theme.appearance.colors values are CSS color strings, e.g. "#93ffd7",
      // "rgb(147 255 215)", "transparent".
      // background applies to inner pages; homeBackground applies to the
      // homepage.
      // Optional particle colors in this same object:
      // particleHome/particleHomeGlow (homepage),
      // particleVolume/particleVolumeGlow (volume pages),
      // particlePage/particlePageGlow (articles).
      colors: {
        background: undefined,
        homeBackground: undefined,
        foreground: undefined,
        link: undefined,
        linkHover: undefined,
        linkHoverBackground: undefined
      }
    },
    // Optional theme.textmode is a sibling of appearance and effects:
    // { columns: 90, bodyWidth: 80 }.
    // Its fields count character cells: columns (full text grid),
    // bodyWidth (article line width), textIndent (article indentation),
    // articleArtIndent/volumeArtIndent (ASCII artwork start columns), and
    // volumeRightColumn (right-hand alignment column on volume pages).
    // theme.textmode.mobileFitBreakpoint is the maximum viewport width for
    // mobile text fitting, in CSS pixels.
    effects: {
      // theme.effects.particles controls floating background symbols: undefined
      // (defaults), false, or an overrides object.
      // Example particles object:
      // { pages: { home: { desktopCount: 60, mobileCount: 20 } } }.
      // Under particles.pages, "home", "volume", and "article" each accept:
      // desktopCount/mobileCount: particle counts (integers, 0..1000;
      // lower-power devices may use fewer).
      // opacity: random [minimum, maximum] base opacity, e.g. [0.2, 0.5],
      // within 0..1.
      // pointerScale: mouse/touch interaction strength (0..100; 1 is normal, 0
      // removes pointer influence).
      // The following fields go directly in theme.effects.particles, outside
      // pages:
      // chars: symbols to sample, e.g. [".", "*", ":"]; a non-empty array of
      // non-whitespace strings.
      // mobileBreakpoint: viewport cutoff for mobile settings (CSS px); coarse
      // pointers also use those settings.
      // contentSafeWidth: central area avoided when spawning particles on wide
      // volume/article pages (CSS px).
      // pointerInfluenceRadius: radius around the mouse/touch point that
      // affects particles (CSS px).
      // driftX/driftY: random [minimum, maximum] movement in CSS px per motion
      // step; positive means right/down.
      // phaseStep: random [minimum, maximum] brightness-flicker phase advance,
      // in radians per motion step.
      // Example ranges: driftX: [-0.28, 0.28], driftY: [-0.72, -0.2],
      // phaseStep: [0.03, 0.085].
      particles: undefined,
      // theme.effects.homeAsciiGlitch distorts the homepage ASCII banner.
      // Set homeAsciiGlitch to undefined (defaults), false, or an object such
      // as { minIntervalMs: 2000, maxIntervalMs: 8000 }.
      // Fields inside homeAsciiGlitch:
      // minIntervalMs/maxIntervalMs: shortest/longest pause between bursts, in
      // milliseconds (at least 1).
      // frameMinMs/frameMaxMs: shortest/longest duration of each active glitch
      // frame, in milliseconds (at least 1).
      // burstFrameMin/burstFrameMax: number of active frames per burst
      // (integers, 1..1000).
      // mutationRatioMin/mutationRatioMax: character-mutation intensity (0..1);
      // larger values change more characters.
      // lineShiftChance: base chance of horizontal line distortion (0..1).
      homeAsciiGlitch: undefined,
      // CVE circuit signals: undefined keeps the defaults; false makes the banner and timeline static.
      // cycleMs: each route's repeat cycle in milliseconds (1000..120000).
      // Three routes in each circuit run at evenly spaced phases; a larger value slows the motion
      // and increases the pause between signals.
      // signalSize: signal and arrival-node size at default text sizing (integer, 1..6).
      cveCircuit: { cycleMs: 14000, signalSize: 3 }
    }
  },
  // Vercel Web Analytics.
  analytics: true,
  // Web Key Directory: public key discovery by email address.
  wkd: {
    enabled: true,
    // Must match an email UID in the public key; its domain sets the WKD URL.
    email: "root@cubeyond.net",
    // Repository-relative PUBLIC key export (not a private key). Changes
    // require a rebuild.
    publicKeyPath: "public/assets/pgp/public-key.asc"
  },
  // Keys match src/content/philes/volume-<n>/; override only needed fields.
  // Optional: subtitle, listLabel, entryPrefix, entryLabel ("index"/"year"),
  // reverseEntryNumbers.
  // decoration: "circuit" / "archive" / "study" / "prism" / "life" (default),
  // or false to hide the header artwork. The four illustrations also accept
  // { kind, animated?: boolean, speed?: 0.25..4 }; study adds calendar: { month, day }.
  // phileSort.by: "date"/"order"; direction: "asc"/"desc". postscript: text
  // lines, or [] to hide it.
  volumes: {
    "0": {
      title: "Security Research",
      decoration: "circuit",
      listLabel: "Volume 0 - Security Research",
      phileSort: {
        by: "order",
        direction: "asc"
      },
      postscript: [
        "  ──[ 0x51 ]─────────────────────────────────────────────────────────────────//───",
        "",
        "  What is this unseen flame of darkness whose sparks are the stars?",
        "",
        "  Tagore, Stray Birds"
      ]
    },
    "1": {
      title: "Historical Philes",
      decoration: "archive",
      listLabel: "Volume 1 - Historical Philes",
      postscript: [
        "  ──[ EOF ]──────────────────────────────────────────────────────────────────//───",
        "",
        "  Life can only be understood backwards;",
        "  but it must be lived forwards.",
        "",
        "  Søren Kierkegaard"
      ],
      phileSort: {
        by: "date",
        direction: "desc"
      },
      entryPrefix: "A"
    },
    "2": {
      title: "Year-End Wrap-ups",
      decoration: { kind: "study", calendar: { month: 12, day: 31 } },
      listLabel: "Volume 2 - Year-End Wrap-ups",
      postscript: [
        "  ──[ 0x146 ]────────────────────────────────────────────────────────────────//───",
        "",
        "  Let this be my last word,",
        "  that I trust in thy love.",
        "",
        "  Tagore, Stray Birds"
      ],
      phileSort: {
        by: "date",
        direction: "desc"
      },
      entryLabel: "year"
    },
    "3": {
      title: "Chromatic Philes",
      decoration: "prism",
      listLabel: "Volume 3 - Chromatic Philes",
      postscript: [
        "  ──[ SGR ]──────────────────────────────────────────────────────────────────//───",
        "",
        "  Color is only another byte of pressure",
        "  applied to a line that was already executable.",
        "",
        "  Entropic notes"
      ],
      phileSort: {
        by: "date",
        direction: "desc"
      },
      entryPrefix: "C"
    }
  },
  cves: {
    enabled: true,
    // Space between each recipient and period, measured in the shared text line height.
    // 0 = no extra gap; 0.5 = half a line (7px at the default Gohu 14px); 1 = a full line.
    // Defaults to 0.5. Accepts numbers from 0 to 2, including fractions.
    recognitionPeriodGapLines: 0.5,
    // Add or remove recognition records here; [] shows CVEs alone.
    // enabled: false hides one record without deleting it or affecting CVE counts.
    // title, organization, recipient, period, and href control the displayed text and link.
    // year uses the program's year label; id creates /cves/#recognition-<id>.
    recognitions: [
      {
        enabled: true,
        id: "msrc-2027",
        year: 2027,
        organization: "MSRC",
        title: "MSRC Special Mention",
        recipient: "Jiaqi Miao (@CuB3y0nd)",
        period: "Jul '26 – Jun '27",
        href: "https://msrc.microsoft.com/special-mention"
      }
    ],
    // id: unique CVE-YYYY-NNNN; title: description. The timeline year comes from id.
    records: [
      {
        id: "CVE-2024-25817",
        title: "eza Heap Buffer Overflow via .git Metadata"
      },
      {
        id: "CVE-2025-60939",
        title: "Spotify Client Denial of Service"
      },
      {
        id: "CVE-2026-56113",
        title: "dhcpcd Heap Use-After-Free in dhcp6_deprecateaddrs via DHCPv6 RENEW"
      },
      {
        id: "CVE-2026-56114",
        title: "dhcpcd Stack Out-of-Bounds Write in dhcp6_makemessage()"
      },
      {
        id: "CVE-2026-56116",
        title: "dhcpcd Memory Leak DoS via IPv6 Router Advertisement Handling"
      },
      {
        id: "CVE-2026-56117",
        title: "dhcpcd Heap Use-After-Free via Control Socket Handling"
      },
      {
        id: "CVE-2026-58458",
        title: "Don't Starve Together Public Lobby world_gen_data Client DoS"
      },
      {
        id: "CVE-2026-58459",
        title: "GPSd gpsprof gnuplot Command Injection via GPS Metadata"
      },
      {
        id: "CVE-2026-61702",
        title: "cups Root-side Banner File Disclosure"
      },
      {
        id: "CVE-2026-60122",
        title: "GPSd gpsprof Code Injection via SKY.satellites used Field"
      },
      {
        id: "CVE-2026-65601",
        title: "Traefik before 3.7.7 Namespace Confusion via HTTPRoute ExtensionRef"
      },
      {
        id: "CVE-2026-65602",
        title: "Traefik before 3.6.23 IngressRouteTCP ServersTransport Namespace Bypass"
      },
      {
        id: "CVE-2026-77395",
        title: "stargz remote snapshots RCE via image cache poisoning"
      },
      {
        id: "CVE-2023-39536",
        title: "IEI PUZZLE BIOS - AMI Ofbd SWSMI span validation"
      },
      {
        id: "CVE-2026-103971",
        title: "libgit2 workdir apply symlink escape to hook execution"
      }
    ]
  }
} as const satisfies EntropicConfig;
