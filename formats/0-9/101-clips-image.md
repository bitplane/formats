---
id: 101-clips-image
name: "101 Clips image"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
mime_types: []
platforms: ["Windows"]
developers: ["101 Clips"]
first_released: "~1997"
date_basis: "estimate, with a sourced limit of <=2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["oneOhOneClipsImage"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# 101 Clips image

A clipboard picture saved by 101 Clips, a Windows program that keeps the last 30 things copied or captured, including screenshots and web graphics, and shows them as thumbnails.

## How to recognise it

The extension is `.img`, which many unrelated formats share. The byte at offset 4 differs between files: dexvert's notes say 2 marks a screenshot and 3 a copied image. No signature was found.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Konvertor (closed) | named in its format list, depth unknown; dexvert uses it, and first sets the byte at offset 4 to 2 because Konvertor only accepts screenshots |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Computer Idea 164](https://archive.org/details/computer-idea-164) (May 2006), in Italian: a guide to 101 Clips Pro. It says nothing about the layout

## Samples

- [dexvert samples: oneOhOneClipsImage](https://sembiance.com/fileFormatSamples/image/oneOhOneClipsImage/)

## Original software

- 101 Clips Pro, Windows, listed by Tucows in July 2004 ([archive.org](https://archive.org/details/tucows_370916_101_Clips_Pro))

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The header is said to be that of an OLE presentation stream, with a Windows metafile from byte 40 on in the samples. No public source for this was found.
- TrID's definitions have no entry for it, and the maker's site (101clips.com) did not answer.

## Sources

- Date: no source
- [dexvert: `src/format/image/oneOhOneClipsImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/oneOhOneClipsImage.js)
- [101 Clips Pro on archive.org](https://archive.org/details/tucows_370916_101_Clips_Pro)
