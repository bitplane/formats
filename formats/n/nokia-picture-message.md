---
id: nokia-picture-message
name: "Nokia Picture Message"
also_known_as: []
kinds: ["raster"]
extensions: ["npm"]
mime_types: []
platforms: ["Nokia phones"]
developers: []
first_released: "~1999"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Nokia Picture Message"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nokiaPictureMessage"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Nokia Picture Message

Nokia Picture Message (or Nokia Phone Picture Message, NPM) is a bi-level raster image format used by some Nokia phones. NPM images are 72×28 pixels, though the format supports other sizes up to 255×255.

## How to recognise it

Files begin with the ASCII string "`NPM`".

Names other tools give it: `Nokia Picture Message bitmap`, `deark: npm`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: its source saves the black-and-white picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pbmtonokia, with "`-fmt NPM`" option (write-only)
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- [KESSLER Wireless Design - Samples](http://www.kessler-design.com/wireless/samples.html)
- [dexvert samples: nokiaPictureMessage](https://sembiance.com/fileFormatSamples/image/nokiaPictureMessage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files begin with a header of at least 11 bytes. The header size depends on the size of a variable-length "text message" field.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nokia_Picture_Message), CC0
- [dexvert: `src/format/image/nokiaPictureMessage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nokiaPictureMessage.js)
- [deark: `modules/nokia.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nokia.c)
