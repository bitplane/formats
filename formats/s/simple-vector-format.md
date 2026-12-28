---
id: simple-vector-format
name: "Simple Vector Format"
also_known_as: []
kinds: ["vector"]
extensions: ["svf"]
mime_types: ["image/vnd.svf"]
platforms: ["Windows"]
developers: ["SoftSource", "NCSA"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Simple Vector Format"
  pronom: ["fmt/933", "fmt/934"]
  wikidata: []
  loc: []
  dexvert: ["simpleVectorFormat"]
opened_by: "open tool"
status: researched
needs: []
---

# Simple Vector Format

Simple Vector Format (SVF) is a vector graphics format designed for use on the [Web](https://fileformats.archiveteam.org/wiki/Web). It was developed by SoftSource and NCSA.

There is also an [XML](https://fileformats.archiveteam.org/wiki/XML) variant of it, known as SVF XML.

## How to recognise it

Files start with `SVF v` and the version, such as `SVF v1.10` or `SVF v2.00`.

## Versions and variants

| Version | PRONOM |
|---|---|
| 1.1 | [fmt/933](https://pronom.nationalarchives.gov.uk/fmt/933) |
| 2.0 | [fmt/934](https://pronom.nationalarchives.gov.uk/fmt/934) |
| SVF XML | not listed |

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification for the Simple Vector Format (SVF) v1.1](http://www.softsource.com/svf/spec.html)

## Samples

- [svflogo.svf](https://web.archive.org/web/20191229065220/http://www.svf.org/svflogo.svf)
- [stocks.svf](http://www.softsource.com/svf/stocks.svf), [housepln.svf](http://www.softsource.com/svf/housepln.svf)
- [dexvert samples: simpleVectorFormat](https://sembiance.com/fileFormatSamples/image/simpleVectorFormat/)

## Original software

- [SVF plug-in 1.8](http://web.archive.org/web/20010414013040/http://www.softsource.com:80/plugins/svf32v18.exe) for web browsers, Windows, by SoftSource: shows the files
- [Vdraft 2.2, trial](http://web.archive.org/web/20160423124207/http://softsource.com/vtrial/vtrial22.exe), Windows, SoftSource's drawing program. Whether this version writes SVF was not checked
- [SoftSource's page on SVF](http://www.softsource.com/svf/) also names a converter from HPGL

## Related formats

None known.

## Technical specification

A binary file with the high byte first. It has a text line that names the format, a header with layers, size and colours, and a body with the drawing. Each command is one byte. Its two top bits say whether its numbers have 1, 2, 4 or 8 bytes. The point 0,0 is at the lower left. It can draw points, lines, circles, arcs, curves and text, and mark areas as links. From the 1.1 specification.

What the ArchiveTeam wiki says:

### Disambiguation

Not related to [Serial Vector Format](https://fileformats.archiveteam.org/wiki/Serial_Vector_Format), which is also known as SVF.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Simple_Vector_Format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Simple_Vector_Format), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- <http://www.softsource.com/svf/spec.html>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
