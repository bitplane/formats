---
id: microsoft-clip-gallery
name: "Microsoft Clip Gallery package and catalogue (CIL, CAG)"
also_known_as: ["Clip Gallery Package", "Clip Gallery Catalog"]
kinds: ["document, catalogue or container"]
extensions: ["cil", "cag", "mgc", "pcs", "sbd", "mpf"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1996"
date_basis: "sourced limit: the `.cag` files on the [disc of Publisher 97](https://archive.org/details/PUB40CD), 6 August 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# Microsoft Clip Gallery package and catalogue (CIL, CAG)

Files of the clip art collection in Microsoft Office. A package (`.cil`) brings a downloaded clip into the collection; a catalogue (`.cag`) lists what is in it.

## How to recognise it

- `.cil` starts with `SPLITCIL` in UTF-16: `53 00 50 00 4C 00 49 00 54 00 43 00 49 00 4C 00`. From TrID, made from only three files.
- `.mpf` is XML. The root is `D:multistatus` and it names `urn:schemas-microsoft-com:office:clipgallery`.
- No mark is known for the other endings.

## Versions and variants

| Ending | What it is |
|---|---|
| `.cil` | package, used with Clip Gallery 3.0, Publisher 97 and PowerPoint 97 |
| `.cag` | catalogue |
| `.sbd` | what Clip Gallery 3.1 turns `.cag` files into |
| `.mpf` | bundle of downloaded clips, as Microsoft's site gave out in 2010 |
| `.mgc`, `.pcs` | listed for the same program; nothing on them was found |

## What opens it

| Program | What it does |
|---|---|
| Microsoft Clip Gallery (closed) | the original program; unpacks the clip into a folder and adds it to the catalogue |
| [A short Bash script](https://hbfs.wordpress.com/2010/07/20/getting-clip-art/) on a blog | takes the pictures out of an `.mpf` file |

## Documentation

- [Microsoft article Q160475](https://www.infania.net/misc/kbarchive/kb/160/Q160475/index.html): on `.cil`
- [Microsoft article Q161689](https://ftp.zx.net.nz/pub/archive/ftp.microsoft.com/MISC/KB/en-us/161/689.HTM): on `.cag` and `.sbd`
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-c.html)
- [Getting Clip-Art](https://hbfs.wordpress.com/2010/07/20/getting-clip-art/), July 2010: on `.mpf`

## Samples

- [Office 97 Professional](https://archive.org/details/microsoft-office-97-professional-edition-90846): seven `.cag` files of November 1996, such as `Clipart/Popular/pop97.cag` and `Clipart/Office/office.cag` (not opened)
- [Publisher 97 CD Deluxe](https://archive.org/details/PUB40CD): `PUB40_3.CAG` to `PUB40_5.CAG` of August 1996 in the folder `CLIPART` (not opened)

## Original software

- [Publisher 97 CD Deluxe](https://archive.org/details/PUB40CD), Microsoft, 1996, for Windows
- [Office 97 Professional](https://archive.org/details/microsoft-office-97-professional-edition-90846), 1996, for Windows
- [Office 2000 Professional](https://archive.org/details/office-2000-professional), for Windows
- [Works 2002, disc of Picture It!](https://archive.org/details/pi-cd-1), with Clip Gallery 5.0, for Windows

None of them was opened for this page.

## Related formats

- [Windows Metafile](../w/windows-metafile.md) is a usual format for the clips
- [C2PC overlay](../c/c2pc-mgc.md) shares the ending `.mgc` and has nothing to do with this

## Technical specification

- `.mpf`: each clip has its keywords, its size in pixels, a date and the name of the file. The picture itself is there unchanged, written in Base64.
- No description was found of the others.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Microsoft article Q160475](https://www.infania.net/misc/kbarchive/kb/160/Q160475/index.html)
- [Microsoft article Q161689](https://ftp.zx.net.nz/pub/archive/ftp.microsoft.com/MISC/KB/en-us/161/689.HTM)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-c.html)
- [Getting Clip-Art](https://hbfs.wordpress.com/2010/07/20/getting-clip-art/)
