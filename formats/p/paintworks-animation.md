---
id: paintworks-animation
name: "Paintworks animation"
also_known_as: []
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["Apple IIGS"]
developers: []
first_released: "<=1988"
date_basis: "sourced limit: version 1.0 of Paintworks Gold"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["paintWorksAnimation"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Paintworks animation

Animations for the Apple IIGS from the paint program Paintworks Gold and others. A file has one full screen and then only the changes from frame to frame.

## How to recognise it

File type `$C2` with the auxiliary type `$0000` on the Apple. The file has no fixed beginning; it is longer than 32,776 bytes, and the number at offset 32,768 is usually its length without the first 32,776 bytes.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [CiderPress II](https://github.com/fadden/CiderPress2) (open source, C#) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Paintworks Animation](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/PaintworksAnim-notes.md), after work by Antoine Vignau

## Samples

None found yet.

## Original software

- [Paintworks Gold 1.0](https://archive.org/details/a2gs_Paintworks_Gold_v1.0_1988_Activision), Apple IIGS, 1988, Activision
- [Paintworks Gold 1.5](https://archive.org/details/wozaday_Paintworks_Gold_IIgs), Apple IIGS, copies of the original disks and scans; by Luc Barthelet, Henri Lamiraux, Paul Zuzelo and Sydney Williams
- [Paintworks Gold 1.5](https://archive.org/details/e2gs_0737_Paintworks_Gold_v1.5), Apple IIGS
- [Paintworks Plus](https://archive.org/details/a2gs_Paintworks_Plus_1986_Activision), Apple IIGS, 1986, the program before it
- [Paintworks Plus 1.2](https://archive.org/details/e2gs_0225_Paintworks_Plus_v1.2), Apple IIGS

## Related formats

- [Apple IIGS super hi-res screen dump](../a/apple-iigs-super-hi-res-screen-dump.md): the kind of screen that it starts with
- [Paintworks (Atari)](../p/paintworks.md): another program with this name

## Technical specification

The low byte comes first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32,768 | a super hi-res screen, not packed |
| 32,768 | 4 | length of the animation data |
| 32,772 | 2 | delay between frames, in screen refreshes; often 4 |
| 32,774 | 2 | not known, usually `C0 00` or `C1 00` |
| 32,776 | – | a block: its length (4 bytes), then the frames |

A frame is a list of pairs: a position in the screen data and the 16-bit value to put there. Position 0 ends the frame. Colours can change too, because the palettes are part of the screen data.

## Open questions and notes

Some newer programs write 4 as the length of the block. The length of the file has to be used then.

## Sources

- Date: [Paintworks Gold 1.0 at archive.org](https://archive.org/details/a2gs_Paintworks_Gold_v1.0_1988_Activision)
- <https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/PaintworksAnim-notes.md>
