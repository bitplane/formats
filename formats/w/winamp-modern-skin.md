---
id: winamp-modern-skin
name: "Winamp modern skin (WAL)"
also_known_as: ["Winamp 3 skin", "Winamp 5 skin", "Wasabi skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["wal"]
mime_types: []
platforms: ["Windows"]
developers: ["Nullsoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "official document", "samples"]
---

# Winamp modern skin (WAL)

A skin for the music player Winamp from version 3 on. It is a ZIP archive with pictures, fonts, small programs and XML files that say how the windows are built from them.

## How to recognise it

A ZIP archive with a file `skin.xml`. Its outermost element is `WinampAbstractionLayer` or `WasabiXML`, with the version of the format in `version`.

## Versions and variants

- The older kind for Winamp 2 is another format, see [Winamp 2 skin](../w/winamp-2-skin.md)

## What opens it

| Program | What it does |
|---|---|
| - [walkit](https://github.com/mattijsf/walkit) | draws the skins and runs their programs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- walkit, [runtime/build.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/runtime/build.rs): code that reads the elements
- walkit, [runtime/resources.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/runtime/resources.rs): how pictures and colours are found
- walkit, [draw.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/draw.rs): letters and tints
- walkit, [info.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/info.rs) and [maki/parser.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/maki/parser.rs): facts about a skin, and its programs
- walkit, [archive.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit-trace/src/archive.rs): how the archive is opened
- walkit, [gui.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/gui.rs): how colours are written

## Samples

None recorded yet.

## Original software

- Winamp 3 and 5

## Related formats

- [Winamp 2 skin](../w/winamp-2-skin.md)

## Technical specification

The files can lie at the top of the archive or all in one folder.

**XML files.** Reading starts with `skin.xml`. `<include file="…"/>` is replaced by the content of that file; the path counts from the folder of the file it stands in, otherwise from the top of the skin. Identifiers don't distinguish capital and small letters.

**`skininfo`** has `name`, `version`, `author`, `comment`, `email`, `homepage` and `screenshot`.

**Pictures and colours:**

| Element | Attributes |
| --- | --- |
| `bitmap` | `id`, `file`, `x`, `y`, `w`, `h`, `gammagroup`: a part of a picture file. Without x and y it starts at 0,0, without w and h it goes to the edge of the picture |
| `bitmapfont` | `id`, `file`, `charwidth` (5 if missing), `charheight` (6), `hspacing` and `vspacing` (0) |
| `truetypefont` | `id`, `file` |
| `color` | `id`, `value`, `gammagroup` |
| `elementalias` | `id`, `target`: a second name for a `bitmap` |
| `gammaset` | `id`, with elements `gammagroup` in it: a colour scheme |

- The `value` of a colour is `r,g,b` with 0 to 255, `#rrggbb`, `white`, `black`, or the `id` of another colour.
- If the name of a picture file is `$solid`, there is no file: the program makes an area of one colour from `w`, `h`, `color` and `alpha`.
- The `file` of a `bitmapfont` can also be the `id` of a `bitmap`. Then the letters begin at its x and y.
- The first `gammaset` is the one in use at the start.

**Letters in a picture font.** They stand in cells of the same size, capital and small letters alike. The first row has a to z, `"` and `@`. The second has 0 to 9, `…`, `.`, `:`, `(`, `)`, `-`, `'`, `!`, `_`, `+`, `\`, `/`, `[`, `]`, `^`, `&`, `%`, `,`, `=`, `$`, `#`. The space isn't drawn.

**Tints.** A `gammagroup` in a `gammaset` has `id`, `value` with three numbers for red, green and blue, `gray` and `boost`. For each pixel:

1. `gray` 1: all three colours become the largest of them. `gray` 2: they become the average.
2. `boost` 1: colour / 2 + 128. `boost` 2: (colour + 32) × 4.
3. Colour × (1 + number / 4096), limited to 0 to 255.

A `color` without `gammagroup` takes the group `Text`.

**Windows.** A `container` is a window, `layout` one form of it. In these lie `layer` (a picture), `animatedlayer`, `button`, `slider`, `text`, `songticker`, `status`, `vis` and others. A `groupdef` is a group of elements that can be used again.

**Programs.** `script` names a `.maki` file. It begins with `FG`, a number of 2 bytes (1027 in the files seen) and the version (4 bytes), low byte first. Tables of classes, functions, variables, texts and events follow, then the code.

## Open questions and notes

- The code puts `â`, `ö`, `ä`, `?` and `*` into the second row of a picture font, one empty cell after the `#`. In the skins of Winamp 2 these signs are in a third row, so this looks like a slip.
- This rests on one reader. Others exist but weren't compared.

## Sources

- Date: no source
- [runtime/build.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/runtime/build.rs)
- [runtime/resources.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/runtime/resources.rs)
- [draw.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/draw.rs)
- [info.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/info.rs)
- [maki/parser.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/maki/parser.rs)
- [archive.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit-trace/src/archive.rs)
- [gui.rs](https://github.com/mattijsf/walkit/blob/9d67e806067c74942bd4878af400f890e7817c67/crates/walkit/src/gui.rs)
