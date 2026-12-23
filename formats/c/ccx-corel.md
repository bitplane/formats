---
id: ccx-corel
name: "CCX (Corel)"
also_known_as: []
kinds: ["vector"]
extensions: ["ccx"]
mime_types: []
platforms: []
developers: []
first_released: "?1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "CCX (Corel)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["corelClipart"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# CCX (Corel)

Corel CCX is a vector graphics file format, used for example in the Corel Gallery 1 Million clip art collection. It is a compressed form of [CMX](../c/cmx.md) (Corel Presentation Exchange).

See also [Corel Gallery](../c/corel-gallery.md).

## How to recognise it

CMX files start with "`RIFF`", and have "`CDRX`" at offset 8.

Names other tools give it: `Corel Clipart`, `RIFF Datei: unbekannter Typ 'CDRX'`, `Generic RIFF file CDRX`, `deark: corel_ccx`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| uniconvertor | separate converter |
| deark | separate converter: unpacks to CMX, which still needs a CMX reader |
| XnView | preview only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/) - Can convert (some?) CCX files to [CMX](../c/cmx.md)
- [UniConvertor](https://sk1project.net/uc2/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

- [CCX Samples](https://archive.org/details/GALLERYCorelClipart-roverinfo)
- [dexvert samples: corelClipart](https://sembiance.com/fileFormatSamples/image/corelClipart/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Some format lists say there is a [CPX](../c/coreldraw.md)/.cpx format, described as "CMX compressed", but evidence is lacking.

Corel says<https://support.corel.com/hc/en-us/articles/115005407707-CorelDRAW-Graphics-Suite-X8-Supported-file-formats> that the Corel ArtShow 5 book+CD product used a CPX format. More research may be needed here.

### Format details

CCX is based on [RIFF](https://fileformats.archiveteam.org/wiki/RIFF), with some of the RIFF structure compressed inside a special "`pack`" chunk. It (usually?) uses [zlib](https://fileformats.archiveteam.org/wiki/zlib) compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CCX_(Corel)), CC0
- [dexvert: `src/format/image/corelClipart.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/corelClipart.js)
- [deark: `modules/corel.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/corel.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 102
