---
id: slipcover-case
name: "SlipCover case"
also_known_as: ["SlipCover template"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["case"]
mime_types: []
platforms: ["macOS"]
developers: ["Bohemian Coding"]
first_released: "<=2010"
date_basis: "sourced limit: the maker's page in September 2010"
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

# SlipCover case

Template for SlipCover, a free Mac program that puts cover art on icons shaped like DVD and Blu-ray boxes. It is a folder that the Mac shows as one file, with pictures of the empty box in six sizes.

## How to recognise it

A folder with the ending `.case`, holding `rectangles.xml` and a folder `images`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SlipCover | the original program |

## Documentation

- [Making your own cases](https://web.archive.org/web/20100918151646/http://bohemiancoding.com/slipcover/cases/), Bohemian Coding: the maker's description

## Samples

- From the maker: [`sample.zip`](https://web.archive.org/web/20100918151646/http://bohemiancoding.com/files/slipcover/sample.zip), [`iconfolder.zip`](https://web.archive.org/web/20100918151646/http://bohemiancoding.com/files/slipcover/iconfolder.zip) and [`safariwindow.zip`](https://web.archive.org/web/20100918151646/http://bohemiancoding.com/files/slipcover/safariwindow.zip)

## Original software

- [SlipCover](https://web.archive.org/web/20100918151646/http://www.bohemiancoding.com/download/slipcover.zip) (Mac OS X 10.5 or later), from the maker; [its page](https://web.archive.org/web/20100918152028/http://bohemiancoding.com/slipcover/) and [download page](https://web.archive.org/web/20100918152028/http://bohemiancoding.com/slipcover/download/) give version 1.1

## Related formats

None known.

## Technical specification

From the maker's description.

| Name | Contents |
|---|---|
| `images` | `512.png`, `256.png`, `128.png`, `48.png`, `32.png` and `16.png`: the box in each size |
| `masks` | may be missing; pictures with the same names, whose transparency cuts the cover to shape |
| `rectangles.xml` | an XML property list: where the cover goes |

In `rectangles.xml` each size, such as `512`, is a key. Its value is a text with two pairs of numbers, `{106, 51}` and `{280, 415}` for instance, with a comma between them and braces around both. The first pair is the distance from the left and from the bottom, the second the width and the height, in pixels.

The key `imageRendering` may be added. With `bottom`, the usual value, the cover lies under the picture of the box; with `top`, over it.

## Open questions and notes

None recorded yet.

## Sources

- [Making your own cases](https://web.archive.org/web/20100918151646/http://bohemiancoding.com/slipcover/cases/)
