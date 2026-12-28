---
id: somera-graphic-format
name: "Somera Graphic Format"
also_known_as: []
kinds: ["raster"]
extensions: ["sgf"]
mime_types: []
platforms: []
developers: ["Bialplen"]
first_released: "<=2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Somera Graphic Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["someraGraphicFormat"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# Somera Graphic Format

Somera Graphic Format is a raster graphics file format. It is credited to T. (Toni?) Pomar, a.k.a. "Sobakus".

It seems to be associated with a series of video game collections named "Touch Games", by "Bialplen 2000", and possibly associated with "Island Dream Games and Software". The legitimacy of any of this is undetermined, but the format does exist.

See also [Somera Sound Format](https://fileformats.archiveteam.org/wiki/Somera_Sound_Format).

## How to recognise it

The text `SoMERA GRaPHIc FORMAT r10 - by T.Pomar a.k.a. Sobakus` is at 1.

## Versions and variants

The signature in the files that wuimg reads names release 10 (`r10`). No other was found.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads all the pictures in a file; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The layout comes from wuimg.

## Samples

- [dexvert samples: someraGraphicFormat](https://sembiance.com/fileFormatSamples/image/someraGraphicFormat/)

## Original software

Two games of Bialplen are on archive.org. Whether they hold `.sgf` pictures is not known, because their file lists can't be seen:

- [The Zodiac Saints](https://archive.org/details/ZodiacSaints-Bialplen) (about 2001, Windows)
- [Trivial Quest del País Vasco](https://archive.org/details/TrivialQuest-PaisVasco) (2001)

The collection Touch Games was not found on archive.org.

## Related formats

None known.

## Technical specification

Low byte first. The first byte is the number of pictures minus one. The header has 256 bytes, with zeros after the signature. Each picture has its width and height, 16 bits each, and then its pixels, 16 bits each (5 red, 6 green, 5 blue). They are run-length coded. A 16-bit count comes first. If its top bit is set, one pixel is repeated that many times. If not, that many pixels follow. From [wuimg: `src/lib/sgf.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/sgf.c).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Somera_Graphic_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Somera_Graphic_Format), CC0
- [wuimg: `src/lib/sgf.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/sgf.c)
- [Trivial Quest del País Vasco on archive.org](https://archive.org/details/TrivialQuest-PaisVasco): says that Bialplen was a company in Bilbao
