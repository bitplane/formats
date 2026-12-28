---
id: digital-f-x-tdim
name: "Digital F/X TDIM"
also_known_as: []
kinds: ["raster"]
extensions: ["tdim"]
mime_types: []
platforms: []
developers: ["Digital F/X"]
first_released: "<=2000"
date_basis: "sourced limit: XnView's format list of January 2000 names it; our estimate without a source: about 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "original software"]
---

# Digital F/X TDIM

TDIM is a true-colour image file from Digital F/X of Mountain View, California, packed with a simple run-length scheme.

## How to recognise it

Extension `.tdim`. According to PNGCrushCS, files start with `00 02 00 20`.

## Versions and variants

No versions are known.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0) | reads and writes; its layout was worked out by testing XnView's converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker.

## Related formats

None recorded yet.

## Technical specification

Only from PNGCrushCS, which worked it out by testing XnView's converter and did not have a document. Big-endian:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `00 02 00 20` |
| 4 | 4 | not known |
| 8 | 2 | height |
| 10 | 2 | width |
| 12 | 4 | start of the picture |

Pixels have four bytes: one that is not shown (perhaps alpha), then red, green, blue. A control byte of 0 to 127 repeats the next pixel that many times plus one; a negative one means that its low 7 bits plus one whole pixels follow as they are. Runs carry on from one line to the next.

## Open questions and notes

A web search found no document on the format, and the pages about the company that came up refused automated requests.
- In 1991 Digital F/X sold Video F/X, a system for cutting video with a Macintosh. Whether TDIM belongs to it was not found.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20000118231501/http://perso.wanadoo.fr:80/pierre.g/html/formatsgb.html), archived 18 January 2000
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/DigitalFx`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/DigitalFx)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 117
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/DigitalFx/DigitalFxFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/DigitalFx/DigitalFxFile.cs)
- [Digital Media, September 1991](https://archive.org/details/DM-V1N04): Digital F/X and Video F/X
