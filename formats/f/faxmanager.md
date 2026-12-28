---
id: faxmanager
name: "FaxManager"
also_known_as: ["FaxMan", "FaxMan Jr"]
kinds: ["fax or scanned page"]
extensions: ["fmf"]
mime_types: []
platforms: ["Windows"]
developers: ["Data Techniques"]
first_released: "<=1997"
date_basis: "sourced limit: an advertisement for the program"
registry_ids:
  just_solve: "FaxManager"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["faxMan"]
opened_by: "closed program only"
status: researched
needs: ["versions", "original software"]
---

# FaxManager

Fax pages of FaxMan, a set of Windows libraries by Data Techniques with which programmers added fax functions to their own programs. The one sample looked at is a [TIFF](../t/tiff.md) file with its first two bytes changed.

## How to recognise it

Extension `.fmf`. Files begin with `FF`, `2A 00` (TrID, from 3 files); the text `Man by Data Techniques` is also inside.

Names other tools give it: `Fax man :fmf:`, `FaxMan/ImageMan image`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| FaxMan (Data Techniques), closed | its own format; an update for Windows 10 came out in 2015 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FaxMan SDK](https://web.archive.org/web/20050324020536/http://data-tech.com:80/content/faxmansdk.aspx), Data Techniques, an archived page of 2005 on version 3.71: what the libraries do and which pictures they take
- [FaxMan SDK and FaxMan Jr update for Windows 10](https://web.archive.org/web/20160110131732/http://www.data-tech.com:80/blog/post/FaxMan-SDK-FaxMan-Jr-Update-for-Windows-10.aspx), the maker's blog, 2015, archived

## Samples

- [dexvert samples: faxMan](https://sembiance.com/fileFormatSamples/image/faxMan/)

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The saved files of data-tech.com are trial versions of ImageMan, another program of the maker.

## Related formats

- [TIFF](../t/tiff.md): the files are built the same way

## Technical specification

The header of one sample reads as a little-endian TIFF directory for a page of 1,728 by 2,156 pixels, packed with CCITT Group 3. Only the first two bytes differ: `FF` instead of `II`.

## Open questions and notes

- Changing the first two bytes to `II` should let any TIFF reader open the file. This was not tried
- PNGCrushCS has a reader with this name. No source was found for the header it expects, so it is not counted as a reader here.

## Sources

- Date: [Dr. Dobb's Journal, July 1997](https://archive.org/details/dr_dobbs_journal-1997_07), advertisement for FaxMan
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FaxManager), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 150
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/FaxMan`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/FaxMan)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FaxMan/ImageMan image)
- [FaxMan SDK](https://web.archive.org/web/20050324020536/http://data-tech.com:80/content/faxmansdk.aspx), archived page of 2005
- [FaxMan update for Windows 10](https://web.archive.org/web/20160110131732/http://www.data-tech.com:80/blog/post/FaxMan-SDK-FaxMan-Jr-Update-for-Windows-10.aspx), 2015
