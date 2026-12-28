---
id: awd-at-work-document
name: "AWD (At Work Document)"
also_known_as: ["Microsoft Fax"]
kinds: ["fax or scanned page"]
extensions: ["awd"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "AWD (At Work Document)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "specification", "samples"]
---

# AWD (At Work Document)

AWD (Microsoft Fax At Work Document) is a Microsoft fax format.

It is difficult to find any technical information about it, but it reportedly uses [CCITT Group 4](../c/ccitt-group-4.md) compression, and [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format.

## How to recognise it

The file starts `D0 CF 11 E0 A1 B1 1A E1`, the mark of Microsoft's compound files, which many other formats share. The names inside, `Persistent Information` and `Document Information`, tell it apart. The extension is `.awd`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| dbrant/imageformats (open source, .NET) | decodes the picture: "Microsoft Fax documents" |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dbrant/imageformats](https://github.com/dbrant/imageformats), a reader with source; it was not read for this page

## Samples

None recorded yet.

## Original software

- [Windows for Workgroups 3.11](https://archive.org/details/media-disk-06-1), Microsoft, November 1993, upgrade in English
- [Windows for Workgroups 3.11, German](https://archive.org/details/MicrosoftWindowsForWorkgroups311German), November 1993

None of them was opened for this page.

## Related formats

- [CCITT Group 4](../c/ccitt-group-4.md): how the pages are said to be packed
- [AWD (Artweaver)](../a/awd-artweaver.md): another format with the same extension

## Technical specification

Not written yet.

## Open questions and notes

- The date is that of Microsoft at Work, the effort the format belongs to, which was presented on 9 June 1993.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_at_Work>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AWD_(At_Work_Document)), CC0
- <https://raw.githubusercontent.com/dbrant/imageformats/master/README.md>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 24
- [Wikipedia: Microsoft at Work](https://en.wikipedia.org/wiki/Microsoft_at_Work)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Microsoft At Work Fax document`
