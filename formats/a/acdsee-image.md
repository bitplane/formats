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
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# ACDSee Image

Pictures saved by ACD Systems' photo editors with their layers intact. There are two: `.apd`, from the older ACDSee Photo Editor, and `.acdc`, from ACDSee Ultimate.

## How to recognise it

By extension: `.apd` or `.acdc`. The ArchiveTeam wiki says both are [TIFF](../t/tiff.md) files with additions, so they should begin like a TIFF.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| .apd | not found | From ACDSee Photo Editor | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ACDSee_Image) |
| .acdc | by ACDSee Ultimate 8 | Keeps layers; new pictures can be 32-bit or 64-bit per pixel | [ACDSee Ultimate 8 help](https://help.acdsystems.com/en/acdsee-ultimate-8/Content/1Topics/5_Process_mode/Editing/Layered%20Editor/IDDH_LAYERED_EDITOR.htm) |

## What opens it

| Program | What it does |
|---|---|
| ACDSee Ultimate (closed) | reads and writes `.acdc`; this is what it saves layered pictures as by default |
| ACDSee Pro 9, ACDSee 19, Gemstone Photo Editor (closed) | cannot write `.acdc`, says ACDSee's own list |
| TIFF readers | may show a flat picture, if the wiki is right that these are TIFF files; not tested |

No open reader for the layers was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ACDSee: supported file formats](https://www.acdsee.com/en/support/file-formats/)
- [ACDSee Ultimate 8 help: Layered Editor](https://help.acdsystems.com/en/acdsee-ultimate-8/Content/1Topics/5_Process_mode/Editing/Layered%20Editor/IDDH_LAYERED_EDITOR.htm)

## Samples

None recorded yet.

## Original software

- ACDSee; Windows
- Where: ACDSee is on archive.org in many versions; which one writes this file was not checked
- Remark: many versions exist; which one writes this file is not known

## Related formats

- [TIFF](../t/tiff.md): the format it is said to be built on

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format Identification

APD & ACDC image formats are in fact [TIFF](../t/tiff.md) images extended with additional features.

## Open questions and notes

- The survey's limit of 1994 was the release of the ACDSee viewer, not of these formats, and has been taken out.
- ACDSee's support article on `.apd`, cited by the wiki, is gone.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ACDSee_Image), CC0
- <https://archive.org/search?query=title%3A%28acdsee%29>
- [ACDSee: supported file formats](https://www.acdsee.com/en/support/file-formats/)
- [ACDSee Ultimate 8 help: Layered Editor](https://help.acdsystems.com/en/acdsee-ultimate-8/Content/1Topics/5_Process_mode/Editing/Layered%20Editor/IDDH_LAYERED_EDITOR.htm)
