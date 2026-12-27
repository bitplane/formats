---
id: worldport-fax
name: "Worldport Fax"
also_known_as: ["WorldPort 2496"]
kinds: ["fax or scanned page"]
extensions: ["001", "wpf", "wfx"]
mime_types: []
platforms: ["DOS"]
developers: ["Touchbase Systems"]
first_released: "<=1989"
date_basis: "sourced limit: an advertisement for the fax modem"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["versions", "specification", "samples", "original software", "reverse engineering"]
---

# Worldport Fax

Fax pages of the WorldPort 2496, a pocket-size fax and data modem for portable computers by Touchbase Systems.

## How to recognise it

No fixed beginning was found. The program gave its files the ending `.001`. WordStar 7 asked its users to change it to `.WPF`, because many fax programs used the same few endings. XnView lists `.wfx`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |
| AutoVue (Oracle), releases before 19.3.1 | viewer; its release notes say that 19.3.1 dropped the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a reader with this name. No source was found for the header it expects (`WPFX`), so it is not counted as a reader here.
- The ArchiveTeam wiki and TrID have nothing on the format.

## Sources

- Date: [PC Magazine, August 1989](https://archive.org/details/pc_magazine-1989_08), advertisement of Touchbase Systems
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 485
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/WorldportFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/WorldportFax)
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats
- [Complete list of all file extensions](https://archive.org/details/manualzz-id-808546): `WFX` and `WPF`
