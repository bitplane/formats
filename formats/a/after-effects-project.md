---
id: after-effects-project
name: "Adobe After Effects project"
also_known_as: ["AEP", "AEPX"]
kinds: ["animation"]
extensions: ["aep", "aepx"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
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
needs: ["samples", "versions", "date"]
---

# Adobe After Effects project

The project format of Adobe After Effects, a program for moving graphics and film effects. A project holds the compositions with their layers, key frames, masks, shapes, texts and effects. Pictures, films and sounds are not in it: the project only says where they are.

There are two forms. `.aep` is binary and built from chunks. `.aepx` holds the same chunks as XML.

## How to recognise it

`.aep` begins with the four letters `RIFX`, a 4-byte size (high byte first) and the letters `Egg!`.

`.aepx` is an XML text with the root `AfterEffectsProject` and the name space `http://www.adobe.com/products/aftereffects`.

## Versions and variants

The first two bytes of the chunk `head` are the main version of the file. After Effects refuses a file whose number is higher than its own.

| Number | Program |
|---|---|
| 92 | CC 2018 |
| 93 | CC 2019 to 2022 |
| 94 | 2023 |
| 95 | 2024 |
| 96 | 2025 |
| 97 | 2026 |

Files before number 92 (projects of CC 12.0, for example) keep an expression in a chunk `expr`, a text with a zero byte at the end, and not in `Utf8`. Otherwise no description of older versions was found. `.aepx` says `majorVersion="1" minorVersion="0"`, which isn't the version of the program.

## What opens it

| Program | What it does |
|---|---|
| [py-aep](https://github.com/forticheprod/py-aep/blob/ce835f24ec33ea3a9d7945a116ac19c6b4e3ffdc/docs/file_format.md) (Python) | reads and changes projects |
| [aftereffects-aep-parser](https://github.com/boltframe/aftereffects-aep-parser/tree/cdc61856c1dbe035f5a6754c61864a30cd3756b6) (Go) | reads the items, the compositions and the layers |
| [craft-libs](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/aep/docs/aep-format.md) (Rust, partly AI-written) | reads projects for the program EffectCraft |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The file format, from the project py-aep](https://github.com/forticheprod/py-aep/blob/ce835f24ec33ea3a9d7945a116ac19c6b4e3ffdc/docs/file_format.md): the fullest description, made from about 1,350 projects and tests with the program. Some of its later commits name an AI assistant.
- [Notes on the format from craft-libs](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/aep/docs/aep-format.md): made from their own sample files, partly with AI help.
- [The Go reader](https://github.com/boltframe/aftereffects-aep-parser/tree/cdc61856c1dbe035f5a6754c61864a30cd3756b6): much smaller, but written on its own.
- [Research on `.aepx`](https://github.com/inlife/aftereffects-project-research/blob/9f94f5a5dcb38f3ca2dba98c681afbbcfd287cf4/project.md): how the XML form and the chunks belong together.

## Samples

None recorded yet.

## Original software

- [After Effects on Wikipedia](https://en.wikipedia.org/wiki/Adobe_After_Effects): first released in January 1993 by CoSA, later by Aldus, since 1994 by Adobe.

## Related formats

- [Motion Graphics template](../m/motion-graphics-template.md): a ready title for Premiere Pro, which can hold such a project.
- [EffectCraft project](../e/effectcraft-ecproj.md): the project format of a program that also reads this one.
- [Lottie](../l/lottie.md): animations as JSON, often made from such projects.
- [Adobe Illustrator Artwork](../a/adobe-illustrator-artwork.md), [Photoshop pattern (PAT)](../p/photoshop-pattern.md): other formats by Adobe.

## Technical specification

All numbers have the high byte first, except for the few fields that are named below.

**Chunks.** 4 letters, a 4-byte size and the content. If the size is odd, one zero byte follows that isn't counted. A `LIST` has 4 more letters for its kind at the start of the content, then chunks. The outermost chunk is `RIFX` with the kind `Egg!`. After its end there may be an XMP text up to the end of the file. The kind `btdk` is an exception: it holds a text, not chunks. A few chunks (`tdsn`, `pdnm`, `fnam`, `vfdn`, `RCom`) hold another chunk, `Utf8`, without the letters for a kind. Text is in `Utf8` chunks.

**XML form.** Every chunk is an element with the chunk's letters as its name. The bytes are in the attribute `bdata` as hexadecimal digits. A list is an element with the name of its kind. The added zero byte after odd sizes and a space at the end of a name are left out. A `Utf8` chunk is written as `<string>`, and the numbers in `numS` and `ppSn` are written as text in the same way. `btdk` is written as hexadecimal digits. The JSON text with the place of a file (`alas`) becomes an element `fileReference` with attributes. The XMP text is in `ProjectXMPMetadata`.

**Head.** `head` has 20 bytes: main version (2), minor version (2), a word with the version of the program (4), a fixed value (4), the next free item number (4) and a counter of changes (4). In the word with the version, from the highest bit: bits 30–26 the upper part of the program's main version (times 8), bits 25–22 the system (12 = Windows, 14 = macOS), bits 21–19 the lower part of the main version, bits 18–15 the minor version, bits 14–11 the correction, bit 9 set for a finished release, bits 7–0 the build. Byte 15 of `nhed` gives the depth of the colours: 0 = 8 bits, 1 = 16 bits, 2 = 32 bits per channel.

**Items.** `LIST Fold` holds a `LIST Item` for every item of the project window. Its `idta` begins with the kind (2 bytes: 1 = folder, 4 = composition, 7 = footage) and has the item's number at 16 (4 bytes). The name is in the `Utf8` chunk after it. For footage this is usually empty and the name of the file counts. Plain colour areas and placeholders have their name in `opti`. What a folder holds is in `LIST Sfdr`.

**Composition (`cdta`).**

| Offset | Size | Meaning |
|---|---|---|
| 4 | 4 | units of time per frame |
| 8 | 4 | units of time per second; divided by the field before it, this gives the frames per second |
| 20 | 4 + 4 | current time, as a fraction |
| 28 | 4 + 4 | start of the work area |
| 36 | 4 + 4 | end of the work area; all bits set = the whole length |
| 44 | 4 + 4 | length |
| 52 | 3 | background colour: red, green, blue |
| 140 | 2 | width |
| 142 | 2 | height |
| 144 | 4 + 4 | shape of a pixel, as a fraction |
| 156 | 4 | frames per second, 16 bits before and 16 after the point |
| 172 | 4 | opening of the shutter in degrees |

**Footage.** `LIST Pin ` holds `sspc`: 4 letters for the kind of source at 22 (`Soli` = plain colour area, `png!`, `8BPS`, `MOoV` and so on; zeros = placeholder), the width at 30 and the height at 34 (each 4 bytes), and the frames per second at 58 with the part after the point in the next two bytes. The place of the file is a JSON text in `LIST Als2`, chunk `alas`, with the field `fullpath`. `opti` holds data for the kind of file. For a plain colour area these are, from byte 10, alpha, red, green and blue as 4-byte floating point numbers, and the name from byte 26.

**Layers.** A composition has one `LIST Layr` per layer, the top one first. The chunk `ldta` has 160 bytes, and 164 from version 2023 on.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of the layer |
| 4 | 2 | quality: 0 = outlines, 1 = draft, 2 = best |
| 8 | 4 | stretch in time: this number divided by the one at 108 (4 bytes); negative = backwards |
| 12, 20, 28 | 4 + 4 each | start, in point and out point as fractions; the last two count from the start of the layer |
| 37–39 | 3 | switches, for example (byte 38) 02h = adjustment layer, 04h = 3D, 80h = null object; (byte 39) 01h = picture on, 02h = sound on, 04h = effects on, 20h = locked |
| 40 | 4 | number of the source item, 0 = none |
| 64 | 32 | name, cut off at 31 bytes; the whole name is in a `Utf8` chunk |
| 99 | 1 | blend mode, for example 2 = normal |
| 107 | 1 | matte: 0 = none, 1 = alpha, 2 = alpha inverted, 3 = brightness, 4 = brightness inverted |
| 131 | 1 | kind: 0 = picture or sound, 1 = light, 2 = camera, 3 = text, 4 = shapes, 5 = 3D model |
| 132 | 4 | number of the parent layer, 0 = none |
| 160 | 4 | number of the layer used as matte, only in the longer form |

**Properties.** Everything that can be animated is a tree of `LIST tdgp`. In it, a `tdmn` (40 bytes, for example `ADBE Transform Group`) gives the inner name of the property, and the next chunk is its content. `ADBE Group End` ends the list. A single property is a `LIST tdbs`: `tdb4` (124 bytes, begins with DBh 99h) has the number of values at 2 and the switches at 4. If nothing moves, `cdat` holds the value as 8-byte floating point numbers. A colour is alpha, red, green and blue, each from 0 to 255. Otherwise there is a `LIST list` with `lhd3` (begins with 00h D0h 0Bh EEh, number of key frames at 8, size of one at 16) and `ldat` with the key frames. An expression is in a `Utf8` chunk after it. Properties that still have their first value are left out. Opacity and scale are fractions, so 1 is 100 %.

**Key frame.** Time (4 bytes, signed, from the start of the layer), two bytes for the way in and out (1 = linear, 2 = curve, 3 = hold) and 2 bytes of switches. Then follow 8-byte floating point numbers. For a plain property these are the value, the speed and the influence on the way in, and the same two on the way out.

**Outlines.** Masks and shapes are in `LIST om-s`, with one `LIST shap` per key frame. Its chunk `shph` has a switch at byte 3 (bit 3 set = open) and a box: left, top, right, bottom as 4-byte floating point numbers from byte 4. The points are pairs of 4-byte floating point numbers, x and y, as fractions of this box. The box of a mask is itself in fractions of the size of the source. For text layers, shape layers and the paths of shapes it is in pixels. There are three pairs for every point: the point, the handle that leaves it, and the handle that arrives at the next point. The last arriving handle belongs to the first point. An open outline stores the handles for the missing last piece too, but they aren't used.

**Text.** The chunk list `btdk` holds a text in the manner of a PDF dictionary with numbers as names. The strings in it are UTF-16 with a byte order mark.

## Open questions and notes

- Many fields are marked as unknown in all the descriptions, and some data of the plug-ins that read files isn't explained.
- After Effects itself expects the chunks in a fixed order. It passes over chunks it doesn't know, but reports missing data if one is missing or in the wrong place.
- Where the Go reader looks for the frames per second of footage, it agrees with py-aep. The notes from craft-libs read bytes 60 to 63 of `sspc` as one number for the depth of the picture. According to py-aep, bytes 60 and 61 belong to the frames per second and only 62 and 63 give the depth.
- Templates (`.aet`) were not looked at.
- Still to find: versions before CC 2018

## Sources

- Date: no source
- [The file format, from the project py-aep](https://github.com/forticheprod/py-aep/blob/ce835f24ec33ea3a9d7945a116ac19c6b4e3ffdc/docs/file_format.md)
- [Notes on the format from craft-libs](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/aep/docs/aep-format.md)
- [The Go reader](https://github.com/boltframe/aftereffects-aep-parser/tree/cdc61856c1dbe035f5a6754c61864a30cd3756b6)
- [Research on `.aepx`](https://github.com/inlife/aftereffects-project-research/blob/9f94f5a5dcb38f3ca2dba98c681afbbcfd287cf4/project.md)
