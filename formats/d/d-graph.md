---
id: d-graph
name: "D-GRAPH"
also_known_as: []
kinds: ["raster"]
extensions: ["p3c"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "D-GRAPH"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["p3c"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# D-GRAPH

D-GRAPH is a graphics program for Atari ST computers. `.p3c` is its compressed picture: two 16-colour screens of 320 by 200 pixels that are shown as one blended picture, which gives up to 136 apparent colours. Who wrote it and when was not found.

## How to recognise it

Extension `.p3c`. There is no signature. The file starts with a decimal number written as text and ended by CR LF, which is the packed size of the first screen.

## Versions and variants

Only the compressed picture (`.p3c`) is known from readers. RECOIL calls it "D-GRAPH (compressed)", which suggests an uncompressed form, but none was found described.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: both screens, blended; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: p3c](https://sembiance.com/fileFormatSamples/image/p3c/)

## Original software

No copy was found. The items of the Internet Archive were searched by title.

## Related formats

- [Crack Art](../c/crack-art.md): same compression

## Technical specification

From RECOIL's decoder:

| Part | Contents |
|---|---|
| text number + CR LF | packed size of the first screen |
| 32 bytes | ST palette, 16 big-endian words, used for both screens |
| packed data | first screen |
| text number + CR LF | packed size of the second screen |
| packed data | second screen, up to the end of the file |

- Each screen unpacks to 32,000 bytes in the normal ST low-resolution layout (320 by 200, four interleaved bitplanes).
- RECOIL unpacks it with the same code as [Crack Art](../c/crack-art.md), whose page has the table of codes: a 4-byte start (marker, fill byte, 16-bit step), then run lengths led by the marker, written a step apart. The packed sizes count these 4 bytes.
- The two screens are averaged for display.

## Open questions and notes

Looked for the program, its author and its date by web search and in RECOIL's release notes; nothing found.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/D-GRAPH), CC0
- [recoil: `recoil.fu` line 13779](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13779)
- [RECOIL: `recoil.fu` line 13776](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13776) (`DecodeP3c`) and [RECOIL: `recoil.fu` line 1832](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1832) (`CaStream`, the unpacker)
- [RECOIL: `formats.xml` line 379](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/formats.xml#L379) (size and colours)
