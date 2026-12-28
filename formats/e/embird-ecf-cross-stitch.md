---
id: embird-ecf-cross-stitch
name: "Embird ECF cross stitch"
also_known_as: ["ECF"]
kinds: ["vector"]
extensions: ["ecf"]
mime_types: []
platforms: ["Windows"]
developers: ["Embird"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Embird ECF cross stitch

A cross stitch design of the Cross Stitch part of Embird, an embroidery program for Windows.

## How to recognise it

It starts with the bytes `71 00 00 00 18` and the text `Embird CrossStitch v.`, by [TrID](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28ecf%29%20%28application_octet-stream%29%20Embird%20Cross%20stitch%20Format.yaml). `71` hex is the letter q; `18` hex is 24 and may be the length of the text.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Embird](https://www.embird.net/sw/embird/formats.htm) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Two searches found no layout and no open reader.

## Samples

None recorded yet.

## Original software

- [Embird](https://www.embird.net/)
- [Embird Plus](https://archive.org/details/tucows_250854_Embird_Plus) (2002) at the Internet Archive. Not opened for this page, so it is not known whether it has the Cross Stitch part

## Related formats

- [Embird Studio project (EOF)](../e/embird-eof-embroidery.md): outlines of the same program
- [Embird EDR and COL](../e/embird-edr-thread-colours.md): thread colours by the same program

## Technical specification

No description of the layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: not found
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [TrID definition for `.ecf`](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28ecf%29%20%28application_octet-stream%29%20Embird%20Cross%20stitch%20Format.yaml)
- [Embird Plus](https://archive.org/details/tucows_250854_Embird_Plus)
