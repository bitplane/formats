---
id: nitrogen-fingers-paint
name: "Nitrogen Fingers Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["nfp"]
mime_types: []
platforms: []
developers: []
first_released: "~2012"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Nitrogen Fingers Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# Nitrogen Fingers Paint

Nitrogen Fingers Paint (NFP) is a simple [text](https://fileformats.archiveteam.org/wiki/text) file format used by [ComputerCraft](https://computercraft.cc) to store images.

CraftOS's `paint` program allows for easy editing of these files with a GUI.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| CC: Tweaked paintutils | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [ComputerCraft:Tweaked's CraftOS paintutils Implementation (lua)](https://github.com/SquidDev-CC/CC-Tweaked/blob/66e42e0817484702d3be7ab880e60246097f7ecb/src/main/resources/data/computercraft/lua/rom/apis/paintutils.lua#L50)
  - Note: Lua lists start at 1 so `2x-1` is used when generating the lookup table.
- [ComputerCraft:Tweaked Wiki's Colour table](https://tweaked.cc/module/colors.html) (Paint/Blit column)
- [CraftOS-Standards](https://github.com/oeed/CraftOS-Standards/blob/master/standards/4-paint.md) (Poorly documented)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

An NFP file consists of a text file containing a [hex](https://en.wikipedia.org/wiki/hexadecimal) character for each pixel.

Each pixel's character must be in the range <abbr title="0123456789abcdef">`0-f`</abbr> and be lowercase,
any other characters (including capital <abbr title="ABCDEF">`A-F`</abbr>) are treated as fully transparent pixels.

The newline (`\n`) character moves to the beginning of the next row.
Due to the nature of this, it is possible to have rows of different length and therefore means that nonsquare images can be created.

Whilst any unrecognised character is treated as a transparent pixel, it is recommended that a space be used.
CraftOS's `paint` program automatically converts all transparent pixels to a space when saved.

#### Colours

To calculate a colour for a given value do `2x` and then treat it as a 24-bit RGB value (8 bits for each of red, green and blue).

It is recommended that a lookup table be generated for performance.

#### Pixel aspect ratio

CraftOS's `paintutils` library (and therefore `paint`) uses character mode for displaying images, meaning one image "pixel" is a character cell.
Character cells are at a 2:3 aspect ratio, 12×18 real pixels in size.

### Example

```
        c␤
   eeeeec␤
  eeeeeee␤
 eeeeeeeee␤
  ccccccc␤
  c33cc5c␤
  ccccc5c␤
fffffffffff␤
```

| NFP | PNG | PNG (nonsquare) |
|---|---|---|
| ` ` `` | \|  | \|  |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Nitrogen_Fingers_Paint), CC0
- <https://tweaked.cc/module/paintutils.html>
