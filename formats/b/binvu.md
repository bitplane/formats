---
id: binvu
name: "BinVU"
also_known_as: ["BinVU"]
kinds: ["text or character art"]
extensions: []
mime_types: []
platforms: ["DOS"]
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
status: researched
needs: ["specification", "reverse engineering"]
---

# BinVU

BinVU is an obscure executable character graphics format, apparently associated with ArtWorx. It is a [DOS EXE](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE) file that, when executed, displays the graphics (or tries to).

See [ArtWorx Data Format](../a/artworx-data-format.md) for information about ArtWorx.

## How to recognise it

The file is a DOS program. It starts with the same bytes as the file `BINVU.DAT` that comes with ArtWorx; only one version of that file is known.

## Versions and variants

One version is known.

## What opens it

No open reader for the full picture was found.

### From the ArchiveTeam wiki

- ArtWorx: Refer to [ArtWorx Data Format](../a/artworx-data-format.md) for links to ArtWorx v0.85+.

## Documentation

None found yet. The wiki says that the ArtWorx source code and the file `BINVU.DAT` would show the layout.

## Samples

- [artx091a.zip](http://cd.textfiles.com/darkdomain/programs/dos/editors/artx091a.zip) → ADF-INFO.EXE

## Original software

- ArtWorx; DOS; full program

## Related formats

- [ArtWorx Data Format](../a/artworx-data-format.md): the usual format of the program that makes these files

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
