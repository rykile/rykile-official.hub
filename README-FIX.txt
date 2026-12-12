# RYK!LE page status fix

## Add
- `system/page-switch.js`

## Replace
- `hidden.html`

## Update the script include in each page
Root `index.html`:
```html
<script src="system/page-switch.js" defer></script>
```

Nested pages `pages/artist/artist.html` and `pages/thought/thought.html`:
```html
<script src="../../system/page-switch.js" defer></script>
```

Remove the old `/js/page-switch.js` include.

## Configuration
Keep `system/page-visibility.js`. Set a section to `false` to show the replacement screen at that page's same URL:
```js
artist: false,
thought: true,
blog: true,
projects: true,
```

## Important
This is a client-side presentation switch, not access control. Disabled page content is still delivered in the HTML/JS. Do not deploy confidential/unreleased material that must remain private.
