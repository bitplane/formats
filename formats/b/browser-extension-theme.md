---
id: browser-extension-theme
name: "Browser theme (extension)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["xpi", "crx"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "specification"]
---

# Browser theme (extension)

The small theme of a web browser: a background picture for the head of the window and a list of colours. Firefox and Chrome use nearly the same form, an extension package whose manifest has the key `theme`.

## How to recognise it

A ZIP archive with the file `manifest.json` at the top. This JSON file has the key `theme`, with an object `images`, `colors`, `properties` or, for Chrome, `tints` in it.

A package for Chrome has a head before the ZIP data. It starts with `Cr24`.

## Versions and variants

- **Firefox**: the archive as it is, with the ending `xpi`. Since May 2019 it must be signed. Colours may be CSS strings. It knows several backgrounds at a time.
- **Chrome**: the archive behind a signed head. Colours are lists of numbers only, and `tints` can shift the colours of the built-in pictures.

## What opens it

| Program | What it does |
|---|---|
| [Chromium](https://github.com/chromium/chromium/blob/9767ee5740e7273d19612904d237288726665f51/chrome/browser/themes/browser_theme_pack.cc) (C++) | reads the `theme` part, loads the pictures and packs them into a cache of its own |
| Firefox | reads the `theme` part, as Mozilla's documentation describes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MDN, `theme` in manifest.json](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/theme)
- [Chrome for Developers, themes](https://developer.chrome.com/docs/extensions/develop/ui/themes)
- [Chromium, head of a CRX file](https://github.com/chromium/chromium/blob/9767ee5740e7273d19612904d237288726665f51/components/crx_file/crx3.proto)
- [Extension Workshop, package your extension](https://extensionworkshop.com/documentation/publish/package-your-extension/)

## Samples

None recorded yet.

## Original software

Firefox and Chrome.

## Related formats

- [Firefox complete theme](../f/firefox-complete-theme.md), the older and larger form
- [PNG](../p/png.md), [JPEG](../j/jpeg.md), [Scalable Vector Graphics](../s/scalable-vector-graphics.md)

## Technical specification

### Head of a CRX file

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `Cr24` |
| 4 | 4 | version, 3 today |
| 8 | 4 | N, length of the next part |
| 12 | N | public keys and signatures, as a protobuf message |
| 12 + N | rest | the ZIP archive |

Numbers are stored low byte first. Today's Chromium [refuses all versions but 3](https://github.com/chromium/chromium/blob/9767ee5740e7273d19612904d237288726665f51/components/crx_file/crx_verifier.cc).

### Parts of `theme`

| Key | Contents |
| --- | --- |
| `images` | name of a place in the window, and the path of a picture in the archive |
| `colors` | name of a place, and a colour |
| `tints` | Chrome only: name of a place, and a shift of hue, saturation and lightness |
| `properties` | how the pictures are placed |

Chrome passes over names that it doesn't know.

### Pictures in Firefox
`theme_frame` is the picture for the head of the window. It is fixed at the top right corner; what isn't covered gets the colour `frame`. Mozilla recommends a height of 200 pixels. `additional_backgrounds` is a list of further pictures, the first one on top. From Firefox 153 a list entry can also be a CSS gradient. Pictures may be JPEG, PNG, APNG, SVG or GIF; a GIF doesn't move.

Three lists in `properties` belong to `additional_backgrounds`, one value for each picture. If a list is too short, it starts again from its first value.

| Key | Values | If it is missing |
| --- | --- | --- |
| `additional_backgrounds_alignment` | a place such as `left top` or `center` | `right top` |
| `additional_backgrounds_tiling` | `no-repeat`, `repeat`, `repeat-x`, `repeat-y` | `no-repeat` |
| `additional_backgrounds_size` | as `background-size` in CSS | `auto` |

`backgrounds_area` chooses between the whole window and the bars at the top. `color_scheme` and `content_color_scheme` choose light or dark.

### Pictures in Chrome
Chrome loads PNG only. It puts `theme_frame` at the top left corner and repeats it if it is too small. The names it knows:

- `theme_frame`, `theme_frame_inactive`, `theme_frame_incognito`, `theme_frame_incognito_inactive`
- `theme_frame_overlay`, `theme_frame_overlay_inactive`
- `theme_toolbar`, `theme_button_background`, `theme_window_control_background`
- `theme_tab_background`, `theme_tab_background_inactive`, `theme_tab_background_incognito`, `theme_tab_background_incognito_inactive`
- `theme_ntp_background` and `theme_ntp_attribution`, for the page of a new tab

A picture can be given in several sizes, one for each scale of the screen. `properties` holds `ntp_background_alignment`, `ntp_background_repeat` and `ntp_logo_alternate`.

### Colours
In both browsers a colour can be a list of red, green and blue, for example `[255, 0, 0]`. Firefox takes CSS colours too; since version 59 it accepts both forms for every colour.

### Tints
Three numbers from 0 to 1. For the hue, 0 and 1 both mean red. For saturation and lightness, 0.5 changes nothing. Saturation 0 gives grey; lightness 0 gives black and 1 gives white. A value of -1 leaves that part as it is. The names are `buttons`, `frame`, `frame_inactive`, `frame_incognito`, `frame_incognito_inactive` and `background_tab`.

## Open questions and notes

- Chrome's own guide is from 2012 and sends the reader to the source code for the full list of names. The lists here come from that code, as it was in December 2026.
- Still to find: what other browsers built on Chromium accept

## Sources

- Date: no source
- [MDN, `theme` in manifest.json](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/theme)
- [Chrome for Developers, themes](https://developer.chrome.com/docs/extensions/develop/ui/themes)
- [Chromium, head of a CRX file](https://github.com/chromium/chromium/blob/9767ee5740e7273d19612904d237288726665f51/components/crx_file/crx3.proto)
- [Extension Workshop, package your extension](https://extensionworkshop.com/documentation/publish/package-your-extension/)
