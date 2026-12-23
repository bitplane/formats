---
id: fsh-ea-sports
name: "FSH (EA Sports)"
also_known_as: []
kinds: ["texture"]
extensions: ["fsh"]
mime_types: []
platforms: ["Windows"]
developers: ["Electronic Arts"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "FSH (EA Sports)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# FSH (EA Sports)

FSH is a texture format in PC games by Electronic Arts, such as the NBA Live series. One file can hold many pictures. Other machines have sister formats, such as SSH, XSH, PSH and GSH.

## How to recognise it

Extension `.fsh`. Type 1 files begin with `SHPI`, and type 2 files with `ShpF`. The sister formats have other last letters, such as `SHPS` or `ShpX`.

## Versions and variants

There are two main types, according to the wiki pages that EA Graphics Manager links to, and many ways to store the pixels. The ArchiveTeam wiki warns that some viewers fail for this reason.

## What opens it

| Program | What it does |
|---|---|
| [EA Graphics Manager](https://github.com/bartlomiejduda/EA-Graphics-Manager) (Python) | shows, exports and replaces pictures; also reads the sister formats; its README lists the kinds |
| PNGCrushCS (C#) | decodes the picture; gives no source for its layout |
| [FshEd](http://forums.nba-live.com/downloads.php?cat=3) (Windows) | editor, listed by the ArchiveTeam wiki |
| IrfanView (with a plug-in), XnView, Konvertor | listed by the ArchiveTeam wiki; not confirmed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EA SSH FSH Image, type 1](https://rewiki.miraheze.org/wiki/EA_SSH_FSH_Image_(Type_1)) and [type 2](https://rewiki.miraheze.org/wiki/EA_SSH_FSH_Image_(Type_2)), Reverse Engineering Wiki: the layout
- The NBA Live wiki's page on FSH no longer exists

## Samples

- <http://www.nba-live.com/jaosming/> → *.fsh
- [dexvert samples: fshArchive](https://sembiance.com/fileFormatSamples/archive/fshArchive/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the Reverse Engineering Wiki, for type 1: little-endian. `SHPI`, the size of the file, the number of pictures and a 4-letter version. A list with a 4-letter name and an offset for each picture follows. Each picture has a 16-byte header with its kind, width, height and position, then the pixels, and after them a palette or notes.

## Open questions and notes

- the wiki warns there are several incompatible kinds of FSH and that viewers often fail

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FSH_(EA_Sports)), CC0
- <https://github.com/bartlomiejduda/EA-Graphics-Manager>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Fsh`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Fsh)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 128
- [EA Graphics Manager](https://github.com/bartlomiejduda/EA-Graphics-Manager)
- [Reverse Engineering Wiki: EA SSH FSH Image (Type 1)](https://rewiki.miraheze.org/wiki/EA_SSH_FSH_Image_(Type_1)) and [(Type 2)](https://rewiki.miraheze.org/wiki/EA_SSH_FSH_Image_(Type_2))
