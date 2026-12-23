---
id: mzm
name: "MZM"
also_known_as: []
kinds: ["text or character art"]
extensions: ["mzm"]
mime_types: []
platforms: []
developers: []
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MZM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# MZM

MZM is a character-based graphics format used originally in MegaZeux. There are two kinds, "layer-mode" and "board-mode".

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| MegaZeux | decodes the picture |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- MegaZeux
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)

## Documentation

None found yet.

## Samples

- <http://zzo38computer.org/backup/example.mzm> (use PC character set and palette)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Only layer-mode is described here. It is similar to [BIN (Binary Text)](../b/bin-binary-text.md), but with a header. The character set and palette do not necessarily match the ROM character set of PC, though; they are often different (these are not specified in the MZM itself).

```
<nowiki>
All numbers are small-endian. There are two modes, board mode and layer
mode. Only layer mode is described in this document. This document is
release into public domain.

Version 2:

Offset (hex)     Length (dec)    Description
--------------------------------------------------------------------------
  00                   4         Identification "MZM2"
  04                   2         Width
  06                   2         Height
  08                   5         Robot info (always zero)
  0D                   1         Storage mode (1 for layer mode)
  0E                   1         Save game mode (always zero)
  0F                   1         Padding (ignored)
  10                w*h*2        Data

Version 3:

Offset (hex)     Length (dec)    Description
--------------------------------------------------------------------------
  00                   4         Identification "MZM3"
  04                   2         Width
  06                   2         Height
  08                   5         Robot info (always zero)
  0D                   1         Storage mode (1 for layer mode)
  0E                   1         Save game mode (always zero)
  0F                   2         World version (should be ignored)
  11                   3         Padding (ignored)
  14                w*h*2        Data

The data is stored in the same format as PC text mode.

When writing out such a file, version 2 is recommended. When reading, only
the identification, width, height, and storage mode are relevant.
</nowiki>
```

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MZM), CC0
