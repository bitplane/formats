---
id: glowicons
name: "GlowIcons"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["info"]
mime_types: []
platforms: ["Amiga"]
developers: ["Matt Chaput"]
first_released: "~1999"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "GlowIcons"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["glowIcon"]
opened_by: "library"
status: researched
needs: ["date"]
---

# GlowIcons

GlowIcons (or Glow Icon) is the native icon file format for AmigaOS 3.5–4.0. It is sometimes known as OS35 images or OS3.5 extension icons.

A GlowIcons image is usually 46×46 pixels, with up to 256 colors.

See [Amiga Workbench icon](../a/amiga-workbench-icon.md) for more information about Amiga icons.

## How to recognise it

As with all the Amiga Workbench icon formats, files begin with bytes `0xE3 0x10`.

The ASCII string "`FORM`" appears somewhere in the file, followed (with 4 intervening bytes) by "`ICON`".

Names other tools give it: `Amiga GlowIcon`, `deark: amigaicon (Amiga Workbench Icon, GlowIcons)`.

## Versions and variants

Used by AmigaOS 3.5, 3.9 and 4.0 (Wikipedia).

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| [amigainfo](https://pypi.org/project/amigainfo/) (Pillow plugin) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Amiga Icon Formats](http://www.evillabs.net/index.php/Amiga_Icon_Formats), 2002: full description
- [Wikipedia: NewIcons](https://en.wikipedia.org/wiki/NewIcons), which also covers GlowIcons

## Samples

- <http://www.amiga-look.org/category/glowicons>
- Some of the icons at <http://aminet.net/pix/icon>
- [dexvert samples: glowIcon](https://sembiance.com/fileFormatSamples/image/glowIcon/)

## Original software

- AmigaOS 3.5 and later

## Related formats

- [Amiga Workbench icon](../a/amiga-workbench-icon.md): the older format, also in the file
- [NewIcons](../n/newicons.md): another extension of it

## Technical specification

What the ArchiveTeam wiki says:

### Format

A GlowIcons file is (more or less) a valid [original format](https://fileformats.archiveteam.org/wiki/Amiga_Workbench_icon) icon file. It contains an icon in the old format, which will be displayed by applications that don't support GlowIcons format. This icon may be a placeholder (a blank 1×1 or 4×4 icon is common), a generic icon, or a low-quality version of the real icon.

A GlowIcons file can also contain an icon in [NewIcons](../n/newicons.md) format, to be used by applications that support NewIcons but not GlowIcons.

Starting at the position where a file in the original format would be expected to end, the real GlowIcons data begins. Locating this position in the file is nontrivial.

The GlowIcons data is in [IFF](https://fileformats.archiveteam.org/wiki/IFF) format, and so begins with the ASCII string "`FORM`".

The block starts with `FORM`, its size without these 8 bytes (4 bytes, high byte first), and `ICON`. Chunks with a name, a size and data follow; an odd size is followed by a byte of filling.

- `FACE`: width - 1, height - 1, flags (bit 0: no frame), aspect ratio (upper 4 bits x, lower 4 bits y), 1 byte each, then the size of the largest palette in bytes - 1 (2 bytes).
- `IMAG`, one for each image: number of the clear colour, number of colours - 1, flags (bit 0: there is a clear colour, bit 1: there is a palette), packing of the image and of the palette (0 plain, 1 packed), bits per pixel, 1 byte each. Then the size of the image data - 1 and of the palette data - 1, 2 bytes each, then the image and the palette (red, green, blue). The second image may leave out its palette and use that of the first.

The icon usually consists of two images. By convention, the second image is outlined with a yellow "glowing" effect.

Each image or palette may be compressed, using a variant of [PackBits](https://fileformats.archiveteam.org/wiki/PackBits) compression. It is a stream of bits, highest first: a control value always has 8 bits, but a pixel only as many as the image has bits per pixel (8 for the palette). 0 to 127: the next value + 1 pixels are plain. 128: nothing. 129 to 255: the next pixel, 257 - value times. In a plain image each pixel has a whole byte. From [Stöcker's description](http://www.evillabs.net/index.php/Amiga_Icon_Formats).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GlowIcons), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 21
- [Wikipedia: NewIcons](https://en.wikipedia.org/wiki/NewIcons)
