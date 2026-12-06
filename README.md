# League API Sandbox

A collection of small tools and experiments built on the [Riot Games API](https://developer.riotgames.com/) for League of Legends. Plain HTML, CSS and JavaScript, with no build step: open `index.html` in a browser.

## Layout

| Path | Contents |
| --- | --- |
| `index.html` | The hub page that lists every feature |
| `style.css` | Styles for the hub page |
| `features.js` | The list of features shown on the hub (`FEATURES`) |
| `features/<id>/` | One folder per feature, each with its own `index.html` |

## Adding a feature

1. Create `features/<id>/index.html` (plus any files it needs).
2. Add an entry to `FEATURES` in `features.js`: `id`, `name`, `description`, and `status` (`'live'` or `'in progress'`).

## API keys

Never commit a Riot API key. A key placed in a web page is visible to anyone who opens it, and the Riot API doesn't accept calls made straight from a browser anyway, so features that need live data will need a small server or proxy to hold the key. Local key files (`.env`, `config.local.js`) are listed in `.gitignore`.

---

League API Sandbox isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
