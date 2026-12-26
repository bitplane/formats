---
id: flash-fla-binary
name: "Flash source document, binary (FLA, SPA)"
also_known_as: ["FLA", "FutureSplash Animator document"]
kinds: ["animation", "vector"]
extensions: ["fla", "spa"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["FutureWave Software", "Macromedia", "Adobe"]
first_released: "1996"
date_basis: "sourced: [FLA and XFL version differences](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/FLA_VERSION_DIFF.md) (FutureSplash Animator 1.0 and Flash 1.0, both 1996)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Flash source document, binary (FLA, SPA)

The working file of FutureSplash Animator and of Macromedia and Adobe Flash up to version CS4. It holds the timeline, the drawings, the library, the imported pictures and sounds and the scripts from which Flash makes the finished [SWF](../s/swf.md) film. From CS5 on, files with the same ending `.fla` are a different format, a ZIP with XML in it: see [Flash and Animate document, XML (XFL, ZIP FLA)](../f/flash-xfl.md).

## How to recognise it

- The file is an OLE2 compound file: it begins with D0 CF 11 E0 A1 B1 1A E1 (hex).
- Inside is a stream named `Contents`, next to streams with names such as `Page 1`, `Symbol 1` and `Media 1`. Flash CS4 uses names with a time stamp: `P 1 …`, `S 1 …`, `M 1 …`.
- A page or symbol stream begins with the byte 01, FF FF, two bytes for the class version (01 00), the length 08 00 and the name `CPicPage`.
- The first byte of `Contents` tells which program version the file was saved for (table under Versions).
- FutureSplash Animator used the ending `.spa`.
- A `.fla` that begins with `PK` is the later [ZIP and XML format](../f/flash-xfl.md).

## Versions and variants

The first byte of `Contents`, and the version bytes of the page, layer, frame and symbol instance objects (all hexadecimal):

| Program | Contents | Page | Layer | Frame | Instance | Shape |
| --- | --- | --- | --- | --- | --- | --- |
| FutureSplash 1, Flash 1 | 10 | 01 | 02 | 04 | 02 | 01 |
| Flash 2 | 11 | 01 | 02 | 08 | 04 | 01 |
| Flash 3 | 14 | 01 | 03 | 10 | 06 | 02 |
| Flash 4 | 1B | 02 | 08 | 12 | 07 | 02 |
| Flash 5 | 20 | 03 | 08 | 15 | 08 | 02 |
| Flash MX | 29 | 03 | 0A | 16 | 0A | 02 |
| Flash MX 2004 | 38 | 05 | 0B | 17 | 0E | 02 |
| Flash 8 | 3F | 07 | 0B | 18 | 13 | 03 |
| Flash CS3 | 43 | 07 | 0B | 1A | 13 | 06 |
| Flash CS4 | 47 | 07 | 0D | 1D | 16 | 06 |

- Text is in the Windows or Mac character set up to Flash MX and in UTF-16 from MX 2004 on.
- Flash 8 added filters, blend modes, drawing objects, line ends and joins; CS3 rectangle and oval objects; CS4 motion objects, 3D positions and bones.

## What opens it

| Program | What it does |
|---|---|
| [JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/README.md) (Java) | converts between all versions from FutureSplash 1 to CS6, in both directions, and unpacks the streams |
| [AniCraft](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/fla/src/lib.rs) (Rust, partly AI-written) | opens the older binary files, from Flash 5 on for shapes |
| [fla-viewer](https://github.com/lifeart/fla-viewer/blob/98387bb900f49bb2381a6e3f4d283285af801036/README.md) (TypeScript, partly AI-written) | plays binary and XML documents in a browser |
| [fla-decoder](https://github.com/eddiemoore/fla-decoder/blob/1d368cbb74e2a7b2d17ca4d18941e187b202b6aa/README.md) (Python, mostly AI-written) | reads Flash 8 files; its notes say they come from taking Flash 8 itself apart |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FLA and XFL version differences](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/FLA_VERSION_DIFF.md), by the author of JPEXS: what each program version added, and the version numbers.
- [ADR 0120, legacy FLA compound binary import](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/docs/adr/0120-legacy-fla-compound-binary-import.md), a description made for AniCraft without looking at Adobe's code or at other converters.
- No description by Macromedia or Adobe was found.

## Samples

None recorded yet. The JPEXS repository has test files for many versions in its folder `testdata`; they were not opened for this page.

## Original software

FutureSplash Animator (FutureWave), Macromedia Flash 1 to 8, Adobe Flash CS3 and CS4 Professional. CS5 and later save the [XML format](../f/flash-xfl.md).

## Related formats

- [SWF](../s/swf.md), the finished film that Flash makes from this file.
- [Flash Color Set](../f/flash-color-set.md), the palettes of the program.
- [Flash and Animate document, XML (XFL, ZIP FLA)](../f/flash-xfl.md), the format that took its place in 2010.
- [AniCraft project](../a/anicraft.md), a new program that opens both.

## Technical specification

Numbers have their low byte first. Lengths in drawings are in twips (1/20 pixel) unless something else is said.

#### Object streams
`Contents`, pages and symbols are written with the archive functions of Microsoft's MFC library. A page or symbol stream is one byte (01, or 00 for a lone shape) and then one object. Before each object stands a 16-bit tag:

- 0000h: no object.
- FFFFh: an object of a class not seen before in this stream. The class version (16 bits), the length of the name (16 bits) and the name follow, then the object.
- 8000h + n: an object of class number n.
- Any other number n: the object number n that was already read.
- 7FFFh: the real number follows in 32 bits, with the top bit in the place of 8000h.

Classes and objects share one count, which starts at 1. It begins again in every stream.

A text is a length byte and the characters. FFh means that a 16-bit length follows, and FFFFh there that a 32-bit length follows. UTF-16 text has FF FE FF before the length byte; the length then counts characters.

#### Drawing objects
The classes are `CPicPage`, `CPicLayer`, `CPicFrame`, `CPicShape`, `CPicSymbol` (a graphic instance), `CPicSprite` (film clip), `CPicButton`, `CPicText`, `CPicBitmap` and some rarer ones. Each begins with the same part:

- version byte: 1 up to Flash MX, 2 in MX 2004, 4 in Flash 8, 5 from CS3
- one byte of flags
- the children, tagged objects up to a tag 0000h
- version 1 and up: the transformation point, two signed 32-bit numbers; 80000000h means none
- version 3 and up: one byte, bit 0 drawing object, bit 1 oval, bit 2 rectangle
- version 4 and up: one byte, keep as bitmap

After that comes a second version byte, the one in the table above, and the fields of the class. A new version adds fields but does not move the old ones.

**Page** (Flash 8). Children are the layers, the lowest first. Then two 16-bit counters, the current frame (32 bits), and a count (32 bits) of guide lines with 8 bytes each.

**Layer** (Flash 8). Children are the key frames. Then: name; three bytes for current, hidden and locked; height (32 bits); outline colour (R, G, B, unused); show outlines (32 bits); height factor (32 bits); type byte (0 normal, 1 guide, 2 guided, 3 folder, 4 mask); the parent layer as a tagged object; open byte; byte that says the name was given by the program.

**Shape.** A matrix, then the shape data below. The matrix is a, b, c, d as signed 16.16 numbers and the shift x, y in twips, 24 bytes together.

**Frame** (Flash 8). All of a shape first, so the loose drawing of a key frame is in the frame itself, and grouped things are its children. Then: length in frames (16 bits); key mode (16 bits; low byte 0 still, 1 classic tween, 2 shape tween, in CS4 also 3 motion object and 4 pose of bones); ease (signed 16 bits); number of the sound (16 bits); volume curve, a 16-bit count and for each point the time in 1/44100 second (32 bits) and left and right volume (16 bits each, 32768 is full); repeats (16 bits); sync byte (0 event, 1 start, 2 stop, 3 stream); start and end of the sound (32 bits each); zoom (16 bits); label; script; turning mode and count (32 bits each); label type (32 bits); the object with the data of a shape tween; and more settings, among them the six ease curves with 64-bit floating numbers.

**Symbol instance.** Matrix; first frame (16 bits); play mode (16 bits: 0 loop, 1 once, 2 one frame); colour effect, from Flash 4 on with a version byte 1 (Flash 3 and older store less): then factor and offset (signed 16 bits each, a factor of 256 is 1) for alpha, red, green and blue, effect type (16 bits), percent (16 bits), colour (R, G, B, A); an old name; the number of the library item (32 bits). Flash 8 adds filters and the blend mode, CS4 a 4 × 4 matrix of 32-bit floating numbers and three angles.

**Bitmap instance.** Matrix, then the 16-bit number of the picture in `Contents`. In Flash 1 the picture itself stands here, in the layout of the last part.

#### Shape data
- version byte: 3 up to Flash 2, 4 in Flash 3 and 4, 5 from Flash 5
- number of edges (32 bits), only a hint
- number of fill styles (16 bits) and the fill styles
- number of line styles (16 bits) and the line styles
- the edges, up to a byte 00
- version 5: a count (32 bits) of cubic curves for editing, 8 signed 32-bit numbers each in Flash 8; later versions add more. They repeat what the edges say.

A fill style is a colour (R, G, B, A), a kind byte and one more byte. JPEXS takes the alpha of a style in version 3 as opaque, whatever the byte says.

- kind 00: plain colour
- kind 10h straight or 12h round gradient: matrix, number of steps (one byte, at most 15), from Flash 8 on the focal point (32 bits, of which the low 16 are a signed number in 1/255) and flags (32 bits: 1 linear RGB, 4 mirrored, 8 repeated), then for each step its place (0 to 255) and R, G, B, A. The gradient covers a square from −16384 to 16384 twips before the matrix is applied.
- kind 40h to 43h: a picture: matrix and the 16-bit number of the picture. Bit 0 set means that it is not repeated, bit 1 set that it is not smoothed.

A line style is a colour (R, G, B, A), the width in twips (16 bits) and two 16-bit words. If the first word isn't 0, the line is dashed: the first word is the length of a dash, the second the gap. Otherwise the low 3 bits of the second word give the kind (0 solid, 2 dotted, 3 ragged, 4 stipple, 5 hatched) and the bits above it the settings; bit 15 means sharp corners. From Flash 8 on there follow bytes for pixel hinting, scaling, line end (0 none, 1 round, 2 square) and join (0 miter, 1 round, 2 bevel), the miter limit (16 bits, 1/256) and a whole fill style, which is what the line is painted with.

An edge begins with a control byte:

- bits 0–1: how far the pen moves first
- bits 2–3: control point
- bits 4–5: end point
- bit 6: new styles follow
- bit 7: the style numbers are bytes, otherwise 16 bits

The styles come first, in the order line, fill 0, fill 1. Numbers count from 1 and 0 means none; the top bit of a 16-bit number only says that the edge was selected. Without bit 6 the styles of the edge before stay in force. Next the three points, each given by two bits: 0 absent; 1 two signed 16-bit numbers in 1/256 twip; 2 two signed 32-bit numbers in 1/256 twip; 3 two signed 16-bit numbers in 1/2 twip. The move is relative to where the pen stands. The control point and the end point are both relative to the pen after the move. With a control point the edge is a quadratic curve, without one a straight line. In CS3 and CS4 one more byte follows a straight line (0 or 1). The pen starts at 0, 0 and stays at the end of the last edge.

Fill 0 is the area to the left of the edge, fill 1 the one to the right. To paint a fill, a reader takes all edges with that number, turns round those on one side and joins them into closed loops.

#### Pictures
A stream `Media n` that belongs to a picture has one of two contents. An imported JPEG stands there as it is, followed by 16 bytes with its frame in twips (left, right, top, bottom). Everything else has this layout:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | version, 3 in later files |
| 1 | 1 | pixel format: 0 to 3 for 1, 2, 4 or 8 bits with a palette, 4 for 16 bits, 5 for 32 bits |
| 2 | 2 | bytes in a row |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 16 | frame in twips: left, right, top, bottom |
| 24 | 1 | version 3: 1 if there is alpha |

With a palette, a 16-bit count and the colours come next: A, R, G, B with one byte each in version 3, three 16-bit numbers for red, green and blue before that, of which the high byte counts. From version 2 on a byte then says whether the pixels are packed; version 1 always packs them, version 0 never does. Unpacked pixels follow directly. Packed pixels are one zlib stream cut into pieces: a 16-bit length and that many bytes, again and again, until a length of 0.

Rows run from top to bottom. 32-bit pixels are A, R, G, B, with the colours already multiplied by alpha; without alpha the first byte means nothing. 16-bit pixels have the high byte first, 5 bits each for red, green and blue below an unused top bit. With 1, 2 and 4 bits the leftmost pixel is in the highest bits.

#### Sounds
`Contents` has the number of samples and a format word (bit 0 stereo, bit 1 16 bits, bits 2–3 sample rate). The rate goes from 0 (5.5 kHz) to 3 (44 kHz). The stream holds plain samples without a head. If one of the bits 4 to 7 is set, it holds MP3 data of the length given in `Contents`, then one byte and a second copy of the sound as plain samples.

## Open questions and notes

- Readers don't agree about the size of the coordinates before Flash 8. fla-viewer takes them as 2560 steps in a pixel up to MX 2004 and 5120 (1/256 twip) from Flash 8 on. JPEXS uses 1/256 twip for every version and has no such rule. AniCraft also uses 1/256 twip.
- fla-decoder's notes give the end point of a curve as relative to the control point, and another order of the three style numbers. JPEXS, AniCraft and fla-viewer agree with each other on the order given here, and JPEXS and AniCraft on the points.
- Colours of half transparent pixels: JPEXS's film decompiler, which reads the same layout, treats alpha values between 1 and 254 as one too high when it takes the multiplication back; AniCraft divides by the stored alpha.
- The scripts of Flash 1 to MX are stored as lists of actions and changed from version to version. They are left out here, as are text fields, video and components.
- Two endings are shared with other formats: `.spa` is also used for particle files on the Nintendo DS, and `.fla` for the [films of Little Big Adventure](../l/little-big-adventure-fla.md).
- Still to find: ActionScript records of Flash 1 to MX described
- Still to find: text, video and component records described

## Sources

- [Object decoders in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/reader/DefaultFlaDecoders.java)
- [Contents reader in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/reader/BinaryFlaReader.java)
- [Shape decoder in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/reader/ShapeDataDecoder.java)
- [Line styles in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/reader/FlaStrokeStyle.java)
- [Instance decoder in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/reader/InstanceRecordDecoder.java)
- [Bitmap decoder in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/reader/BitmapRecordDecoder.java)
- [Bitmap writer in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/exporter/XflBitmapWriter.java)
- [Sound and video decoder in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/reader/MediaPayloadRecordDecoder.java)
- [Table of version numbers in JPEXS FLA Convert](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/src/com/jpexs/flash/fla/converter/FlaFormatVersion.java)
- [Shape reader of AniCraft](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/fla/src/shape.rs)
- [Library reader of AniCraft](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/fla/src/library.rs)
- [Shape decoder of fla-viewer](https://github.com/lifeart/fla-viewer/blob/98387bb900f49bb2381a6e3f4d283285af801036/src/binary-shape-decoder.ts)
- [Notes on fixes in fla-viewer](https://github.com/lifeart/fla-viewer/blob/98387bb900f49bb2381a6e3f4d283285af801036/docs/binary-fla-fixes.md)
- [Wikipedia: Adobe Animate](https://en.wikipedia.org/wiki/Adobe_Animate)
- [FLA and XFL version differences](https://github.com/jindrapetrik/jpexs-fla-convert/blob/d83b2cdfa8d8aa81afcee9eac5fe012248a00e8b/FLA_VERSION_DIFF.md)
- [ADR 0120, legacy FLA compound binary import](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/docs/adr/0120-legacy-fla-compound-binary-import.md)
