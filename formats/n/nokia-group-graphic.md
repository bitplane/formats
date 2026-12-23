---
id: nokia-group-graphic
name: "Nokia Group Graphic"
also_known_as: []
kinds: ["raster"]
extensions: ["ngg"]
mime_types: []
platforms: ["Nokia phones"]
developers: []
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Nokia Group Graphic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["nokiaGroupGraphics"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Nokia Group Graphic

Nokia Group Graphic (or Nokia Group Graphics, Nokia Phone Group Graphics, NGG) is a bi-level raster image format used by some Nokia phones. It is identical to [Nokia Operator Logo](../n/nokia-operator-logo.md), except that it has a somewhat different header format.

## How to recognise it

Files begin with the ASCII string "`NGG`".

Names other tools give it: `Nokia Group Graphics bitmap`, `deark: ngg`, `Nokia Group Graphics :ngg:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: two-tone picture after a short header |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Ringtone Tools](http://www.mikekohn.net/file_formats/ringtonetools.php)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pbmtonokia, with "`-fmt NGG`" option (write-only)

## Documentation

None found yet.

## Samples

- [KESSLER Wireless Design - Samples](http://www.kessler-design.com/wireless/samples.html)
- [dexvert samples: nokiaGroupGraphics](https://sembiance.com/fileFormatSamples/image/nokiaGroupGraphics/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have a 16-byte header, followed by pixel data in ASCII text format.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nokia_Group_Graphic), CC0
- [deark: `modules/nokia.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nokia.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 298
