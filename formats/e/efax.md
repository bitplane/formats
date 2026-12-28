---
id: efax
name: "EFax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["efx"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["J2 Global"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of <=1999"
registry_ids:
  just_solve: "EFax"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# EFax

The fax format of eFax Messenger, a program for faxes sent over the Internet, by J2 Global.

## How to recognise it

Extension `.efx`. Files begin with `DC FE`. In versions 3 and 4, 2 unknown bytes and `00 00 00 00 FF FF` follow.

## Versions and variants

Versions 3, 4 and 5 are known by name. The older JFAX service used `.jfx`, which is based on [TIFF-F](../t/tiff-fx.md). TrID also knows files by a "Unix eFxTool" and by JetSuite Pro (`.jsd`) that begin with `DC FE`.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| eFax Messenger (Windows, closed) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Current Version of eFax Messenger](https://www.efax.com/efax-help-center/efax-messenger/download-efax-messenger)
- [Archived version of eFax v3 (Mac) & v4 (Windows)](https://web.archive.org/web/20171106091322/https://www.efax.com/efax-help-center/efax-messenger/download-efax-messenger)

## Documentation

- [Manual of JetSuite Pro](https://archive.org/details/generalmanual_000039270), on HotSend
- [Manual of eFax Messenger Plus](https://archive.org/details/manualzilla-id-5668127)

## Samples

None recorded yet.

## Original software

- [eFax Messenger 3 (Mac) and 4 (Windows)](https://web.archive.org/web/20171106091322/https://www.efax.com/efax-help-center/efax-messenger/download-efax-messenger), archived page; views faxes

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- versions 3 and 4 start DC FE
- the older .JFX is TIFF-F
- PNGCrushCS has a request for this format: [issue 943](https://github.com/Hawkynt/PNGCrushCS/issues/943)
- HotSend, a name some lists give with the ending `.hot`, is a small viewer that is packed together with a document, so that the receiver can read and print it without the program. The manual of JetSuite Pro says that the result is an `.exe` file. The manual of eFax Messenger Plus says that this program was called HotSend before. No source for `.hot` was found.

## Sources

- Date: <https://archive.org/details/tucows_8198_eFax>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EFax), CC0
- <https://archive.org/details/tucows_8198_eFax>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (eFax Document (generic))
- [Manual of JetSuite Pro](https://archive.org/details/generalmanual_000039270)
- [Manual of eFax Messenger Plus](https://archive.org/details/manualzilla-id-5668127)
