---
id: tigerman-chr
name: "Tigerman Project CHR picture"
also_known_as: ["CHR", "CLS", "EV"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["chr", "cls", "ev"]
mime_types: []
platforms: ["Windows"]
developers: ["Tigerman Project"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Tigerman Project CHR picture

A small package with one or more ZIT pictures, from Windows visual novels of the maker Tigerman Project.

## How to recognise it

There is no signature. The first 4 bytes are the place of the first picture, often `B1 01 00 00`. At that place the file has `ZT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first picture, and opens the file as an archive with all pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCHR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tigerman/ImageCHR.cs): the first picture
- [GARbro, `ArcCHR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tigerman/ArcCHR.cs): the list of the other pictures
- [GARbro, `ArcPAC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tigerman/ArcPAC.cs): the archive of this maker, with the date

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for Hotaruko, Black Gate and the maker Tigerman Project. The Web Archive has no copy of tigerman.jp, and the address no longer exists.

## Related formats

- [Silky's ZIT](../s/silkys-zit.md): the pictures inside

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | place of the first picture |
| 0x04 | 4 | length of the first picture |
| 0x08 | 4 | not known |
| 0x0C | 36 each | entries for more pictures |

Each entry starts with the place and the length of a picture. The other 28 bytes aren't known. A place of 0 means that the entry is empty. The entries go on up to the first picture. With the usual place 1B1 hex there is room for 11.

Every picture is a whole [ZIT](../s/silkys-zit.md) file.

## Open questions and notes

- How the pictures belong together isn't known.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageCHR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tigerman/ImageCHR.cs)
- [GARbro, `ArcCHR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tigerman/ArcCHR.cs)
- [GARbro, `ArcPAC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tigerman/ArcPAC.cs)
