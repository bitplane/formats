---
id: optocat-abs
name: "Optocat ABS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["abs"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "documentation", "specification", "samples"]
---

# Optocat ABS

Pictures from Optocat, which is scanner software by Breuckmann according to PNGCrushCS.

## How to recognise it

Begins with `II` or `MM`, which gives the byte order. The extension is `.abs`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | in its format list |
| PNGCrushCS | reads and writes pictures with red, green and blue; its source says that they were checked with XnView |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Only PNGCrushCS describes it. After the byte order come 2-byte numbers, among them the place of the pixels, the number of colours, the width and the height. The pixels are not packed. This was not checked against any other source.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Optocat`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Optocat)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 310
