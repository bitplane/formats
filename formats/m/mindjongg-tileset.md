---
id: mindjongg-tileset
name: "Mindjongg tileset"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ipg"]
mime_types: []
platforms: []
developers: []
first_released: "<=2001"
date_basis: "sourced"
registry_ids:
  just_solve: "Mindjongg tileset"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mindjonggIPG"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Mindjongg tileset

Mindjongg (also written MindJongg) is a Mahjong Solitaire video game, developed by Minder Technology. It is for 32-bit Windows, 1998-2006 era.

The later versions of Mindjongg have a native .IPG format for tile set graphics, and may include an editor. It's undetermined whether IPG was introduced in version 6, or version 5.

Mindjongg was originally named Shanghai 97. The versions that use IPG format are all named Mindjongg.

## How to recognise it

The IPG version used by v6.x starts with bytes `05 49 50 4b 30 31`, which contains ASCII "`IPK01`".

The IPG version used by v7.x starts with bytes `05 00 00 00 49 00 50 00 4b 00 30 00 33 00`, which contains the [UTF-16](https://fileformats.archiveteam.org/wiki/UTF-16)-encoded string "`IPK03`".

Names other tools give it: `Mindjongg :ipg:`, `deark: mindjongg`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark (C, open source) | unpacks the pictures inside: takes out the tile pictures, which are ordinary BMP, GIF, JPEG or TGA |
| XnView | named in its format list, depth unknown |
| deark | stored pictures only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Mindjongg with IPG support:
- Mindjongg 6.0: [Twilight 63](https://archive.org/details/dvdrom-twilight-063) → Games/124/... (or  [at DiscMaster](https://discmaster.textfiles.com/browse/41776/TWILIGHT63B.ISO/Games/124))
- [Mindjongg 6.2 (Wayback Machine archives)](https://web.archive.org/web/20051201000000*/<http://www.mindertech.com/product/mindjongg6.2.zip)>
- [Mindjongg 7.0 (Wayback Machine archives)](https://web.archive.org/web/20120401000000*/<http://www.mindertech.com/product/mindjongg7.0.5.zip)>

Other Mindjongg / Shanghai 97 (for reference):
- Shanghai 97 v1.0: [Hot Shareware 35](https://archive.org/details/hot-shareware-cd35) → ficheros/9GAME/SH97_10.ZIP
- Mindjongg 2.0: <https://discmaster.textfiles.com/browse/40908/MULTICD4.BIN/mgg_201>
- Mindjongg 4.0: [PC-Mania 10](https://archive.org/details/pc-mania-2a-epoca-10) → Pcmania_Ep2_10_CD-Top_Shareware.iso → ficheros/w95_jueg/mg401ehc.zip

Other:
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (Has at least partial support for decoding the graphics.)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Archives of Minder Technology website](https://web.archive.org/web/20121001000000*/<http://www.mindertech.com/)>

## Samples

- Mindjongg versions that support IPG include a handful of such files, though installation may be needed.
- <https://discmaster.textfiles.com/browse/41776/TWILIGHT63B.ISO/Games/124/DATA1.CAB/Tileset>
- [dexvert samples: mindjonggIPG](https://sembiance.com/fileFormatSamples/image/mindjonggIPG/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Minder Technology also released MJ (Network Mahjong), a different Mahjong game. So, one should avoid abbreviating Mindjongg as "MJ". MJ does not appear to use IPG format. Some Mindjongg distribution filenames start with "mg" (not "mj").

### Format details

An IPG file contains embedded image files in standard formats. Supported formats include [BMP](../b/bmp.md), [GIF](../g/gif.md), [JPEG](../j/jpeg.md), and [TGA](../t/tga.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Mindjongg_tileset>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mindjongg_tileset), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 280
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 459
