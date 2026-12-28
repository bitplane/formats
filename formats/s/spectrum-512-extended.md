---
id: spectrum-512-extended
name: "Spectrum 512 Extended"
also_known_as: []
kinds: ["raster"]
extensions: ["spx"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Electronic Images"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Spectrum 512 Extended"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["spectrum512X"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Spectrum 512 Extended

A form of the [Spectrum 512](../s/spectrum-512.md) picture for more than 200 lines. Gizmo of the group Electronic Images made it for the Atari ST.

## How to recognise it

Files begin with ASCII "`SPX`".

Names other tools give it: `Spectrum 512 Extended bitmap`.

## Versions and variants

| Version | Packing |
|---|---|
| 1 | the pixels and the colours can each be packed with Ice 2.10 |
| 2 | the pixels and colours are packed together by a method of its own |

A whole version 2 file can also be packed with Ice 2.10 or Atomik 3.5.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both versions; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [Spectrum 512 Extended file format](https://temlib.org/AtariForumWiki/index.php/Spectrum_512_Extended_file_format)

## Samples

- <http://cd.textfiles.com/geminiatari/FILES/GRAPHICS/SPECPICS/> → *.SPX
- [dexvert samples: spectrum512X](https://sembiance.com/fileFormatSamples/image/spectrum512X/)

## Original software

Not found. The [Atari ST collection of TOSEC](https://archive.org/details/Atari_ST_TOSEC_2012_04_23) was searched for the group and for Spectrum 512, and archive.org by title. The collection has Spectrum 512 itself, `Spectrum 512 v1.01 (1987)`, in its folder for applications.

## Related formats

- [Spectrum 512](../s/spectrum-512.md)

## Technical specification

High byte first. After `SPX` come one byte each for the version, the packing of the pixels, the packing of the colours and the number of screens, and then three spare bytes. The author and a description follow, each ended by a zero byte. Then come the sizes of the pixel and colour data and the data itself. Unpacked, it is a Spectrum 512 screen with more lines.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Spectrum_512_Extended), CC0
- [recoil: `recoil.fu` line 14045](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14045)
- <https://temlib.org/AtariForumWiki/index.php/Spectrum_512_Extended_file_format>
