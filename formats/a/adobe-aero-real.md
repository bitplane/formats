---
id: adobe-aero-real
name: "Adobe Aero experience"
also_known_as: ["REAL"]
kinds: ["3D model or scene", "document, catalogue or container"]
extensions: ["real"]
mime_types: ["application/vnd.adobe.real+dcxucf"]
platforms: ["iOS", "iPadOS", "macOS", "Windows"]
developers: ["Adobe"]
first_released: "2019"
date_basis: "[Wikipedia](https://en.wikipedia.org/wiki/Adobe_Aero): launch of the program at Adobe MAX 2019"
registry_ids:
  just_solve: "Adobe_Aero"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software", "layout of the parts"]
---

# Adobe Aero experience

Adobe Aero was a program for scenes in augmented reality: 3D models and pictures that a phone shows as if they stood in the room. It read and wrote its scenes as files with the ending real. The files are ZIP archives. Adobe closed the program and its servers between 6 November and 16 December 2025.

## How to recognise it

A ZIP archive with the media type `application/vnd.adobe.real+dcxucf` ([Just Solve](http://fileformats.archiveteam.org/wiki/Adobe_Aero)). The ending of that name says that it belongs to the same family of packages as [Adobe Dimension documents](../a/adobe-dimension-dn.md). In that family the first entry is called `mimetype` and holds the media type. We found no source that confirms this for Aero.

Files of RealMedia use other endings and are something else, see [RealMedia and RealVideo](../r/realmedia.md).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Adobe Aero | the program itself; no longer offered |
| any ZIP program | takes the package apart |

No other program that reads these files was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Just Solve: Adobe Aero](http://fileformats.archiveteam.org/wiki/Adobe_Aero)
- [Adobe's glossary for Creative Cloud Libraries](https://developer.adobe.com/creative-cloud-libraries/docs/integrate/references/glossary/): the parts of a DCX snapshot

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Adobe Dimension document](../a/adobe-dimension-dn.md): a package whose media type has the same ending

## Technical specification

Not described in the sources we opened. If the file is a DCX snapshot, as its media type says, it has a file with the media type, a manifest without an ending and the components in their folders ([Adobe's glossary](https://developer.adobe.com/creative-cloud-libraries/docs/integrate/references/glossary/)).

## Open questions and notes

- Adobe's help pages on Aero refuse automatic readers and were not opened for this page.
- Since the program is gone, old files can only be taken apart by hand. A description of the manifest from a real file would help here.

## Sources

- [Wikipedia: Adobe Aero](https://en.wikipedia.org/wiki/Adobe_Aero)
- [Just Solve: Adobe Aero](http://fileformats.archiveteam.org/wiki/Adobe_Aero)
- [Adobe's glossary for Creative Cloud Libraries](https://developer.adobe.com/creative-cloud-libraries/docs/integrate/references/glossary/)
