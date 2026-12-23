---
id: vips
name: "VIPS"
also_known_as: []
kinds: ["raster"]
extensions: ["v"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "VIPS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vips"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# VIPS

VIPS file format is a raster image format associated with the VIPS image processing library.

## How to recognise it

Files begin with signature bytes `B6 A6 F2 08`.

Names other tools give it: `VIPS bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [libvips](http://www.vips.ecs.soton.ac.uk/index.php?title=Libvips) and [nip2](http://www.vips.ecs.soton.ac.uk/index.php?title=Nip2)
  - Download: [Releases](http://www.vips.ecs.soton.ac.uk/index.php?title=Supported) · [Development](http://www.vips.ecs.soton.ac.uk/index.php?title=Development)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (starting with v6.8.9-1)

## Documentation

- [VIPS Manual v7.38, §1.2: The VIPS file format](http://www.vips.ecs.soton.ac.uk/supported/7.38/doc/html/vipsmanual/vipsmanualse2.html)
  - [VIPS Manual, current version](http://www.vips.ecs.soton.ac.uk/supported/current/doc/html/vipsmanual/vipsmanual.html)

### More links

- [VIPS website](http://www.vips.ecs.soton.ac.uk/index.php?title=VIPS)
- [VIPS](https://en.wikipedia.org/wiki/VIPS_%28software%29)

## Samples

- [dexvert samples: vips](https://sembiance.com/fileFormatSamples/image/vips/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VIPS), CC0
- [dexvert: `src/format/image/vips.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vips.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 454
