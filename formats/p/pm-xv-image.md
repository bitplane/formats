---
id: pm-xv-image
name: "PM (XV image)"
also_known_as: []
kinds: ["raster"]
extensions: ["pm"]
mime_types: []
platforms: []
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PM (XV image)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pmXV"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# PM (XV image)

PM is a raster image file format.

It is supported by the XV graphics software. According to XV's documentation, "this format was developed at Penn, and is rarely seen outside of Penn."

To be clear, this is not XV's native image format. But we need a name for it, and the name PM is also used by several [other formats](https://fileformats.archiveteam.org/wiki/PM).

## How to recognise it

Files begin with a signature consisting of ASCII characters "`VIEW`" or "`WEIV`".

Names other tools give it: `PM XV bitmap`, `deark: pm_xv`, `PM :pm:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: marked experimental; other pixel types refused |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XV](http://www.trilon.com/xv/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- [dexvert samples: pmXV](https://sembiance.com/fileFormatSamples/image/pmXV/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PM_(XV_image)), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 318
