---
id: efax
name: "EFax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["efx"]
mime_types: []
platforms: []
developers: []
first_released: "~1996"
date_basis: "estimate, with a sourced limit of <=1999"
registry_ids:
  just_solve: "EFax"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# EFax

eFax is an internet fax software owned by J2 Global (source: <https://en.wikipedia.org/wiki/J2_Global)>. J2 Global was founded in 1995 as JFAX.com. eFax Messenger is software which can send and receive image files in the proprietary .EFX file format. (source: <https://www.efax.com/efax-help-center/efax-messenger/viewing-faxes)>

## How to recognise it

J2 Global's original JFAX service used a file format based on the [TIFF-F](../t/tiff-fx.md) format with a .JFX extension. Also known as J2 Messenger (source: <https://www.jconnect.com/supported-file-types)>.

Version 3 & 4 of the .EFX file format is proprietary and begins with hex values `DCFE` then 2 bytes of unknown values then 6 bytes `00000000FFFF`.

Version 5 is unknown.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| eFax Messenger (Windows, closed) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Current Version of eFax Messenger](https://www.efax.com/efax-help-center/efax-messenger/download-efax-messenger)
- [Archived version of eFax v3 (Mac) & v4 (Windows)](https://web.archive.org/web/20171106091322/<https://www.efax.com/efax-help-center/efax-messenger/download-efax-messenger)>

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- eFax Messenger 3 (Mac) and 4 (Windows); classic Mac, Windows; viewer; the format owner's own
- Best starting point available: only a viewer or converter
- Remark: the archive.org item recorded before is an unrelated Linux program

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- versions 3 and 4 start DC FE
- the older .JFX is TIFF-F
- Other work: PNGCrushCS open issue #943 (Other DOS/Windows fax file formats (EZ-Fax .ezf, dexNET .dxn, Digifax/Zetafax .g3f/.g3s, e)

## Sources

- Date: <https://archive.org/details/tucows_8198_eFax>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EFax), CC0
- <https://archive.org/details/tucows_8198_eFax>
