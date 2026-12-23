---
id: pixart
name: "PixArt"
also_known_as: []
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: ["Atari Falcon"]
developers: ["Crazy Bits"]
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "PixArt"
  pronom: ["fmt/1745"]
  wikidata: []
  loc: []
  dexvert: ["pixArt"]
opened_by: "open tool"
status: researched
needs: []
---

# PixArt

PixArt is a graphics program for the Atari line of computers.

## How to recognise it

`.pix` files begin with ASCII "`PIXT`".

Names other tools give it: `PixArt bitmap`.

## Versions and variants

| Version | Header |
|---|---|
| 1 | 14 bytes |
| 2 | 16 bytes; one more field, purpose unknown |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads both versions, 1 to 32 bits per pixel; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [PixArt v4.52](https://www.atariuptodate.de/en/564/pixart)
- [PixArt_file_format](https://www.atari-forum.com/index.php/PixArt_file_format)
- [Atari Forum Wiki copy at temlib.org](https://temlib.org/AtariForumWiki/index.php/PixArt_file_format)

## Samples

- [dexvert samples: pixArt](https://sembiance.com/fileFormatSamples/image/pixArt/)

## Original software

- [PixArt 4.52](https://www.atariuptodate.de/en/564/pixart), freeware, by Crazy Bits

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

```
1 long           file ID 'PIXT'
1 word           version, $0001 or $0002
1 byte           type, 0 to 2 depending on number of planes, see below
1 byte           number of planes
1 word           xres (always a multiple of 16)
1 word           yres
1 word           unknown
1 word           unknown (version $0002 only)
--------------
14 or 16 bytes   total for header

3*n bytes        palette, only for bit depths 2, 4, 8
                   3 bytes per entry in RGB order (0-255)

???? bytes       image data:
                   bit depth 1
                     type = 1, planar
                   bit depths 2, 4, 8
                     type = 0, chunky
                     type = 1, planar 
                   bit depth 16 is always chunky:
                     type = 0, xRRRRRGGGGGBBBBB
                     type = 1, RRRRRGGGGGGBBBBB (Falcon)
                     type = 2, GGGBBBBBxRRRRRGG (word swapped)
                   bit depth 24 is always chunky:
                     type = 0, BGR
                     type = 1, RGB
                   bit depth 32 is always chunky:
                     type = 0, ARGB
```

## Open questions and notes

None recorded yet.

## Sources

- Date: an article on PixArt appeared in TOS 06/1993, listed by [Atari Up To Date](https://www.atariuptodate.de/en/564/pixart)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PixArt), CC0
- [recoil: `recoil.fu` line 14987](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14987)
- <https://www.atariuptodate.de/en/564/pixart>
