---
id: drawpile-recording
name: "Drawpile recording (DPREC, DPTXT)"
also_known_as: ["DPRECZ", "Drawpile session recording"]
kinds: ["raster", "animation"]
extensions: ["dprec", "dprecz", "dptxt"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "Android"]
developers: ["Drawpile"]
first_released: "2014"
date_basis: "Drawpile 0.8.2, the first version that records; 2014-01-10"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Drawpile recording (DPREC, DPTXT)

Recordings of a drawing session in Drawpile, an open program in which several people paint on one canvas over the network. The file doesn't hold a picture. It holds the messages that the program sent: each stroke, layer and undo. To see the picture, the program must draw it all again.

## How to recognise it

A `.dprec` file starts with `DPREC` and a zero byte. A `.dptxt` file is plain text, and its first lines start with `!`.

## Versions and variants

| Ending | What it is |
|---|---|
| `.dprec` | binary |
| `.dptxt` | the same as text; the messages are written as JSON now |
| `.dppr` | project file, the newer form; it can hold several sessions |

Lists of file endings also name `.dprecz` for a compressed recording. Drawpile's list of changes has compressed recordings since version 0.9.4 of 2014, but doesn't give the ending.

New versions of Drawpile play the binary recordings of version 2.1, but not its text recordings.

## What opens it

| Program | What it does |
|---|---|
| [Drawpile](https://github.com/drawpile/Drawpile) (Windows, macOS, Linux, Android; open source) | plays the recordings and turns them into project files |
| dprectool, part of Drawpile | turns `.dprec` into `.dptxt` and back, on the command line |

## Documentation

- [Drawpile protocol](https://github.com/drawpile/Drawpile/blob/9885e109a97f513362d0ea81d6f5772b2922558d/doc/protocol.md): the messages and the recording
- [`binary_reader.c`](https://github.com/drawpile/Drawpile/blob/9885e109a97f513362d0ea81d6f5772b2922558d/src/drawdance/libmsg/dpmsg/binary_reader.c) and [`text_writer.c`](https://github.com/drawpile/Drawpile/blob/9885e109a97f513362d0ea81d6f5772b2922558d/src/drawdance/libmsg/dpmsg/text_writer.c)
- [`ChangeLog`](https://github.com/drawpile/Drawpile/blob/9885e109a97f513362d0ea81d6f5772b2922558d/ChangeLog)
- [News of August 2026](https://docs.drawpile.net/devblog/2026/08/24/dev-update): how to turn recordings into project files

## Samples

None recorded yet.

## Original software

[Drawpile](https://github.com/drawpile/Drawpile), open source.

## Related formats

- [openCanvas event file](../o/opencanvas-event.md): another recording of someone painting
- [OpenRaster](../o/openraster.md): finished pictures with layers from the same program

## Technical specification

From Drawpile's own source. Numbers in the head are big-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `DPREC` and a zero byte |
| 6 | 2 | length of the next part |
| 8 | | a JSON object that describes the recording |

After that come the messages, in the same form as on the network. Each has 4 bytes in front: 2 bytes with the length of what follows, 1 with the kind and 1 with the number of the user.

In the text form, each field of the head is a line such as `!name=value`.

One kind of message, the interval, tells the player to wait for some milliseconds. By the news of August 2026, though, the recordings hold no times.

## Open questions and notes

None recorded yet.

## Sources

- [Drawpile protocol](https://github.com/drawpile/Drawpile/blob/9885e109a97f513362d0ea81d6f5772b2922558d/doc/protocol.md)
- [`binary_reader.c`](https://github.com/drawpile/Drawpile/blob/9885e109a97f513362d0ea81d6f5772b2922558d/src/drawdance/libmsg/dpmsg/binary_reader.c)
- [`text_writer.c`](https://github.com/drawpile/Drawpile/blob/9885e109a97f513362d0ea81d6f5772b2922558d/src/drawdance/libmsg/dpmsg/text_writer.c)
- [`ChangeLog`](https://github.com/drawpile/Drawpile/blob/9885e109a97f513362d0ea81d6f5772b2922558d/ChangeLog)
- [News of August 2026](https://docs.drawpile.net/devblog/2026/08/24/dev-update)
