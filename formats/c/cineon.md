---
id: cineon
name: "Cineon"
also_known_as: ["CIN"]
kinds: ["raster"]
extensions: ["cin"]
mime_types: []
platforms: []
developers: ["Kodak"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Cineon"
  pronom: ["fmt/2051"]
  wikidata: []
  loc: []
  dexvert: ["cin"]
opened_by: "library"
status: researched
needs: ["original software"]
---

# Cineon

A format for scanned film, one file for each frame. Kodak made it for Cineon, its system for editing film on computers, which was first sold in 1992 and had ended by 1997.

## How to recognise it

The files start `80 2A 5F D7`. The extension is `.cin`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 4.5, draft | 30 November 1990 | The version that is described in public | [Cineon file format draft](https://web.archive.org/web/20100822184913/http://www.cineon.com/ff_draft.php), [fmt/2051](https://pronom.nationalarchives.gov.uk/fmt/2051) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| OIIO | decodes the picture |
| abydosconvert | decodes the picture |
| iconvert | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [Cineon file format draft 4.5](https://web.archive.org/web/20100822184913/http://www.cineon.com/ff_draft.php), archived copy; the site is gone
- [PRONOM: fmt/2051](https://pronom.nationalarchives.gov.uk/fmt/2051)
### More links
- [Cineon](https://en.wikipedia.org/wiki/Cineon) on Wikipedia
- [GraphicsMagick: Cineon and DPX support](http://www.graphicsmagick.org/motion-picture.html)

## Samples

- [Digital_LAD_cin.zip](https://web.archive.org/web/20151020125130/http://motion.kodak.com/motion/uploadedFiles/Digital_LAD_cin.zip)
- [dexvert samples: cin](https://sembiance.com/fileFormatSamples/image/cin/)

## Original software

None recorded yet.

## Related formats

- [DPX](../d/dpx.md): a similar format for the same purpose, with a different header

## Technical specification

From the draft and ImageMagick's source. The header starts with the signature, the place of the picture, the lengths of the parts of the header and the length of the file, 4 bytes each. Then come the version, the file's name, the date and the time.

The next part says which way up the picture is and how many channels it has. There is room for 8 channels, each with its bits per value, width and height. More parts hold facts about the film. The colour values follow a logarithmic scale.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Cineon file format draft](https://web.archive.org/web/20100822184913/http://www.cineon.com/ff_draft.php) (version 4.5, 30 November 1990)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Cineon), CC0
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/cin.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cin.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 239
