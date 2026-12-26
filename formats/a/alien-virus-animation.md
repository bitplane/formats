---
id: alien-virus-animation
name: "Alien Virus animation"
also_known_as: ["Alien Virus ANI"]
kinds: ["animation"]
extensions: ["ani"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Alien Virus animation

Films of the DOS game Alien Virus. The file is an Autodesk FLC animation under another mark, with small changes.

## How to recognise it

The size of the file stands at the start as a 32-bit number, then 33 33 (hexadecimal) at offset 4, where an FLC file has 12 AF. The first chunk begins at offset 128, with FA F1 at offset 132.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| NihAV Game Tool | reads the film |

A program for FLC files won't take the file as it is, because of the mark.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/fli.rs` and `src/input/detect.rs`: a reader, with the differences from FLC
- [Dexvert's entry](https://raw.githubusercontent.com/Sembiance/dexvert/master/src/format/video/alienVirusAnimation.js)

## Samples

- [Alien Virus](https://archive.org/details/Nova_AlienVirus_USA): a disc of the game, where the films should be

## Original software

- [Alien Virus](https://archive.org/details/Nova_AlienVirus_USA) for DOS, the disc for the USA, at the Internet Archive

The disc was not opened for this page.

## Related formats

- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md): the format this one comes from

## Technical specification

From the source of the NihAV Game Tool. No files have been opened to test it. All numbers have the low byte first.

The head is 128 bytes long, as in an FLC file:

| Offset | Bits | What it is |
|---|---|---|
| 0 | 32 | size of the file |
| 4 | 16 | 0x3333 |
| 6 | 16 | number of pictures |
| 8 | 16 | width |
| 10 | 16 | height |
| 12 | 16 | bits per dot, 8 |
| 14 | 16 | flags |
| 16 | 32 | speed |
| 22 | | the other fields of an FLC head |

The reader leaves the speed in the file alone and shows ten pictures per second.

After the head come chunks, each with its size (32 bits) and its kind (16 bits). Chunks of the kind 0xF1FA hold a picture: number of parts, delay, a field left alone, width and height, 16 bits each, and then the parts, which are packed as in an [FLC file](../f/fli-flc.md).

The parts don't always end where they should. A part may end one byte after an odd-sized chunk, or up to two bytes before its end. The reader then goes on at the end of the chunk.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [Dexvert's entry](https://raw.githubusercontent.com/Sembiance/dexvert/master/src/format/video/alienVirusAnimation.js)
