---
id: cross-stitch-saga-pattern
name: "Cross Stitch Saga pattern (SAGA)"
also_known_as: ["SAGA", "XPUB"]
kinds: ["vector"]
extensions: ["saga", "css", "sp", "xpub"]
mime_types: []
platforms: ["iOS"]
developers: ["Irina Kopylova"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Cross Stitch Saga pattern (SAGA)

A cross stitch chart for Cross Stitch Saga, an app for reading a chart on a phone and marking the stitches made. Designers and makers of kits give their charts out in it.

## How to recognise it

By PinCushion's notes, a `.saga` file is a plain ZIP file. Nothing is known of the start of the other two.

## Versions and variants

| Ending | What it is |
|---|---|
| `.saga` | a chart |
| `.css` | a chart too. The app's page names the program "CSSaga Chart Encrypter" beside it |
| `.sp` | the progress made, without the chart |
| `.xpub` | a part inside the `.saga` files that designers give out |

## What opens it

| Program | What it does |
|---|---|
| [Cross Stitch Saga](https://apps.apple.com/us/app/cross-stitch-saga/id1440279996) (iPhone, iPad) | reads `.saga` and `.css` |
| [Crosstela](https://crosstela.com/handbook/formats/) (iPhone, iPad, Mac) | reads `.saga`, `.css` and `.sp`, with the progress |
| [PinCushion](https://github.com/ianfhunter/pincushion) | keeps the file. It converts only files that have a readable OXS or XML chart inside |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PinCushion: notes on pattern files](https://github.com/ianfhunter/pincushion/blob/41be030e80487beef8272f1f66dc15632e943485/docs/ECOSYSTEM.md): one line. Some commits of this project are marked as written with an AI tool.

One search found no other description.

## Samples

None recorded yet.

## Original software

- [Cross Stitch Saga](https://apps.apple.com/us/app/cross-stitch-saga/id1440279996) in the App Store

## Related formats

- [Open Cross Stitch](../o/open-cross-stitch.md) and [Pattern Maker](../p/pattern-maker-xsd.md): charts of other programs that the app also reads
- [Cross Stitch Paradise chart](../c/cross-stitch-paradise-dize.md): another one it reads

## Technical specification

Only a little is known, from PinCushion's notes. The ZIP file isn't locked. The files that designers give out hold a TrueType font with the symbols and one or more `.xpub` members written in Base64. What the decoded bytes mean isn't known.

## Open questions and notes

- `.css` here has nothing to do with style sheets for web pages.

## Sources

- Date: no source
- [App Store: Cross Stitch Saga](https://apps.apple.com/us/app/cross-stitch-saga/id1440279996)
- [Crosstela: files it opens](https://crosstela.com/handbook/formats/)
- [PinCushion: notes on pattern files](https://github.com/ianfhunter/pincushion/blob/41be030e80487beef8272f1f66dc15632e943485/docs/ECOSYSTEM.md)
