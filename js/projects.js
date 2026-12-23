/*
  YOUR PROJECTS. This is the only file you edit to add, change or remove a game.

  id           Short name for the link: lowercase letters, numbers and hyphens.
               yoursite/#rootbound opens that project directly.
               Do not use "top", "projects", "about" or "support".
  type         "Game" or "App". Shown as a label on the card and in the pop-up.
  status       "live", "testing" or "development".
  color        Background colour behind the screenshots.
  screenshots  The first one is shown on the card.
  wide         Set to true when the screenshots are landscape.
  links        play = Google Play page, web = browser version.
               Buttons appear ONLY when status is "live".
  privacy      Optional. Page with the privacy policy, listed in the footer.
  updates      Optional. Newest first.
  sample       Marks placeholder data. Leave it out of your real projects.
*/
// Your donation page, for example "https://ko-fi.com/YOUR-NAME".
// While this is empty, the donation button and its menu link stay hidden.
const SUPPORT_LINK = "";

const PROJECTS = [
  {
    id: "rootbound",
    name: "Rootbound",
    type: "Game",
    status: "testing",
    tagline: "Someone else is on your home network.",
    color: "#14202b",
    wide: true,
    screenshots: [
      { src: "images/rootbound/bedroom.webp", alt: "A dark pixel-art bedroom at 03:17, lit by a computer screen" },
      { src: "images/rootbound/street.webp", alt: "The main street of Greywood with small shops" },
      { src: "images/rootbound/terminal.webp", alt: "The home terminal listing devices on the network, one marked Alert" },
      { src: "images/rootbound/talk.webp", alt: "Talking to Clara, with four questions to choose from" },
      { src: "images/rootbound/night.webp", alt: "Walking through a quiet neighbourhood at night" }
    ],
    description: "You wake up at night and your bedroom door is locked by its own smart controller. Someone got into the house through its network. Find out who, how, and whether you are the only one in this pixel-art mystery set in the small town of Greywood.",
    features: [
      "A town with seven districts and 32 named residents",
      "13 fictional exploits to learn, each with a note on how it works in the real world",
      "11 side stories, plus minigames and repeatable jobs",
      "Several ways past many locks: technical, social or by insight",
      "Touch controls made for playing in landscape"
    ],
    gameplay: "Explore the house and the town, talk to people and connect to the devices around you. Scan networks, solve device puzzles and collect evidence, then use it to answer the questions of the case. Clues can be found in any order, and wrong answers give you a hint instead of ending the game.",
    updates: [
      { date: "2026-12-20", text: "Added the Greywood Fund, something to do with your credits after the main story." }
    ],
    links: {}
  },
  {
    id: "proxyswap",
    name: "ProxySwap",
    type: "App",
    status: "development",
    tagline: "Swap things with people in Vienna, no money involved.",
    color: "#4a35c9",
    screenshots: [
      { src: "images/proxyswap/home.webp", alt: "Home screen with suggested items to swap" },
      { src: "images/proxyswap/matches.webp", alt: "Items that match your wanted list" },
      { src: "images/proxyswap/profile.webp", alt: "A profile with an illustrated cat avatar, rating and badges" },
      { src: "images/proxyswap/items.webp", alt: "Your own listed items" }
    ],
    description: "List what you can give away, say what you are looking for, and find people nearby where both sides fit. Then agree on the swap in the chat and meet in a public place. ProxySwap starts in Vienna, for people aged 18 or older. Android comes first, with a web version alongside it.",
    features: [
      "Listings and wishes in a few steps",
      "Matches, with people who also want something of yours shown first",
      "An illustrated map of Vienna's districts in the Android app",
      "Chat, step-by-step swaps and meeting points",
      "Ratings and badges for reliable swappers",
      "Never asks for your exact location: others see at most the district you chose",
      "In German and English"
    ],
    gameplay: "Add an item and what you would like in return. When you find a match, propose a trade. The other person can accept, decline or make a counteroffer. After you have met and swapped, you both confirm it and rate each other.",
    updates: [
      { date: "2026-11-10", text: "Built a demo version with simulated people for trying out the app." }
    ],
    links: {}
  },
  {
    id: "bureaucracy-companion",
    name: "Bureaucracy Companion",
    type: "App",
    status: "development",
    tagline: "Step-by-step guidance through Austrian bureaucracy.",
    color: "#1c56a8",
    screenshots: [
      { src: "images/bureaucracy-companion/start.webp", alt: "Start screen with a list of official processes in Austria" },
      { src: "images/bureaucracy-companion/guide.webp", alt: "Guide for the residence registration with documents and questions" },
      { src: "images/bureaucracy-companion/documents.webp", alt: "List of documents to gather before you start" },
      { src: "images/bureaucracy-companion/calendar.webp", alt: "Calendar with a deadline marked" }
    ],
    description: "Moving to Austria means registrations, permits and deadlines, often in a language you do not speak yet. Bureaucracy Companion turns each process into clear steps and shows the documents you need, from the Meldezettel to health insurance. It is an independent app, is not affiliated with any authority and does not give legal advice.",
    features: [
      "Checklists for registration, permits, insurance, banking, studies and more",
      "Deadlines in a calendar, with reminders",
      "A map of offices with opening hours and contact details",
      "Store your documents with each step",
      "An AI assistant for questions about a step",
      "Create your own checklists",
      "Available in 12 languages"
    ],
    gameplay: "Pick a process and answer a few questions, such as whether you are an EU citizen. The app then shows the steps that apply to you. Tick them off, add your documents and keep an eye on the deadline.",
    updates: [],
    links: {}
  }
];
