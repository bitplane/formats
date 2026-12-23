---
id: pixie
name: "Pixie (vector graphics)"
also_known_as: []
kinds: ["vector"]
extensions: ["pxi", "pxs"]
mime_types: []
platforms: ["Windows, Java"]
developers: ["Burry Holms Research"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Pixie (vector graphics)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pixie"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# Pixie (vector graphics)

Pixie is a vector graphics format, and associated software, developed by Burry Holms Research. The format is also called .PXI.

Pixie was an attempt at a vector graphics format for the [web](https://fileformats.archiveteam.org/wiki/web). It included a [Java](https://fileformats.archiveteam.org/wiki/Java) applet for displaying images in a web browser.

PXI files could be generated from "PixieScript" (.PXS) format.

## How to recognise it

Begins `05 DA A7 49 01 2C 99 0B DC 04 10 89` in all four files TrID was built from.

## Versions and variants

Only one version of the program, 1.13, is recorded here.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Pixie.zip](http://cd.textfiles.com/amigaplus/sonderheft26/Tools/Text-Viewer/MSWordView/notes/wmf/Pixie.zip) - Pixie v1.13

## Documentation

### More links

- [Pixie information web page](https://web.archive.org/web/20030202192556/http://www.bhresearch.co.uk/Java/Pixie/PixiInfo.htm) (from archive.org)

The [author's page](https://web.archive.org/web/20030202192556/http://www.bhresearch.co.uk/Java/Pixie/PixiInfo.htm) says the converter takes pictures such as Windows Metafiles. A Java applet of about 6 KB shows the result on a web page.

## Samples

- [Pixie.zip](http://cd.textfiles.com/amigaplus/sonderheft26/Tools/Text-Viewer/MSWordView/notes/wmf/Pixie.zip) → *.pxi
- [dexvert samples: pixie](https://sembiance.com/fileFormatSamples/image/pixie/)
- 2 on DiscMaster

## Original software

- Pixie 1.13; not stated; shareware
- Where: Pixie 1.13, Pixie.zip at textfiles.com, with samples
- Best starting point available: a program that writes it

## Related formats

- [WMF](../w/windows-metafile.md): one kind of picture it was made from

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Not related to the [Pixie programming language](https://fileformats.archiveteam.org/wiki/Pixie_(programming_language)), which also uses the .pxi file extension.

## Open questions and notes

- Other work: PNGCrushCS open issue #947 (Pixie (vector graphics))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Pixie_(vector_graphics)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pixie_(vector_graphics)), CC0
- [dexvert: `src/format/image/pixie.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pixie.js)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Pixie vector graphic)
- <https://web.archive.org/web/20030202192556/http://www.bhresearch.co.uk/Java/Pixie/PixiInfo.htm>
