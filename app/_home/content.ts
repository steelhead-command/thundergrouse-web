// Single source of truth for every word and link the home page shows.
// Studio copy is the live site's copy (main @ 9f02a84), with only the
// wrong facts fixed. WaterFlow facts come from its App Store listing
// (checked 2026-10-22). Do not add claims that are not in this file.

import waterflowIcon from "@/public/apps/waterflow/icon-1024.jpg";
import shotWidget from "@/public/apps/waterflow/screenshots/01-widget.jpg";
import shotByState from "@/public/apps/waterflow/screenshots/02-by-state.jpg";
import shotFavorites from "@/public/apps/waterflow/screenshots/03-favorites.jpg";
import shotDetail from "@/public/apps/waterflow/screenshots/04-station-detail.jpg";
import shotDetailDark from "@/public/apps/waterflow/screenshots/05-station-detail-dark.jpg";
import shotMap from "@/public/apps/waterflow/screenshots/06-map.jpg";
import fungiForageIcon from "@/public/apps/fungi-forage/icon-1024.jpg";
import ffStart from "@/public/apps/fungi-forage/screenshots/01-start.jpg";
import ffName from "@/public/apps/fungi-forage/screenshots/03-name-it.jpg";
import ffLookAlikes from "@/public/apps/fungi-forage/screenshots/04-look-alikes.jpg";
import ffFieldbook from "@/public/apps/fungi-forage/screenshots/05-fieldbook.jpg";
import rtcTile from "@/public/work/root-tip-colour/icon.png";
import rtcCheck from "@/public/work/root-tip-colour/01-check.jpg";
import rtcColours from "@/public/work/root-tip-colour/02-colours.jpg";
import rtcOneTip from "@/public/work/root-tip-colour/03-one-tip.jpg";
import rtcColourMap from "@/public/work/root-tip-colour/04-colour-map.jpg";
import mtTile from "@/public/work/masters-thesis/icon.png";
import mtWeek from "@/public/work/masters-thesis/01-week.jpg";
import mtSources from "@/public/work/masters-thesis/02-sources.jpg";
import filmTile from "@/public/work/forest-floor/tile.jpg";
import film1 from "@/public/work/forest-floor/01.jpg";
import film2 from "@/public/work/forest-floor/02.jpg";
import film3 from "@/public/work/forest-floor/03.jpg";
import film4 from "@/public/work/forest-floor/04.jpg";

export const studio = {
  name: "Thundergrouse",
  legalName: "Thundergrouse LLC",
  tagline: "iOS Apps Crafted in the Pacific Northwest",
  intro: "We build thoughtful, beautifully designed apps for iPhone and iPad.",
  location: "Woodland, Washington",
  about: {
    heading: "About Us",
    who: {
      heading: "Who We Are",
      body:
        "Thundergrouse is a two-person studio founded by brothers Luke and John Stanley. " +
        "Based in Washington State, we create iOS applications that respect your time and attention.",
    },
    philosophy: {
      heading: "Our Philosophy",
      body:
        "We believe apps should enhance your life, not consume it. " +
        "Every feature we build is intentional, every interaction considered. " +
        "Quality over quantity, always.",
    },
  },
  openSource: {
    heading: "Open Source",
    body: "Check out our work on GitHub. We believe in building in the open.",
    links: [
      { label: "@Steelhead-Command", href: "https://github.com/Steelhead-Command" },
      { label: "@ChocolateGrouse", href: "https://github.com/ChocolateGrouse" },
    ],
  },
  copyright: "© 2026 Thundergrouse LLC. All rights reserved.",
} as const;

export const waterflow = {
  kind: "utility" as const,
  // App Store name. Use "WaterFlow" for short, as the listing itself does.
  name: "USGS WaterFlow",
  shortName: "WaterFlow",
  status: "Available on the App Store",
  // Opening line of the App Store description, verbatim.
  summary:
    "WaterFlow turns every USGS streamgauge in the country into a pocket-sized field guide for moving water.",
  // The App Store description's own words, minus its parentheses and "no middleman".
  detail:
    "Real-time flow rates in cubic feet per second, gauge height, water temperature and the local NOAA forecast, drawn straight from the official sources.",
  facts: [
    { label: "Price", value: "Free" },
    { label: "Category", value: "Weather" },
    { label: "Devices", value: "iPhone and iPad" },
    { label: "Requires", value: "iOS 17 or later" },
  ],
  // Every feature named in the App Store listing, in the listing's order.
  features: [
    {
      name: "Home Screen widget",
      body: "Live flows for the gauges you watch, each with a seven-day sparkline. Small, Medium and Large sizes, plus Lock Screen widgets.",
    },
    {
      name: "By State",
      body: "Pick a state and see every active gauge in it, sorted by flow, name or distance.",
    },
    {
      name: "Nearby",
      body: "Find every gauge within a radius you choose.",
    },
    {
      name: "Favorites",
      body: "Save the gauges you watch most, each with its current flow and the last seven days.",
    },
    {
      name: "Map",
      body: "Every USGS gauge in the country on one map.",
    },
    {
      name: "Station Detail",
      body: "Flow in cubic feet per second, gauge height, water temperature and the NOAA forecast, with charts for the last seven days.",
    },
    {
      name: "Flow Alerts",
      body: "Set a low or high flow threshold on any gauge and get a notification when the river crosses it.",
    },
  ],
  // Shown first, in this order. The rest sit under "More features"; on phone the wide ones move there too.
  keyFeatures: ["Home Screen widget", "Map", "Station Detail", "Flow Alerts"],
  wideFeatures: ["Map", "Flow Alerts"],
  // From the listing's privacy section and data note. Show the note wherever USGS or NOAA data is mentioned.
  smallPrint: [
    "WaterFlow doesn't track you. No analytics, no advertising, no third-party SDKs.",
    "Data from the U.S. Geological Survey and the National Weather Service. WaterFlow is not affiliated with either agency.",
  ],
  links: {
    appStore: {
      label: "View on the App Store",
      href: "https://apps.apple.com/us/app/usgs-waterflow/id6759414459",
    },
    support: {
      label: "Support",
      href: "https://steelhead-command.github.io/waterflow-support/",
    },
    privacy: {
      label: "Privacy Policy",
      href: "https://steelhead-command.github.io/waterflow-support/privacy.html",
    },
  },
  icon: { src: waterflowIcon, alt: "USGS WaterFlow app icon" },
  // Real App Store screenshots, 1287 x 2796. Status bars are part of the image.
  screenshots: [
    { key: "widget", src: shotWidget, caption: "Home Screen widget", alt: "WaterFlow widget on an iPhone Home Screen showing live flows for two Columbia River gauges" },
    { key: "favorites", src: shotFavorites, caption: "Favorites", alt: "Favorites screen with the current flow and a seven-day sparkline for two gauges" },
    { key: "detail", src: shotDetail, caption: "Station Detail", alt: "Station detail for the Columbia River at Vancouver, Washington, with a seven-day flow history chart" },
    { key: "detailDark", src: shotDetailDark, caption: "Station Detail, dark mode", alt: "Station detail in dark mode with a seven-day flow history chart" },
    { key: "byState", src: shotByState, caption: "By State", alt: "List of Washington gauges sorted by flow" },
    { key: "map", src: shotMap, caption: "Map", alt: "Map of USGS gauges across Washington and Oregon" },
  ],
} as const;

export const fungiForage = {
  kind: "game" as const,
  name: "Fungi Forage",
  shortName: "Fungi Forage",
  // Not on the App Store yet. When it is: change the status and add links.appStore, support and privacy.
  status: "In development",
  summary:
    "A two-minute mushroom hunt in the forests of Oregon. Find one, pull it free, then say what it is.",
  detail:
    "The mushrooms are real Pacific Northwest kinds, look-alikes included. Get a name wrong and the game shows you the mark that tells the two apart.",
  // From the game itself (version 13, commit 2408dd2f6, 2026-12-30). No price has been decided, so none is shown.
  facts: [
    { label: "Category", value: "Simulation game" },
    { label: "Mushrooms", value: "6 kinds in 2 forests" },
    { label: "Devices", value: "iPhone" },
    { label: "Requires", value: "iOS 27 or later" },
  ],
  // The rules as the game's own FAQ states them.
  features: [
    {
      name: "The hunt",
      body: "You get two minutes. Look around the forest, spot a mushroom and tap it to go in close.",
    },
    {
      name: "The pull",
      body: "Press on it and drag until it comes free. Let go too soon and it springs back.",
    },
    {
      name: "Name it",
      body: "Four names come up. Pick one. Three right in a row score double, six in a row triple.",
    },
    {
      name: "Look-alikes",
      body: "A wrong name costs one of your three caps. A card shows the true name, with both undersides next to each other.",
    },
    {
      name: "Fieldbook",
      body: "Every kind you name gets a page: a portrait, where it grows, its spore print and how to tell it.",
    },
    {
      name: "Expedition",
      body: "Start with seven seconds. Each mushroom you pick adds seven more.",
    },
  ],
  keyFeatures: ["The hunt", "Name it", "Look-alikes", "Fieldbook"],
  wideFeatures: ["Look-alikes", "Fieldbook"],
  smallPrint: [
    "Fungi Forage collects no data about you. Your progress stays on your phone.",
    "A game, not a field guide. Never eat a mushroom named from a game.",
  ],
  icon: {
    src: fungiForageIcon,
    alt: "Fungi Forage app icon: a honey mushroom inside a red map pin",
  },
  // One unbroken take of the game, recorded on 2026-12-30: two finds named right, one named wrong.
  demo: { href: "#fungi-forage-demo", label: "Watch a 45-second hunt" },
  film: {
    id: "fungi-forage-demo",
    src: "/apps/fungi-forage/demo/hunt-45s.mp4",
    poster: "/apps/fungi-forage/demo/cover.jpg",
    width: 600,
    height: 1304,
    caption: "Play a 45-second hunt",
  },
  // Real screens from version 13 on an iPhone 17 Pro simulator, 1206 x 2622.
  screenshots: [
    { key: "start", src: ffStart, caption: "Start", alt: "Fungi Forage start screen: a forest map with a red pin, a Play button in a magnifying glass, and the Fieldbook, Expedition and Shop below" },
    { key: "name", src: ffName, caption: "Name it", alt: "A picked golden mushroom above a notebook page asking What do you think it is, with four names" },
    { key: "lookAlikes", src: ffLookAlikes, caption: "Look-alikes", alt: "Lesson card comparing the underside of a Pacific golden chanterelle with that of a false chanterelle" },
    { key: "fieldbook", src: ffFieldbook, caption: "Fieldbook", alt: "Fieldbook page for the Pacific golden chanterelle, with where it grows and its spore print" },
  ],
} as const;

// Everything the studio makes, in display order. New apps and games go here.
export const products = [waterflow, fungiForage] as const;

// ---------- Luke's portfolio: work beyond the studio's apps ----------
// Keep out: thesis results, supervisors, home address, student number, journal pages.

export const work = {
  heading: "Science, film and sound",
  lede: "More work by Luke Stanley, a master's student at the University of Oslo who studies the fungi that live on tree roots.",
} as const;

export const rootTipColour = {
  id: "root-tip-colour",
  name: "Root Tip Colour",
  status: "Trial version",
  tile: { type: "image" as const, src: rtcTile, alt: "Root Tip Colour app icon: a root under the microscope with tips of six colours, one of them outlined" },
  summary:
    "A Mac app that measures the colour of ectomycorrhizal root tips, the places where fungus and tree root meet, from microscope photos.",
  detail:
    "You check every outline. Every number can be traced back to the pixels it came from. The app sorts by colour and leaves naming the types to the scientist.",
  facts: [
    { label: "Made for", value: "Luke's MSc thesis" },
    { label: "Devices", value: "Mac, works offline" },
    { label: "Measures", value: "Colour in L*a*b*" },
    { label: "Exports", value: "Spreadsheet and charts" },
  ],
  shotShape: "wide" as const,
  screenshots: [
    { key: "check", src: rtcCheck, caption: "Check each outline", alt: "Microscope photo of a root with fourteen outlined tips, and a list of their measured colours" },
    { key: "colours", src: rtcColours, caption: "Darkest to lightest", alt: "Root tips sorted from darkest to lightest, each with its photo and measured colour" },
    { key: "oneTip", src: rtcOneTip, caption: "How sure is this number?", alt: "One root tip up close, beside a copy showing which pixels were counted" },
    { key: "colourMap", src: rtcColourMap, caption: "Colour map", alt: "Chart with each checked tip as a dot in its own colour, from green to red and blue to yellow" },
  ],
  smallPrint: ["Screens show trial photos, not thesis data."],
} as const;

export const mastersThesis = {
  id: "masters-thesis",
  name: "Masters Thesis",
  status: "Version 1.6",
  tile: { type: "image" as const, src: mtTile, alt: "Masters Thesis app icon: an open book with roots growing from its spine" },
  summary:
    "A dashboard that keeps a whole master's thesis in one window: the week's plan, the reading, the notes and the drafts.",
  detail:
    "Built around speaking instead of typing. Notes can be dictated, papers can be read aloud, and it keeps a log of how AI was used.",
  facts: [
    { label: "Made for", value: "Luke's MSc thesis" },
    { label: "Devices", value: "Mac" },
    { label: "Reading list", value: "74 checked papers" },
    { label: "Reader", value: "Highlights, read-aloud" },
  ],
  shotShape: "wide" as const,
  screenshots: [
    { key: "week", src: mtWeek, caption: "This week", alt: "The week's thesis tasks, each marked read, dictate or do" },
    { key: "sources", src: mtSources, caption: "Reading list", alt: "Reading list with each paper's reference and the reason to read it" },
  ],
} as const;

export const forestFloor = {
  id: "under-the-forest-floor",
  name: "Under the Forest Floor",
  status: "Finished film",
  tile: { type: "image" as const, src: filmTile, alt: "" },
  summary:
    "A two-minute film that follows a mushroom down through the moss to its threads in the soil and the root tips they live on.",
  detail:
    "Every plant, thread and root is a 3D model, lit and filmed in Blender. It was made for Luke's talk at the EBE Student Conference in Oslo, October 2026.",
  facts: [
    { label: "Length", value: "2 minutes, silent" },
    { label: "Made in", value: "Blender" },
    { label: "Frames", value: "2,935" },
    { label: "Shows", value: "Ectomycorrhiza" },
  ],
  film: { src: "/work/forest-floor/film.mp4", poster: "/work/forest-floor/film-cover.jpg", width: 540, height: 960, caption: "Play the film" },
  shotShape: "phone" as const,
  screenshots: [
    { key: "moss", src: film1, caption: "The forest floor", alt: "3D render of a yellow mushroom in moss beside a young spruce" },
    { key: "threads", src: film2, caption: "Threads in the soil", alt: "3D render of white fungal threads spreading through dark soil to a root tip" },
    { key: "tips", src: film3, caption: "Root tips", alt: "3D render of yellow, white and black root tips on one root" },
    { key: "whole", src: film4, caption: "Above and below", alt: "3D render of a spruce and two mushrooms above a cut through the soil and its roots" },
  ],
} as const;

// Purpose and method from the project's own mission text; the clip is a real recording (8 July 2026).
export const projectRaven = {
  id: "project-raven",
  name: "Project Raven",
  status: "Field recording",
  summary: "Wild birds of the Pacific Northwest, recorded where they live and turned into something you can see.",
  parts: [
    {
      name: "The purpose",
      body: "People in big cities rarely hear a forest. Raven is meant to bring it to them, free: a real place, a real bird and a quiet moment in the day.",
    },
    {
      name: "How it works",
      body: "A four-channel microphone records the sound from every side. Software suggests which bird is calling and from which direction, and says so when it is not sure.",
    },
    {
      name: "The rule",
      body: "Nothing is made up. Every name, direction and number comes from the recording itself.",
    },
  ],
  film: {
    src: "/work/raven/osprey.mp4",
    poster: "/work/raven/osprey-cover.jpg",
    width: 810,
    height: 930,
    label: "An osprey calling on the Lewis River, drawn as a ring of sound with a dot where the call came from",
    caption: "An osprey on the Lewis River, Washington. The dot shows where the call came from. Turn the sound on to hear it.",
  },
} as const;
