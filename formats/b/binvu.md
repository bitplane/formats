---
id: binvu
name: "BinVU"
also_known_as: []
kinds: ["text or character art"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "BinVU"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "reverse engineering"]
---

# BinVU

BinVU is an obscure executable character graphics format, apparently associated with ArtWorx. It is a [DOS EXE](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE) file that, when executed, displays the graphics (or tries to).

See [ArtWorx Data Format](../a/artworx-data-format.md) for information about ArtWorx.

## How to recognise it

Files start with the bytes in the BINVU.DAT file included with ArtWorx. Only one version of this file is known.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- ArtWorx: Refer to [ArtWorx Data Format](../a/artworx-data-format.md) for links to ArtWorx v0.85+.

## Documentation

The format could be learned about from the ArtWorx source code and the BINVU.DAT file.

## Samples

- [artx091a.zip](http://cd.textfiles.com/darkdomain/programs/dos/editors/artx091a.zip) → ADF-INFO.EXE

## Original software

- ArtWorx; DOS; full program
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

According to the change log, BinVU was introduced in ArtWorx v0.85 (though the generated files contain the string "ArtWorx 0.80").

The files do not seem to run correctly most of the time. It's not clear what the requirements are.

No evidence found that BinVU has ever been used, beyond the ADF-INFO.EXE file included with ArtWorx.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BinVU>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BinVU), CC0
