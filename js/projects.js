/*
  YOUR PROJECTS. This is the only file you edit to add, change or remove a game.

  id           Short name for the link: lowercase letters, numbers and hyphens.
               yoursite/#rootbound opens that project directly.
               Do not use "top", "projects" or "about".
  status       "live", "testing" or "development".
  color        Background colour behind the screenshots.
  screenshots  The first one is shown on the card. Portrait and landscape both work.
  links        play = Google Play page, web = browser version.
               Buttons appear ONLY when status is "live".
  privacy      Optional. Page with the privacy policy, listed in the footer.
  updates      Optional. Newest first.
  sample       Marks placeholder data. Leave it out of your real projects.
*/
const PROJECTS = [
  {
    id: "rootbound",
    name: "Rootbound",
    type: "Game",
    status: "testing",
    tagline: "A mobile game, now with its first testers.",
    color: "#7a4a33",
    screenshots: [
      { src: "images/rootbound/cover.svg", alt: "Rootbound cover: a sprout with deep roots" }
    ],
    description: "Rootbound is a mobile game for Android. A small group of internal testers is playing it now, ahead of its release on Google Play.",
    features: [],
    gameplay: "",
    updates: [],
    links: {}
  },
  {
    id: "proxyswap",
    name: "ProxySwap",
    type: "App",
    status: "development",
    tagline: "List what you have, wish for what you want, and swap.",
    color: "#24758c",
    screenshots: [
      { src: "images/proxyswap/cover.svg", alt: "ProxySwap cover: two cards trading places" }
    ],
    description: "ProxySwap is an app for swapping things with other people. It is being built as a mobile app and a web app.",
    features: ["Listings for what you offer", "Wishes for what you are looking for", "Mobile app and web app"],
    gameplay: "",
    updates: [],
    links: {}
  },
  {
    id: "bureaucracy-companion",
    name: "Bureaucracy Companion",
    type: "App",
    status: "development",
    tagline: "Official paperwork, one clear step at a time.",
    color: "#5d5290",
    screenshots: [
      { src: "images/bureaucracy-companion/cover.svg", alt: "Bureaucracy Companion cover: a stamped form with a checklist" }
    ],
    description: "Bureaucracy Companion explains official processes step by step and shows which documents you need. It is being built as a mobile app and a web app.",
    features: ["Step-by-step guides", "Checklists of required documents", "Available in several languages"],
    gameplay: "",
    updates: [],
    links: {}
  }
];
