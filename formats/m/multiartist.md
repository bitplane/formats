---
id: multiartist
name: "MultiArtist"
also_known_as: []
kinds: ["raster"]
extensions: ["mg1", "mg2", "mg4", "mg8"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: []
first_released: "~2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "MultiArtist"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["multiArtist"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# MultiArtist

Pictures from multiArtist, a program for Windows for drawing ZX Spectrum screens. Two screens are shown in turn, so that the eye sees more colours. The colours can also change more often from row to row than usual.

## How to recognise it

Begins with `MGH` and the byte 1. The next byte is the height of a colour cell. The size depends on the kind:

| Extension | Height of a colour cell | Size in bytes |
|---|---|---|
| `.mg1` | 1 | 19,456 |
| `.mg2` | 2 | 18,688 |
| `.mg4` | 4 | 15,616 |
| `.mg8` | 8 | 14,080 |

Names other tools give it: `MultiArtist bitmap`, `multiArtist`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all four kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found for the file format. RECOIL's source is the only description.

- [multiArtist website](https://web.archive.org/web/20170323210248/http://multiartist.untergrund.net/) (archived copy; the site did not answer), in Russian

## Samples

- [dexvert samples: multiArtist](https://sembiance.com/fileFormatSamples/image/multiArtist/)

## Original software

The archived website above has a download page. Whether the program itself was saved was not checked.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. A header of 256 bytes comes first. Then come the pixels of both screens, 6,144 bytes each, and the colours of both screens.

## Open questions and notes

- The ArchiveTeam wiki also gives 18,688 bytes as a size for `.mg4`. RECOIL accepts only 15,616.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MultiArtist), CC0
- [recoil: `recoil.fu` line 6760](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6760)
- <https://web.archive.org/web/20170323210248/http://multiartist.untergrund.net/>
