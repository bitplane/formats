---
id: brother-bfn-embroidery-font
name: "Brother BFN and PEF embroidery fonts"
also_known_as: ["BFN", "PEF"]
kinds: ["vector"]
extensions: ["bfn", "pef"]
mime_types: []
platforms: ["Windows"]
developers: ["Brother"]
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
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# Brother BFN and PEF embroidery fonts

Lettering for Brother's embroidery software. `.bfn` calls itself "Brother Embroidery System Font". `.pef` is the file of Font Creator, a part of PE-Design with which people draw their own letters.

## How to recognise it

`.bfn` starts with the text `Brother Embroidery System Font` and a carriage return and line feed, by [TrID](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28bfn%29%20Brother%20Embroidery%20System%20Font.yaml). For `.pef` only the ending is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Brother PE-Design 10](https://download.brother.com/welcome/doch100145/pedesign10im01en.pdf) | Font Creator reads and writes `.pef`; Layout & Editing uses the letters |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Brother: PE-Design 10 manual](https://download.brother.com/welcome/doch100145/pedesign10im01en.pdf), the chapter on Font Creator. It doesn't name `.bfn`

Two searches found no layout and no open reader.

## Samples

None recorded yet.

## Original software

- Brother PE-Design. The [trial of version 11](https://www.brother.com/common/hsm/ped11/ped11trial.html) comes without Font Creator

## Related formats

- [Brother PES](../b/brother-embrid-pes.md)
- [Embrilliance BX](../e/embrilliance-bx-font.md) and [Wilcom ESA](../w/wilcom-esa-embroidery-font.md): lettering of other programs

## Technical specification

No description of the layout was found.

## Open questions and notes

- Whether the two formats are alike, and which version of PE-Design uses `.bfn`.

## Sources

- Date: not found
- [TrID definition for `.bfn`](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28bfn%29%20Brother%20Embroidery%20System%20Font.yaml)
- [Brother: PE-Design 10 manual](https://download.brother.com/welcome/doch100145/pedesign10im01en.pdf)
