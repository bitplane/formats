---
id: realpix
name: "RealPix presentation"
also_known_as: ["RP"]
kinds: ["animation", "document, catalogue or container"]
extensions: ["rp"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS", "Unix"]
developers: ["RealNetworks"]
first_released: "<=1998"
date_basis: "sourced limit: the year given for the [guide of the first test version of RealSystem G2](https://archive.org/details/realpixccguideg2b1)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["MIME type"]
---

# RealPix presentation

A slide show for RealPlayer. The file is plain text and holds no pictures. It names the picture files and says when each one appears and with what effect. RealServer sends the pictures one after the other, so that they fit the speed of the line.

## How to recognise it

The text starts with the tag `<imfl>` and ends with `</imfl>`. The extension is `.rp`. A web page does not link to it directly, but to a SMIL or RAM file that names it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [RealPlayer 8](https://archive.org/details/RealPlayer8IntranetforWindows) | the original player. The guide says that a player older than RealPlayer G2 can't show the format |

## Documentation

- [RealPix Authoring Guide](https://archive.org/details/realpixauthoringguide8), RealNetworks, 15 December 2000: all tags with examples
- [RealPix Authoring Guide for RealSystem G2 beta 1](https://archive.org/details/realpixccguideg2b1), RealNetworks, 1998

## Samples

In the [RealSystem Authoring Kit](https://archive.org/details/AuthoringKit_12_22_00) (2000), with the pictures they name:

- [`pixsample.rp`](https://archive.org/download/AuthoringKit_12_22_00/AuthoringKit_12_22_00.zip/AuthoringKit/ProductionGuide/ProdGuideHTML/media/realpix/pixsample.rp) (2,307 bytes)
- [`fadein.rp`](https://archive.org/download/AuthoringKit_12_22_00/AuthoringKit_12_22_00.zip/AuthoringKit/RealPixAuthoringGuide/RealPixAuthoringGuideHTML/media/fadein.rp) (1,412 bytes)
- [`fadeout.rp`](https://archive.org/download/AuthoringKit_12_22_00/AuthoringKit_12_22_00.zip/AuthoringKit/RealPixAuthoringGuide/RealPixAuthoringGuideHTML/media/fadeout.rp) (1,561 bytes)

## Original software

- [RealPlayer 8 Intranet for Windows](https://archive.org/details/RealPlayer8IntranetforWindows), RealNetworks
- [RealSystem Authoring Kit](https://archive.org/details/AuthoringKit_12_22_00) (December 2000): guides and tools for making presentations

## Related formats

- [RealMedia and RealVideo](../r/realmedia.md): the sound and video files of the same maker

## Technical specification

From the guide. The tags inside `<imfl>` are:

| Tag | Meaning |
|---|---|
| `head` | size of the window, length and speed of the show |
| `image` | names a picture file and gives it a number |
| `fill` | fills an area with a colour |
| `fadein`, `fadeout`, `crossfade` | fades a picture in, out or into another one |
| `wipe` | brings in a picture from one side, over the old one or pushing it away |
| `viewchange` | moves over a picture or zooms |
| `animate` | plays a moving GIF |

The pictures can be GIF, PNG or JPEG. JPEG must be of the baseline kind, not progressive.

## Open questions and notes

None recorded yet.

## Sources

- [RealPix Authoring Guide](https://archive.org/details/realpixauthoringguide8)
- [RealPix Authoring Guide for RealSystem G2 beta 1](https://archive.org/details/realpixccguideg2b1)
