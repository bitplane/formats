---
id: neobook-cartoon
name: "NeoBook Cartoon"
also_known_as: []
kinds: ["animation"]
extensions: ["car"]
mime_types: []
platforms: []
developers: ["NeoSoft"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "documentation", "samples"]
---

# NeoBook Cartoon

A drawn figure for NeoBook, a program by NeoSoft for making multimedia books and presentations. The part that was worked out is a small header with a PNG picture behind it.

## How to recognise it

Begins with `53 4E 0C 00` ("SN", then the number 12). A PNG picture begins at byte 12. The extension is `.car`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: XnView's converter; also from TrID's definition built on three real files; a PNG behind a 12-byte start; only the picture is taken out; own claims: written files checked with XnView, IrfanView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

- [NeoBook 4.1](https://archive.org/details/tucows_247926_NeoBook) (2003), Windows
- [NeoBook Professional](https://archive.org/details/nbp_20210531) (1997), DOS

Neither was opened for this page. Which versions use this format is not known.

## Related formats

- [PNG](../p/png.md): the picture inside
- [NeoPaint](../n/neopaint-mask-stamp-pattern.md), [NeoDraw](../n/neodraw.md): other programs from NeoSoft

## Technical specification

From PNGCrushCS. Its layout comes from TrID's definition, which was made from three real files, and from trying made-up files on XnView. The file has the letters `SN`, a 4-byte little-endian number that says where the PNG begins, some bytes of unknown meaning, and the PNG itself. In the three real files the number was 12.

## Open questions and notes

- NeoSoft's old web address now leads to [VisualNEO](https://visualneo.com/), which does not mention the format.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/NeoBookCartoon`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/NeoBookCartoon)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 292
- [TrID's definitions](https://mark0.net/soft-trid-deflist.html)
