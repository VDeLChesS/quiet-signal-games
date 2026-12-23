/*
  YOUR PROJECTS. This is the only file you edit to add, change or remove a game.

  id           Short name for the link: lowercase letters, numbers and hyphens.
               yoursite/#lantern-drift opens that project directly.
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
    id: "lantern-drift",
    name: "Lantern Drift",
    type: "Game",
    status: "live",
    sample: true,
    tagline: "Guide a paper lantern through the night wind.",
    color: "#5b4a78",
    screenshots: [
      { src: "images/lantern-drift/1.svg", alt: "A glowing lantern floating between clouds" },
      { src: "images/lantern-drift/2.svg", alt: "The lantern passing over a mountain range" },
      { src: "images/lantern-drift/3.svg", alt: "Several lanterns rising together" }
    ],
    description: "A calm one-finger game about keeping a small light in the air. Each night brings a new wind and a new valley to cross.",
    features: ["One-finger controls", "Plays offline", "No ads"],
    gameplay: "Hold to rise and let go to sink. Catch warm air to keep the flame burning, and avoid the rain clouds.",
    updates: [
      { date: "2026-12-01", text: "Released on Google Play." },
      { date: "2026-10-14", text: "Added the mountain valley." }
    ],
    links: { play: "https://play.google.com/store/apps" },
    privacy: "privacy/template.html"
  },
  {
    id: "tile-orchard",
    name: "Tile Orchard",
    type: "Game",
    status: "live",
    sample: true,
    tagline: "A fruit-matching puzzle for short breaks.",
    color: "#2f7a5c",
    screenshots: [
      { src: "images/tile-orchard/1.svg", alt: "A grid of fruit tiles" },
      { src: "images/tile-orchard/2.svg", alt: "A row of matching fruit tiles highlighted" },
      { src: "images/tile-orchard/3.svg", alt: "A nearly cleared grid" }
    ],
    description: "Slide rows of fruit until they line up, then harvest them. There is no timer, so you can stop and come back whenever you like.",
    features: ["Hand-made levels", "No timer", "Runs in the browser"],
    gameplay: "Drag a row or column to shift it. Match three or more of the same fruit to clear them and fill the basket.",
    updates: [{ date: "2026-11-08", text: "Browser version is online." }],
    links: { web: "https://example.com" }
  },
  {
    id: "tiny-harbour",
    name: "Tiny Harbour",
    type: "Game",
    status: "testing",
    sample: true,
    tagline: "Bring every boat home before dark.",
    color: "#2b7f9b",
    screenshots: [
      { src: "images/tiny-harbour/1.svg", alt: "A sailing boat near a lighthouse" },
      { src: "images/tiny-harbour/2.svg", alt: "Three boats on the evening water" },
      { src: "images/tiny-harbour/3.svg", alt: "A boat at night in the lighthouse beam" }
    ],
    description: "Draw routes for little boats and get them all safely to the pier. It is being tested with a small group of players.",
    features: ["Draw-a-line controls", "Day and night levels", "Plays offline"],
    gameplay: "Draw a path from each boat to the pier. Boats move at different speeds, so plan ahead to stop them from meeting.",
    updates: [{ date: "2026-12-10", text: "Closed testing has started." }],
    links: {}
  },
  {
    id: "pocket-tally",
    name: "Pocket Tally",
    type: "App",
    status: "development",
    sample: true,
    tagline: "Count anything with one tap.",
    color: "#b5533f",
    screenshots: [
      { src: "images/pocket-tally/1.svg", alt: "A large counter showing 12" },
      { src: "images/pocket-tally/2.svg", alt: "A list of three counters" },
      { src: "images/pocket-tally/3.svg", alt: "A bar chart of one week of counts" }
    ],
    description: "A simple counter for laps, books, birds or cups of coffee. Everything stays on your phone.",
    features: ["As many counters as you need", "Weekly overview", "No account"],
    gameplay: "",
    updates: [],
    links: {}
  }
];
