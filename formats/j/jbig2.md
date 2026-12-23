---
id: jbig2
name: "JBIG2"
also_known_as: []
kinds: ["raster"]
extensions: ["jb2", "jbig2"]
mime_types: []
platforms: []
developers: ["Joint Bi-level Image Experts Group"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "JBIG2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["jbig2"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# JBIG2

JBIG2 is a [patent-encumbered](https://fileformats.archiveteam.org/wiki/Patents) standard for lossy and lossless compression of bi-level images.

A JBIG2 codestream may appear in a file by itself, or embedded in another format such as [PDF](https://fileformats.archiveteam.org/wiki/PDF).

## How to recognise it

JBIG2 files begin with an 8-byte signature: `97 4A 42 32 0D 0A 1A 0A`.

Names other tools give it: `JBIG2 bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: through a JBIG2 library |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [jbig2dec](http://www.ghostscript.com/jbig2dec.html)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- [ITU-T Rec. T.88](http://www.itu.int/rec/T-REC-T.88/en)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/JBIG2)
- [Xerox scanners/photocopiers randomly alter numbers in scanned documents](http://www.dkriesel.com/en/blog/2013/0802_xerox-workcentres_are_switching_written_numbers_when_scanning)

## Samples

- [dexvert samples: jbig2](https://sembiance.com/fileFormatSamples/image/jbig2/)

## Original software

None recorded yet.

## Related formats

- [JBIG](../j/jbig.md) (predecessor format)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JBIG2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JBIG2), CC0
- `sources/p2/wuimg_FORMATS.txt` (survey file; public link needed)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 221
