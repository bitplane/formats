---
id: secret-photos-puzzle
name: "Secret Photos puzzle"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["xp0"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of November 2002 names it"
registry_ids:
  just_solve: "Secret Photos puzzle"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date"]
---

# Secret Photos puzzle

Secret Photos puzzle (XP0) is a file format associated with Secret Photos, an application that creates and plays scrambled-tile puzzles. It contains images and other data.

## How to recognise it

Begins `01 00 00 00` and the text `00/00/00`, with `JFIF` at offset 1785 (TrID, from 7 files).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: XnView's converter; also samples; a JPEG at byte 1779; own claims: written files checked with ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Secret Photos, the maker's page of 2006](http://web.archive.org/web/20061017185755/http://www.colorpilot.com/secretphotos.html): "turn your photos into puzzles and create gifts for your friends". The [present address](http://www.colorpilot.com/secretphotos.html) shows only the list of today's products

## Documentation

- [PNGCrushCS: `SecretPhotosFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SecretPhotos/SecretPhotosFile.cs)

## Samples

- [secret.exe](https://web.archive.org/web/20151028180055/http://www.colorpilot.com/load/secret.exe) (archived copy) ([Inno Setup self-extracting archive](https://fileformats.archiveteam.org/wiki/Inno_Setup_self-extracting_archive) format) → *.xp0
- [dexvert samples: secretPhotosPuzzle](https://sembiance.com/fileFormatSamples/archive/secretPhotosPuzzle/)

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the pictures inside

## Technical specification

The first JPEG starts at offset 1779. PNGCrushCS found this in XnView's converter, and TrID's definition agrees. What the bytes before it mean is not known.

What the ArchiveTeam wiki says:

### Format

An XP0 file apparently has two embedded [JPEG](../j/jpeg.md) files: one for the "secret" image, and one for other graphics used by the puzzle.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20021107161257/http://perso.wanadoo.fr:80/pierre.g/xnview/de_formats.html), archived 7 November 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Secret_Photos_puzzle), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SecretPhotos`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SecretPhotos)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 403
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Secret Photos puzzle)
