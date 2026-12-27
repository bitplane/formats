---
id: acdsee-image
name: "ACDSee Image"
also_known_as: ["ACDSee Photo Document"]
kinds: ["raster"]
extensions: ["apd", "acdc"]
mime_types: []
platforms: ["Windows"]
developers: ["ACD Systems"]
first_released: "?1999"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ACDSee Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# ACDSee Image

Pictures saved by ACD Systems' photo editors with their layers intact. There are two: `.apd` (ACDSee Photo Document), the project file of the older ACDSee Photo Editor, and `.acdc`, from ACDSee Ultimate.

## How to recognise it

By extension: `.apd` or `.acdc`. The ArchiveTeam wiki says both are [TIFF](../t/tiff.md) files with additions, so they should begin like a TIFF.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| .apd | not found | Project file of ACDSee Photo Editor, for example version 6. Keeps the work area with all photos and objects | [ACDSee Photo Editor 6 User Guide](https://archive.org/details/manualzilla-id-5734837), page 19 |
| .acdc | by ACDSee Ultimate 8 | Keeps layers; new pictures can be 32-bit or 64-bit per pixel | [ACDSee Ultimate 8 help](https://help.acdsystems.com/en/acdsee-ultimate-8/Content/1Topics/5_Process_mode/Editing/Layered%20Editor/IDDH_LAYERED_EDITOR.htm) |

## What opens it

| Program | What it does |
|---|---|
| ACDSee Photo Editor (closed) | writes and reads `.apd` |
| Gemstone Photo Editor (closed) | opens an `.apd` file of Photo Editor 11 only as a flat picture, say its [release notes](https://www.acdsee.com/en/support/gemstone-photo-editor/release-notes/phew16en/) |
| ACDSee Ultimate (closed) | reads and writes `.acdc`; this is what it saves layered pictures as by default |
| ACDSee Pro 9, ACDSee 19, Gemstone Photo Editor (closed) | cannot write `.acdc`, says ACDSee's own list |
| TIFF readers | may show a flat picture, if the wiki is right that these are TIFF files; not tested |

No open reader for the layers was found.

## Documentation

- [ACDSee Photo Editor 6 User Guide](https://archive.org/details/manualzilla-id-5734837): page 19 tells what an `.apd` file keeps
- [ACDSee: supported file formats](https://www.acdsee.com/en/support/file-formats/)
- [ACDSee Ultimate 8 help: Layered Editor](https://help.acdsystems.com/en/acdsee-ultimate-8/Content/1Topics/5_Process_mode/Editing/Layered%20Editor/IDDH_LAYERED_EDITOR.htm)

## Samples

None recorded yet.

## Original software

- [ACDSee Photo Editor 2008](https://archive.org/details/acdseephotoedit08andmanager09), for Windows, in one item with ACDSee Photo Manager 2009
- [ACDSee Photo Studio Ultimate](https://www.acdsee.com/en/free-trials/), for `.acdc` files: the maker's site has a trial version for 15 days

None of them was opened for this page.

## Related formats

- [TIFF](../t/tiff.md): the format it is said to be built on

## Technical specification

What the ArchiveTeam wiki says:

### Format Identification

APD & ACDC image formats are in fact [TIFF](../t/tiff.md) images extended with additional features.

## Open questions and notes

- The ACDSee viewer came out in 1994, but that says nothing about these formats.
- ACDSee's support article on `.apd`, cited by the wiki, is gone.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ACDSee_Image), CC0
- <https://archive.org/search?query=title%3A%28acdsee%29>
- [ACDSee: supported file formats](https://www.acdsee.com/en/support/file-formats/)
- [ACDSee Ultimate 8 help: Layered Editor](https://help.acdsystems.com/en/acdsee-ultimate-8/Content/1Topics/5_Process_mode/Editing/Layered%20Editor/IDDH_LAYERED_EDITOR.htm)
- [ACDSee Photo Editor 6 User Guide](https://archive.org/details/manualzilla-id-5734837)
- [Gemstone Photo Editor: release notes](https://www.acdsee.com/en/support/gemstone-photo-editor/release-notes/phew16en/)
