---
id: j6i
name: "J6I"
also_known_as: ["Ricoh J6I"]
kinds: ["raster"]
extensions: ["j6i"]
mime_types: []
platforms: []
developers: ["Ricoh"]
first_released: "~1998"
date_basis: "sourced"
registry_ids:
  just_solve: "J6I"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ricohJ6I"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# J6I

J6I is the picture format of some Ricoh digital cameras of the late 1990s, among them the RDC-2 and RDC-2E. It is an ordinary [JPEG](../j/jpeg.md) with a 512-byte header in front.

The ArchiveTeam wiki reports that pictures are saved with half their proper height, so the height has to be doubled to look right, and that the RDC-2E takes 768 × 576 pictures.

## How to recognise it

The first byte is `80`; the JPEG (`FF D8`) starts at offset 512. PNGCrushCS also expects `80 3E` followed by the text `DSCIM`.

Names other tools give it: `Ricoh digital camera image`, `Ricoh Digital Camera :j6i:`.

## Versions and variants

No versions are known. The wiki says other camera models may have used it.

## What opens it

| Program | What it does |
|---|---|
| wuimg (C, open source) | decodes the picture: skips the 512-byte header and reads the JPEG |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | reads and writes; checks the header text, then reads the JPEG |
| XnView | named in its format list, depth unknown |
| Konvertor, Tom's Viewer | named by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No published description was found.

## Samples

- [dexvert samples: ricohJ6I](https://sembiance.com/fileFormatSamples/image/ricohJ6I/)

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the picture stored inside

## Technical specification

- Offset 0: 512-byte header. The wiki says it holds the date; the other fields are not described anywhere we found.
- Offset 512: a complete JPEG file. Its own size fields are the ones readers use.

## Open questions and notes

- The header fields are unknown apart from the signature.
- The wiki says Arcsoft PhotoStudio 2.0 may be able to write J6I. Not confirmed.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/J6I>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/J6I), CC0
- [wuimg: `FORMATS.txt`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/FORMATS.txt)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/RicohJ6i`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/RicohJ6i)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 389
- [wuimg: `src/dec/jpeg.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/dec/jpeg.c), `header_skip`
