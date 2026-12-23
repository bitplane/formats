---
id: vort-file
name: "VORT file"
also_known_as: []
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: []
developers: []
first_released: "<=1990"
date_basis: "sourced"
registry_ids:
  just_solve: "VORT file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vortPIX"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# VORT file

VORT file (.pix) is a raster image format associated with the VORT (Very Ordinary Rendering Toolkit) ray tracer and image processing software.

There is another raster image format associated with VORT: a "simple" image format used by VORT's vort2simp utility. This format consists of a .hdr file and a .rgb file.

For the .scn format associated with VORT's ray tracer, see [VORT art scene](https://fileformats.archiveteam.org/wiki/VORT_art_scene).

## How to recognise it

VORT files begin with ASCII "`VORT01`".

There is also an old VORT format ("vort 1.0 image"). Old format files apparently begin with `?? ?? ff ff` or `ff ff ?? ??`, depending on the endianness of the system they were created on.

Names other tools give it: `Very Ordinary Raster file format bitmap`, `deark: vort`, `Vort :vort:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vort2ppm | decodes the picture: its source reads indexed and full-colour pictures through the VORT library |
| XnView | named in its format list, depth unknown |
| deark | partial |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [vort.tar.gz](https://ftp.gwdg.de/pub/misc/grafik/vogl/vort.tar.gz) - VORT 2.3.3
  - ppm2vort, vort2ppm, etc.
  - old/conv: Utility to convert old format to new format
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)

## Documentation

- [vort.tar.gz](https://ftp.gwdg.de/pub/misc/grafik/vogl/vort.tar.gz) → docs/vortfile.5, docs/vortfile.doc

## Samples

- [dexvert samples: vortPIX](https://sembiance.com/fileFormatSamples/image/vortPIX/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/VORT_file>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VORT_file), CC0
- `sources/p3/misc/vorttoppm.c` (survey file; public link needed) (ftp.gwdg.de)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 464
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 810
