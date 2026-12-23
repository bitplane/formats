---
id: oric-hires-screen
name: "Oric HIRES screen"
also_known_as: []
kinds: ["raster"]
extensions: ["hrs", "hir", "tap"]
mime_types: []
platforms: ["Oric"]
developers: []
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: "Oric HIRES screen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hrs"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Oric HIRES screen

Oric HIRES screen format refers to certain files containing graphics for the Oric 8-bit home computer system. The Oric's HIRES screen mode is 240×200 pixels, 8 colors.

## How to recognise it

Raw files are (usually?) 8000 bytes in size.

TAP graphics files start with a variable number of 0x16 bytes, then 0x24. The next 8 or 9 bytes can probably help identify the format; one possibility is `00 ff 80 00 bf 3f a0 00`.

See also [TAP (Oric)](https://fileformats.archiveteam.org/wiki/TAP_(Oric)).

Names other tools give it: `Oric Tape Image`, `Hires Oric :otap:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 8,000-byte screens with a tape header or without |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView) - Supports TAP and raw format. Raw files must have an extension of ".hir".
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL) - Supports raw format (.hrs or .hir). (It's unclear if it supports TAP.)
- [PictConv](https://osdk.org/index.php?page=documentation&subpage=pictconv)
- [img2oric](http://caca.zoy.org/browser/www/img2oric/img2oric.c?rev=2847) (write-only)
- <http://caca.zoy.org/wiki/libpipi/oric>

## Documentation

None found yet.

## Samples

- <https://norayr.am/RetroComputing/Oric/Magritte/Magritte.html>
- <http://oric-soft.bedroomlan.org/files/DISKS/> → images*.zip → ...
- <https://discmaster.textfiles.com/browse/11986/2007-01-13_www.messroms.de.zip/ORIC1/IMAGES> → *.ZIP → *.tap
- [dexvert samples: hrs](https://sembiance.com/fileFormatSamples/image/hrs/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### TAP format

HIRES files may be "raw", with no header, or they may use a profile of Oric's [TAP (tape image)](https://fileformats.archiveteam.org/wiki/TAP_(Oric)) format as a container.

### Format details

Attention is called to this "probable bug" in some versions of img2oric:
- <http://caca.zoy.org/changeset/2847>

This may have resulted in some bad TAP graphics files in the wild ([example](http://caca.zoy.org/raw-attachment/wiki/libpipi/oric/output.tap)).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Oric_(computer)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Oric_HIRES_screen), CC0
- [recoil: `recoil.fu` line 5751](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5751)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 312
