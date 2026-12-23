---
id: nokia-logo-manager-bitmap
name: "Nokia Logo Manager bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["nlm"]
mime_types: []
platforms: ["Nokia phones"]
developers: []
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Nokia Logo Manager bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nokiaLogoManager"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Nokia Logo Manager bitmap

Nokia Logo Manager bitmap (NLM) is a raster image format associated with Nokia phones and related software. It is also known by other similar names, such as Nokia Logo File and Nokia Phones LogoManager Bitmap.

The file's header has a field indicating that it can store one of several kinds of logo images: "Operator", "Caller", "Startup", or "Picture".

## How to recognise it

Files begin with the ASCII string "`NLM `" (`4E 4C 4D 20`).

Names other tools give it: `Nokia Logo Manager bitmap`, `deark: nlm`, `Nokia Logo File :nlm:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: two-tone picture after a short header |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [IrfanView](http://www.irfanview.com/)
- [Gammu](http://wammu.eu/gammu/)

## Documentation

None found yet.

## Samples

- <http://www.corsasport.co.uk/phone/corsasport.nlm>
- <http://www.smsxchange.com/account/whitepaper.pdf> - Has a [hex-encoded](https://fileformats.archiveteam.org/wiki/Hex_encoding) sample file
- [dexvert samples: nokiaLogoManager](https://sembiance.com/fileFormatSamples/image/nokiaLogoManager/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have a 10-byte header.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nokia_Logo_Manager_bitmap), CC0
- [dexvert: `src/format/image/nokiaLogoManager.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/nokiaLogoManager.js)
- [deark: `modules/nokia.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nokia.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 299
