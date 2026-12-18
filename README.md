# Anjima & Mathew — Wedding Invitation

A cinematic, responsive wedding invitation website prepared for GitHub Pages.

## What's included

```text
Anjima-Mathew-Wedding-GitHub/
├── index.html             # Website content and event details
├── style.css              # Cinematic design, responsive layouts and animations
├── script.js              # Opening video, guest links, reveal effects and countdowns
├── .nojekyll              # Tells GitHub Pages to serve files as-is
├── README.md              # Setup and editing guide
└── assets/
    ├── intro.mp4          # 5.5-second opening clip taken from your supplied video
    ├── hero-poster.jpg    # Still image extracted from your supplied video
    └── og-image.jpg       # Preview image for supported link previews
```

## Preview on your computer

1. Download and extract the ZIP file.
2. Keep `index.html`, `style.css`, `script.js`, and the `assets` folder together.
3. Double-click `index.html` to open it in a browser, or open the folder in Visual Studio Code and use the Live Server extension.
4. The first screen plays the supplied opening clip. If autoplay is blocked, select **Enter invitation**.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new repository, for example `anjima-mathew-wedding`.
2. Choose **Public** if you want to use GitHub Pages on a free GitHub account.
3. Upload the *contents* of this project folder (not the outer folder itself). `index.html` must be at the repository's top level.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then save.
7. Wait for GitHub Pages to publish. Your website address will look like `https://YOUR-USERNAME.github.io/anjima-mathew-wedding/`.
8. Open that address on a phone and laptop to test it.

GitHub Pages may take a few minutes to publish the first time.

## Personalised guest links

The site supports three invitation types using a URL parameter. Before sending links, edit the `invitations` object near the top of `script.js` and replace the demo codes with unique codes for your guest groups.

```js
const invitations = {
  "ENGAGEMENT-DEMO": { guest: "", events: ["engagement"] },
  "WEDDING-DEMO": { guest: "", events: ["wedding"] },
  "BOTH-DEMO": { guest: "", events: ["engagement", "wedding"] }
};
```

Example links (replace the demo codes with your own):

- Engagement only: `https://YOUR-USERNAME.github.io/anjima-mathew-wedding/?invite=ENGAGEMENT-DEMO`
- Wedding only: `https://YOUR-USERNAME.github.io/anjima-mathew-wedding/?invite=WEDDING-DEMO`
- Both events: `https://YOUR-USERNAME.github.io/anjima-mathew-wedding/?invite=BOTH-DEMO`

You can add a guest or household greeting by entering a name in the `guest` field, for example `guest: "The Thomas Family"`.

**Important:** This is a static front-end invitation filter, not secure access control. The codes and event configuration are visible in the website's JavaScript. It is useful for showing the correct event details and avoiding invitation confusion, but it should not be used to protect confidential information. A link without a code opens preview mode and shows both events. An invalid code displays a link-not-found message.

## Editing details

- **Names, parents, welcome message, dates, times, venue names and maps:** edit `index.html`.
- **Colours, typography, spacing and animation speed:** edit `style.css`.
- **Guest invitation codes and countdown behaviour:** edit `script.js`.
- **Opening video:** replace `assets/intro.mp4` with your own MP4, keeping the same filename. For best browser compatibility, use H.264 MP4, portrait 9:16, muted/no audio, and keep it reasonably compressed.
- **Hero image:** replace `assets/hero-poster.jpg` with a suitable JPG image, keeping the same filename. `assets/og-image.jpg` is used for social link previews.

## Event information currently entered

### Engagement
- Date: December 28, 2026
- Engagement time: 11:30 PM (India Standard Time)
- Reception time: 11:30 PM, as originally provided
- Venue: St. Joseph's Church, Neriamangalam
- The Google Maps embed uses the exact engagement iframe supplied.

### Wedding
- Date: January 7, 2027
- Ceremony: 10:00 AM (India Standard Time)
- Reception: around 12:00 PM
- Ceremony venue: Martha Mariyam Cathedral Valiyapally, Kothamangalam
- Reception venue: Church Parish Hall
- The Google Maps embed uses the exact wedding iframe supplied.

The engagement ceremony and reception are both currently shown at 11:30 PM because that is the time information provided. If the reception has a different time, change the reception card in `index.html` before publishing.

## Notes

- Countdown timers use India Standard Time (`+05:30`).
- Google Maps embeds require an internet connection.
- Google Fonts are loaded online; system serif/sans-serif fallbacks are included.
- The website respects the visitor's reduced-motion accessibility setting.
- The supplied opening clip is included; the original full-length reference video is not included because the trimmed opening clip is the part used by the website.
