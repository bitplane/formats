---
id: vort-file
name: "VORT file"
also_known_as: []
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1990"
registry_ids:
  just_solve: "VORT file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vortPIX"]
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# VORT file

Pictures from VORT (Very Ordinary Rendering Toolkit), a set of programs for ray tracing and image processing.

## How to recognise it

Files start with the text `VORT01`. Files from before that start with `?? ?? FF FF` or `FF FF ?? ??`, depending on the computer.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| "VORT 1.0" | not found | The older format, with no text at the start | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VORT_file) |
| `VORT01` | not found | A list of objects; the toolkit has a program that converts the older files | as above |

## What opens it

| Program | What it does |
|---|---|
| VORT (C, source code public) | the original; has its own library and `vort2ppm`, which saves pictures as PPM |
| deark | reads 8-bit, 24-bit and 32-bit pictures, also with a colour map or run-length packing |
| XnView | in its list of formats; how much it reads was not found |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vort.tar.gz](https://ftp.gwdg.de/pub/misc/grafik/vogl/vort.tar.gz) → docs/vortfile.5, docs/vortfile.doc

## Samples

- [dexvert samples: vortPIX](https://sembiance.com/fileFormatSamples/image/vortPIX/)

## Original software

None recorded yet.

## Related formats

- [VORT scene (art)](../v/vort-art-scene.md): scenes of the ray tracer that writes these pictures

## Technical specification

From the source of deark.

- After the signature comes the place of the first object. Every object has a type, a length and a list of smaller objects.
- Places and lengths are numbers that take as many bytes as they need.
- The objects give the size, the depth, the time, the colour map and the pixels. Pixels take 1 to 4 bytes and can be packed as runs.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- <http://fileformats.archiveteam.org/wiki/VORT_file>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VORT_file), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 464
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 810
- [deark: `modules/vort.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/vort.c)
