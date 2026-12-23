---
id: cineon
name: "Cineon"
also_known_as: []
kinds: ["raster"]
extensions: ["cin"]
mime_types: []
platforms: []
developers: ["Eastman Kodak"]
first_released: "1990-1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Cineon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cin"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Cineon

Cineon file format is an image format associated with Kodak's Cineon film production system.

Cineon images (usually?) use 30-bit RGB color.

## How to recognise it

Files begin with signature bytes `80 2A 5F D7`, or `D7 5F 2A 80`.

Names other tools give it: `Kodak Cineon bitmap`, `Cineon image data`, `Kodak Cineon :cin:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| OIIO | decodes the picture |
| abydosconvert | decodes the picture |
| iconvert | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [cineonfileformat4.5.pdf](http://www.kodak.com/US/plugins/acrobat/en/motion/support/dlad/cineonfileformat4.5.pdf)
- [Cineon File Format Version 4.5](http://www.cineon.com/ff_draft.php#draft)

### More links

- [Cineon](https://en.wikipedia.org/wiki/Cineon)
- [GraphicsMagick Cineon and SMTPE DPX Support](http://www.graphicsmagick.org/motion-picture.html)

## Samples

- [Digital_LAD_cin.zip](https://web.archive.org/web/20151020125130/<http://motion.kodak.com/motion/uploadedFiles/Digital_LAD_cin.zip)>
- [dexvert samples: cin](https://sembiance.com/fileFormatSamples/image/cin/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Cineon and [DPX](../d/dpx.md) are sometimes lumped together as if they were two versions of the same format. There is some truth to that, but because they have different names and completely incompatible header formats, we opt to treat them as separate formats.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Cineon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Cineon), CC0
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/cin.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cin.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 239
