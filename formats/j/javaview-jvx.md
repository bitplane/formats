---
id: javaview-jvx
name: "JavaView geometry (JVX)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["jvx"]
mime_types: []
platforms: ["Web"]
developers: ["JavaView"]
first_released: "<=2000"
date_basis: "sourced limit: sample.jvx of GCLC, which JavaView 2.00.a3 wrote on 17 October 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# JavaView geometry (JVX)

The own XML format of JavaView, a program and applet that shows geometry on web pages. A file can hold several shapes made of polygons, lines and points in two or three dimensions.

## How to recognise it

The file is XML. Those seen for the [TrID list](https://mark0.net/soft-trid-deflist-j.html) (6 files) name `jvx-model` as their document type.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Mathematica](https://reference.wolfram.com/language/ref/format/JVX.html) (closed) | reads and writes the format |

## Documentation

- [JVX](https://reference.wolfram.com/language/ref/format/JVX.html) in the Wolfram Language documentation

## Samples

- With the converter `jv2gcl` of GCLC, a program for geometric figures: [`sample.jvx`](https://github.com/janicicpredrag/gclc/blob/a2ee7bf55ee64e2ed4f1f5280a0dda8a2ec56c2c/source/Tools/jv2gcl/samples/sample.jvx) (1,084 bytes), [`sampleTorus.jvx`](https://github.com/janicicpredrag/gclc/blob/a2ee7bf55ee64e2ed4f1f5280a0dda8a2ec56c2c/source/Tools/jv2gcl/samples/sampleTorus.jvx) (14,936 bytes), [`jv1.jvx`](https://github.com/janicicpredrag/gclc/blob/a2ee7bf55ee64e2ed4f1f5280a0dda8a2ec56c2c/source/Tools/jv2gcl/samples/jv1.jvx) (28,500 bytes)
- Surfaces of a visualisation project: [`square.jvx`](https://github.com/kashif/gangsrc/blob/e9707598fbd423036c3fd8d54bd093110ddc3e39/surfaces/iSight/surfaces/square.jvx) (822 bytes), [`hypercube.jvx`](https://github.com/kashif/gangsrc/blob/e9707598fbd423036c3fd8d54bd093110ddc3e39/surfaces/iSight/surfaces/4D/hypercube.jvx) (2,660 bytes)

## Original software

- [javaviewFull.zip](https://web.archive.org/web/20051025151621/http://www.javaview.de:80/download/data/javaviewFull.zip), the full package of JavaView, kept by the web archive in 2005
- [javaview_3_97_000.zip](https://web.archive.org/web/20070121210803/http://javaview.de:80/download/beta/javaview_3_97_000.zip), beta 3.97, kept in 2007

## Related formats

None known.

## Technical specification

Words seen in files, after the [TrID list](https://mark0.net/soft-trid-deflist-j.html): `geometry`, `pointSet`, `lineSet`, `faceSet` and `vectorField`.

## Open questions and notes

- The maker's own description at www.javaview.de could not be opened.

## Sources

- Date: `sample.jvx` of GCLC, which JavaView 2.00.a3 wrote on 17 October 2000 ([source](https://github.com/janicicpredrag/gclc/blob/a2ee7bf55ee64e2ed4f1f5280a0dda8a2ec56c2c/source/Tools/jv2gcl/samples/sample.jvx))
- [JVX](https://reference.wolfram.com/language/ref/format/JVX.html)
