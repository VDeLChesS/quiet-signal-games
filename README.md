# Quiet Signal Games website

Plain HTML, CSS and JavaScript. Nothing to install or build. Open `index.html` in a browser to see it.

| I want to change | File |
| --- | --- |
| Projects: text, status, links, screenshots | `js/projects.js` |
| Homepage intro, about text, email address | `index.html` (search for `EDIT`) |
| Donation link | `SUPPORT_LINK` in `js/projects.js` |
| Colours | top of `css/style.css` |
| Privacy policies | `privacy/` |

## Add a project

1. Make a folder such as `images/my-game/` and put your screenshots in it (PNG, JPG or WebP).
2. In `js/projects.js`, add this block inside `PROJECTS = [ ... ]`, with a comma between blocks:

```js
{
  id: "my-game",
  name: "My Game",
  type: "Game",
  status: "development",
  tagline: "One short line for the card.",
  color: "#2b7f9b",
  screenshots: [
    { src: "images/my-game/1.png", alt: "What the picture shows" }
  ],
  description: "Two or three sentences.",
  features: ["First feature", "Second feature"],
  gameplay: "How it plays.",
  updates: [{ date: "2027-01-15", text: "First playable version." }],
  links: {}
}
```

## Change the screenshots

For landscape screenshots, also add `wide: true` to the project. Put the images in the project's folder and list them, first one first:

```js
screenshots: [
  { src: "images/my-game/1.png", alt: "What the picture shows" },
  { src: "images/my-game/2.png", alt: "What the picture shows" }
]
```

## Release a project

Change two lines. The button appears by itself:

```js
status: "live",
links: { play: "https://play.google.com/store/apps/details?id=YOUR.PACKAGE.NAME" }
```

## Add a privacy policy

Copy `privacy/template.html` to `privacy/my-game.html`, edit every highlighted part, remove the
`noindex` line, then add `privacy: "privacy/my-game.html"` to the project. It is linked in the footer.

## Turn on the donation button

Paste the address of your donation page in `js/projects.js`. The button and the menu link appear by themselves:

```js
const SUPPORT_LINK = "https://ko-fi.com/YOUR-NAME";
```

## Publish for free with GitHub Pages

1. Create a free GitHub organization called `quietsignalgames` (if the name is available) and in it
   a **public** repository called `quietsignalgames.github.io`.
2. Upload everything in this folder, with `index.html` at the top level.
3. In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
4. After a few minutes the site is at `https://quietsignalgames.github.io`.

Under your own account it works too: the address is then `https://YOUR-NAME.github.io/REPOSITORY-NAME/`.

The fonts in `fonts/` are open source; their licences are next to them.
