---
id: lottie
name: "Lottie"
also_known_as: ["Bodymovin"]
kinds: ["vector"]
extensions: ["json"]
mime_types: ["video/lottie+json"]
platforms: []
developers: ["Hernan Torrisi", "Lottie Animation Community"]
first_released: "2015"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lottie"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Lottie

Lottie is a format for small vector animations on web pages and in apps. Hernan Torrisi made it in 2015 as an export plug-in, Bodymovin, for Adobe After Effects. Airbnb released players for it in 2017.

## How to recognise it

A JSON text file. TrID looks for `{"v"` at the start and the names `assets` and `layers`.

Names other tools give it: `LottieFiles animation`, `Lottie animation`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Bodymovin | 2015 | First version, without a specification | [Wikipedia](https://en.wikipedia.org/wiki/Lottie_(file_format)) |
| [dotLottie](../d/dotlottie.md) | 2020 | Several animations and their pictures in one file | [Wikipedia](https://en.wikipedia.org/wiki/Lottie_(file_format)) |
| 1.0 | September 2024 | First written specification, for the features most players share | [Changelog](https://lottie.github.io/changelog/) |
| 1.0.1 | April 2025 | Adds a shape modifier; clearer wording | [Changelog](https://lottie.github.io/changelog/) |

## What opens it

| Program | What it does |
|---|---|
| Airbnb's Lottie libraries | play it on iOS, Android and React Native |
| rLottie (Samsung) | plays it, in C++ |
| lottie2gif | turns it into a GIF, according to dexvert |
| Qt | plays it, since 2019 |
| abydosconvert | decodes the picture: marked "Yes" on its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Lottie Animation Community](https://lottie.github.io/), with the [specification](https://lottie.github.io/lottie-spec/)
- [Wikipedia: Lottie](https://en.wikipedia.org/wiki/Lottie_(file_format) (dead link, no archived copy found))

## Samples

- [dexvert samples: lottie](https://sembiance.com/fileFormatSamples/image/lottie/)

## Original software

None recorded yet.

## Related formats

- [dotLottie](../d/dotlottie.md): a package holding Lottie animations and their pictures

## Technical specification

JSON text with very short names. A file is a list of layers (shapes, solid colours, pictures, or other animations) with positions, turning, scale and opacity that change over time. Shapes are rectangles, ellipses, stars and free paths, with fills, outlines and gradients.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Lottie_(file_format)>
- [abydos' format list](http://snisurset.net/code/abydos/)
- [dexvert: `src/format/image/lottie.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/lottie.js)
- <https://lottie.github.io/changelog/>
- <https://lottie.github.io/>
