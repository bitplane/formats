---
id: newicons
name: "NewIcons"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["info"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NewIcons"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["newIcon"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# NewIcons

NewIcons (or NewIcon) is an icon file format associated with the NewIcons software for Amiga computers. NewIcons is a popular third-party utility that adds support for higher-quality icons.

The standard size for NewIcons images is 36×40 pixels, though other sizes are common. They can have up to about 255 colors. Unlike the original icon format, the colors are not determined by the user's chosen color scheme.

See [Amiga Workbench icon](../a/amiga-workbench-icon.md) for more information about Amiga icons.

## How to recognise it

As with all the Amiga Workbench icon formats, files begin with bytes `0xE3 0x10`.

The ASCII string "`*** DON'T EDIT THE FOLLOWING LINES!! ***`" appears somewhere in the file.

Make sure the file is not actually in [GlowIcons](../g/glowicons.md) format.

Names other tools give it: `Amiga NewIcon`, `deark: amigaicon (Amiga Workbench Icon, NewIcons)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads |
| deark | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [NewIcons46.lha](http://aminet.net/package/util/wb/NewIcons46): The NewIcons software
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) - Supports some but not all NewIcons files
- [deark](https://entropymine.com/deark/)

## Documentation

- <http://www.evillabs.net/index.php/Amiga_Icon_Formats>

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/NewIcons)

## Samples

- Some of the icons at <http://aminet.net/pix/icon>
- <http://cd.textfiles.com/zoom2/graphics/icon_related/newiconsv2/icons/>
- [dexvert samples: newIcon](https://sembiance.com/fileFormatSamples/image/newIcon/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

A NewIcons file is (more or less) a valid [original format](https://fileformats.archiveteam.org/wiki/Amiga_Workbench_icon) icon file. It contains an icon (or a pair of icons) in the old format, which will be displayed by applications that don't support NewIcons format. For some reason, in practice this icon is often a blank 5×5 8-color image.

Icon files can contain a table of strings called "ToolTypes". NewIcons abuses this data structure by storing the actual image data in it. Locating the ToolTypes table is nontrivial.

In a NewIcons file, one of the strings in the table (usually the first one) is a single space: "` `". The next string is the message "`*** DON'T EDIT THE FOLLOWING LINES!! ***`". Later strings contain the NewIcons data, which includes the image dimensions, and the palette and pixel data.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NewIcons), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 21
