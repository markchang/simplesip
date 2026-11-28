# Simple Sips website

Static site for the Simple Sips iPhone app, served by GitHub Pages at
https://markchang.net/simplesip/

- `/` landing page
- `/privacy/` privacy policy (linked from App Store Connect and the app)
- `/support/` support page (linked from App Store Connect and the app)

The support email is never written in the HTML: `assets/contact.js` builds
it on click from a reversed string, to keep it away from spam scrapers.

Questions and bug reports: [open an issue](https://github.com/markchang/simplesip/issues).
