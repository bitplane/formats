---
id: gravit-designer
name: "Gravit Designer drawing (GVDESIGN)"
also_known_as: []
kinds: ["vector"]
extensions: ["gvdesign"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Gravit", "Corel"]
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
needs: ["date", "samples", "specification"]
---

# Gravit Designer drawing (GVDESIGN)

A drawing from Gravit Designer, a vector program that ran in the browser and as an app. Its cloud was run by Corel. People who used it now keep a new version of it alive.

## How to recognise it

A gzip file (`1F 8B`).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GravitDesign Next](https://github.com/GravitDesign/Designer/blob/aef91c71fa37ce21294b65fc3e67d870794c64a2/README.md) (Windows, Linux, macOS, browser; source on GitHub) | opens and saves `.gvdesign` |
| [Explorer thumbnails](https://github.com/GravitDesign/Designer/blob/aef91c71fa37ce21294b65fc3e67d870794c64a2/native/gvthumb/README.md) (Windows, open) | shows the preview that newer files carry |
| Gravit Designer (closed) | the original program |

## Documentation

- [GravitDesign Next](https://github.com/GravitDesign/Designer/blob/aef91c71fa37ce21294b65fc3e67d870794c64a2/README.md)
- [How the thumbnails are read](https://github.com/GravitDesign/Designer/blob/aef91c71fa37ce21294b65fc3e67d870794c64a2/native/gvthumb/README.md)

## Samples

None recorded yet.

## Original software

- [Gravit Designer 3.3.3](https://archive.org/details/GravitDesignerInstaller3.3.3), April 2018

It was not opened for this page.

## Related formats

None known.

## Technical specification

- Unpacked, the file has named values.
- Files saved by GravitDesign Next have a value `_preview`: a small JPEG or PNG picture in Base64. Older files do not have it.

## Open questions and notes

- No sample was looked at. The rest of the layout has to be read from the source of GravitDesign Next.

## Sources

- Date: no source
- [GravitDesign Next](https://github.com/GravitDesign/Designer/blob/aef91c71fa37ce21294b65fc3e67d870794c64a2/README.md)
- [How the thumbnails are read](https://github.com/GravitDesign/Designer/blob/aef91c71fa37ce21294b65fc3e67d870794c64a2/native/gvthumb/README.md)
