---
id: android-vectordrawable
name: "Android VectorDrawable"
also_known_as: ["VectorDrawable"]
kinds: ["vector"]
extensions: ["xml"]
mime_types: []
platforms: ["Android"]
developers: ["Google"]
first_released: "2014"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Android VectorDrawable

An XML format for drawings in Android apps. It works much like SVG, with a smaller set of features and its own names. Android Studio can turn SVG files into it.

## How to recognise it

An XML file whose first element is `<vector>` with the namespace `http://schemas.android.com/apk/res/android`. Inside a finished app the XML is stored in a binary form, which starts `03 00 08 00`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Android 5.0 (API 21) | 2014 | First version | [Android documentation](https://developer.android.com/develop/ui/views/graphics/vector-drawable-resources) |
| Android 7.0 (API 24) | not found | Adds `fillType` and other features; a support library brings them to older versions | as above |
| AnimatedVectorDrawable | 2014 | A separate file that animates parts of a drawing | as above |

## What opens it

| Program | What it does |
|---|---|
| Android and Android Studio | the original programs |
| vd2svg | turns the files into SVG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Android: Vector drawables overview](https://developer.android.com/develop/ui/views/graphics/vector-drawable-resources)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- SVG: what the format is modelled on

## Technical specification

From Android's documentation. A drawing is a tree. `<vector>` gives the real size and the size of the coordinate system. `<group>` moves, turns or scales what is inside it. `<path>` holds a shape in `pathData`, written as in SVG, with fill and line colours. `<clip-path>` limits what is visible.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Android_Lollipop>
- <https://raw.githubusercontent.com/neworld/vd2svg/master/README.md>
