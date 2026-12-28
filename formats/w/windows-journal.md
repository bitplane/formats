---
id: windows-journal
name: "Windows Journal (JNT, JTP)"
also_known_as: ["Journal note"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["jnt", "jtp"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "2002"
date_basis: "sourced: [Windows XP editions on Wikipedia](https://en.wikipedia.org/wiki/Windows_XP_editions), release of the Tablet PC Edition, the first with Windows Journal, November 2002"
registry_ids:
  just_solve: "http://fileformats.archiveteam.org/wiki/Windows_Journal"
  pronom: ["fmt/1051"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "specification", "reverse engineering"]
---

# Windows Journal (JNT, JTP)

Handwritten notes and sketches from the pen program that came with Windows XP Tablet PC Edition and with later editions up to Windows 10.

## How to recognise it

Files start with `4E 42 2A` (`NB*`). TrID found a zero byte after it in 22 files. Notes and templates look the same; `.jtp` is the template.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Windows Journal | the original program; Microsoft took it out of Windows in 2016 but offered it as a download |
| Windows Journal Viewer | the free viewer for other computers |

## Documentation

- [Windows Journal](https://en.wikipedia.org/wiki/Windows_Journal) on Wikipedia
- [Windows Journal](http://fileformats.archiveteam.org/wiki/Windows_Journal) on the file formats wiki
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-j.html)

## Samples

None recorded yet.

## Original software

- [Windows Journal, download page of Microsoft](https://www.microsoft.com/en-us/download/details.aspx?id=53003) (not opened)

## Related formats

- [SigmaPlot notebook](../s/sigmaplot-notebook.md) uses `.jnt` for something else

## Technical specification

Microsoft has not published the layout.

## Open questions and notes

- An update of August 2016 removed the program from Windows 7 and 8.1, because damaged files could be used to attack the computer. Be careful with notes from strangers.

## Sources

- [Windows Journal](https://en.wikipedia.org/wiki/Windows_Journal)
- [Windows Journal](http://fileformats.archiveteam.org/wiki/Windows_Journal)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-j.html)
