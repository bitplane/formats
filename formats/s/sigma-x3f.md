---
id: sigma-x3f
name: "Sigma X3F (Foveon)"
also_known_as: []
kinds: ["camera raw"]
extensions: ["x3f"]
mime_types: ["image/x-sigma-x3f"]
platforms: []
developers: ["Foveon", "Sigma"]
first_released: "2002"
date_basis: "sourced limit: the year of the camera"
registry_ids:
  just_solve: ""
  pronom: ["fmt/661"]
  wikidata: []
  loc: []
  dexvert: ["x3f"]
opened_by: "library"
status: researched
needs: []
---

# Sigma X3F (Foveon)

The raw picture format of Sigma cameras with a Foveon sensor. This sensor measures all three colours at every point. The first such camera was the Sigma SD9 of 2002.

## How to recognise it

Files start with `46 4F 56 62` (`FOVb`).

## Versions and variants

Foveon published version 2.x of the specification in 2003. It says that extended data came with version 2.1 and a second kind of picture section with 2.2. PRONOM lists the format as [fmt/661](https://pronom.nationalarchives.gov.uk/fmt/661). Later cameras, such as the Quattro models, are handled separately in LibRaw.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads through LibRaw; no writing |
| LibRaw | reads the raw picture, including Quattro models; no writing |
| abydosconvert | decodes the picture |
| dcraw | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

- [X3F Tools](https://github.com/Kalpanika/x3f): open source tools made only for this format

## Documentation

- [FOVb (.X3F) File Format External Specification](https://web.archive.org/web/20070316083430/http://www.x3f.info/technotes/FileDocs/X3F_Format.pdf), Foveon, 2003 (archived): covers the previews and the camera data, but not how the raw picture is packed
- [libopenraw: Foveon X3F](https://libopenraw.freedesktop.org/formats/x3f/)
- [ArchiveTeam wiki: X3F](http://fileformats.archiveteam.org/wiki/X3F)
- [Library of Congress: camera raw formats](https://www.loc.gov/preservation/digital/formats/fdd/fdd000241.shtml)

## Samples

- [dexvert samples: x3f](https://sembiance.com/fileFormatSamples/image/x3f/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The header has the version, the size and the turn of the picture. The rest is a row of sections. A directory at the end of the file, marked `SECd`, says where each one starts. The last four bytes point to the directory. A picture section starts with `SECi`. The specification describes previews as plain RGB, Huffman-packed differences or JPEG.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <https://en.wikipedia.org/wiki/Sigma_SD9>
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/x3f.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/x3f.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 407
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- <https://web.archive.org/web/20070316083430/http://www.x3f.info/technotes/FileDocs/X3F_Format.pdf>
- <https://libopenraw.freedesktop.org/formats/x3f/>
- <http://fileformats.archiveteam.org/wiki/X3F>
- <https://en.wikipedia.org/wiki/Foveon_X3_sensor>
