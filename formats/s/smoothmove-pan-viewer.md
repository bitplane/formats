---
id: smoothmove-pan-viewer
name: "SmoothMove Pan Viewer"
also_known_as: []
kinds: ["raster"]
extensions: ["pan"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1997"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["smoothMovePanViewerImage"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "original software"]
---

# SmoothMove Pan Viewer

A picture that shows the view all around a point, for the SmoothMove Pan Viewer.

## How to recognise it

Not recorded yet. A note from an earlier look at a sample says that it starts with `IPSM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The [file-extensions.org page on `.pan`](https://www.file-extensions.org/extension/pan) only lists the name.

## Samples

- [dexvert samples: smoothMovePanViewerImage](https://sembiance.com/fileFormatSamples/image/smoothMovePanViewerImage/)

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the picture inside, says the note below

## Technical specification

Not written yet.

## Open questions and notes

- the sample is tagged blocks: "IPSM", then a "BTMP" block holding a whole JPEG at byte 64, then "HSPT" (read in the header, not tried)
- no named open reader, but any JPEG extractor should do
- The extension `.pan` is also used by CorelDRAW, Chromeleon, Panorama and The Panorama Factory, for files that are not pictures.

## Sources

- Date: no source
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 413
- <https://www.file-extensions.org/extension/pan>
