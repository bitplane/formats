---
id: framemaker
name: "FrameMaker (FM, BOOK)"
also_known_as: ["Frame document", "Adobe FrameMaker"]
kinds: ["document, catalogue or container"]
extensions: ["fm", "book", "bk", "mml"]
mime_types: ["application/vnd.framemaker"]
platforms: ["Unix", "Classic Mac OS", "Windows"]
developers: ["Frame Technology", "Adobe"]
first_released: "1986"
date_basis: "sourced: [FrameMaker on the file formats wiki](http://fileformats.archiveteam.org/wiki/FrameMaker)"
registry_ids:
  just_solve: "http://fileformats.archiveteam.org/wiki/FrameMaker"
  pronom: ["fmt/533", "fmt/534", "fmt/535", "fmt/190", "fmt/536", "fmt/537", "fmt/538", "x-fmt/302", "fmt/539"]
  wikidata: []
  loc: []
  dexvert: ["document/frameMaker"]
opened_by: "original software"
status: researched
needs: ["specification", "samples"]
---

# FrameMaker (FM, BOOK)

Long technical documents such as manuals, with drawings made in the program or brought in from outside. A book file lists the documents that make up one book.

## How to recognise it

| Start of the file | Kind |
|---|---|
| `<MakerFile ` | document |
| `<BookFile ` | book |
| `<MML` | Maker Markup Language, plain text |

## Versions and variants

Binary documents of FrameMaker 4 often end in `.doc`, with a book in `.bk` and a table of contents in `.toc`. Later versions use `.fm` and `.book`. PRONOM has an own number for each version from 2 to 9.

## What opens it

| Program | What it does |
|---|---|
| FrameMaker (closed) | the original program; it can save as text, see [Maker Interchange Format (MIF)](../f/framemaker-mif.md) |

## Documentation

- [FrameMaker](http://fileformats.archiveteam.org/wiki/FrameMaker) on the file formats wiki
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-f.html)

## Samples

- [Samples for dexvert](http://sembiance.com/fileFormatSamples/document/frameMaker) (not opened)

## Original software

- [FrameMaker 2 on WinWorld](https://winworldpc.com/product/framemaker/2x) (not opened)

## Related formats

- [Maker Interchange Format (MIF)](../f/framemaker-mif.md): the same document as text
- [FrameVector (FrameMaker)](../f/framevector.md): drawings of FrameMaker inside other files
- [PageMaker (PMD, PM3 to PM6, P65)](../p/pagemaker.md) and [QuarkXPress (QXD, QXP)](../q/quarkxpress.md): the rivals
- [Soft-Logik font (PageStream)](../s/soft-logik-font.md) uses `.fm` for something else

## Technical specification

The binary layout has not been published. The text form, MIF, is described in full by Adobe and holds the same content.

## Open questions and notes

None recorded yet.

## Sources

- [FrameMaker](http://fileformats.archiveteam.org/wiki/FrameMaker)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-f.html)
