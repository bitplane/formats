---
id: pocket-pc-theme
name: "Pocket PC Theme"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["tsk"]
mime_types: []
platforms: ["Windows Mobile"]
developers: ["Microsoft"]
first_released: "~2002"
date_basis: "estimate, with a sourced limit of >=2000"
registry_ids:
  just_solve: "Pocket PC Theme"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Pocket PC Theme

A Pocket PC Theme file (.tsk) contains a theme (wallpaper images, etc.) for certain Pocket PC (mobile Windows) operating systems. It is apparently in the form of a [CAB](https://fileformats.archiveteam.org/wiki/Cabinet) file containing files in common image formats (e.g. [JPEG](../j/jpeg.md), [GIF](../g/gif.md)), among other types of files.

## How to recognise it

Begins `MSCF`, as every Microsoft CAB file does.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| any CAB extractor | takes out the files, which are ordinary JPEG and GIF pictures and others |
| XnView | takes out the pictures |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- 7zip. Duh
- You can probably use a general-purpose [CAB extractor](https://fileformats.archiveteam.org/wiki/Cabinet), and if necessary rename the extracted files to have their usual extensions.

## Documentation

### More links

- [Pocket PC Central: How to Install .TSK Pocket PC Themes](https://web.archive.org/web/20121118043953/http://pocketpccentral.net/help/tsk_files.htm) (archived copy)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md) and [GIF](../g/gif.md): the pictures inside

## Technical specification

A Microsoft CAB file. The wallpapers are ordinary picture files. Other files in it were not described in the sources found.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Windows_Mobile>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pocket_PC_Theme), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 352
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Skin / Theme for Pocket PC PDAs)
