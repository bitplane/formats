---
id: dvb-mpeg-2-still
name: "DVB MPEG-2 stills and drips"
also_known_as: ["MPEG-2 I-Frame", "MPEG-2 Video \"drips\""]
kinds: ["raster", "video"]
extensions: ["mpg", "drip"]
mime_types: ["image/mpeg", "video/vnd.dvb.mpeg.drip", "video/dvb.mpeg.drip"]
platforms: ["set-top boxes"]
developers: ["DVB Project"]
first_released: "2000"
date_basis: "sourced: ETSI TS 101 812 V1.1.1, July 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "software that opens it"]
---

# DVB MPEG-2 stills and drips

Still pictures for programs that run on a television receiver, as in the MHP and GEM standards of DVB. The receiver has a chip for MPEG-2 video anyway, so a full background picture is sent as a film with a single frame. The "drip" kind goes on from there: small pieces that each change a part of the picture.

## How to recognise it

Both begin like any MPEG-2 video stream, with a sequence header and its extension. A still has one picture only, and then an end code. The files can be told from other `.mpg` files only by this.

## Versions and variants

| Kind | Ending | MIME type in the standard |
| --- | --- | --- |
| I-frame | `.mpg` | `image/mpeg` |
| Drip | `.drip` | `video/vnd.dvb.mpeg.drip` |

The Java library of libbluray gives drips the type `video/dvb.mpeg.drip`.

## What opens it

Nothing found.

## Documentation

- [ETSI TS 102 728, version 1.2.1](https://www.etsi.org/deliver/etsi_ts/102700_102799/102728/01.02.01_60/ts_102728v010201p.pdf): Globally Executable MHP; clauses 7.1.2 and 7.1.3, the list of file types, and the Java class that takes drips
- [DripFeedDataSource.java](https://github.com/MediaPortal/libbluray/blob/2b3ae21849a9913975669685e4019f3ba2fb0b24/src/libbluray/bdj/java/org/dvb/media/DripFeedDataSource.java) of libbluray: the class is there, but has no function
- [ETSI TS 101 812, version 1.1.1](https://www.etsi.org/deliver/etsi_ts/101800_101899/101812/01.01.01_60/ts_101812v010101p.pdf): MHP 1.0 of July 2000, clauses 7.1.2 and 7.1.3. It already has both kinds, but gives no ending or type for drips

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MPEG program stream](../m/mpeg-program-stream.md) and [MPEG transport stream](../m/mpeg-transport-stream.md): containers for films
- [MPEG-2 video](../m/mpeg-2-video.md): the code of the picture
- [DVB subtitles](../d/dvb-subtitle.md), [Portable Font Resource (PFR)](../p/portable-font-resource.md): other files of the same receivers

## Technical specification

The parts are those of an MPEG-2 video stream. ISO/IEC 13818-2 describes them; it wasn't opened for this page.

### Still picture

1. sequence header
2. sequence extension
3. other extensions and user data
4. header for a group of pictures; may be missing
5. picture header, type I
6. picture coding extension: a whole frame, not one field
7. other extensions and user data
8. the picture data
9. end code

### Drip
A file or piece holds one frame. The sequence header with its extension, the group header and the end code may be missing. The picture is of type I or P, always a whole frame. Type B isn't allowed. All pieces in a row must make a proper MPEG-2 video stream.

A picture of type P has only the blocks that change; the others stay as they are. It has no motion vectors. Only four types of block are allowed:

| Code | Block |
| --- | --- |
| `0001 1` | new picture data |
| `0000 01` | the same, with a new quantiser |
| `01` | difference to the picture before, at the same place |
| `0000 1` | the same, with a new quantiser |

### On the receiver
The receiver may scale the picture, but it ignores the shape of the screen that the file gives. A program shouldn't send pieces faster than one in 500 milliseconds.

## Open questions and notes

- The standard lists `video/mpeg` with `.mpg` too, for normal films.
- In a type I picture all blocks must be there, so a still always fills its whole frame.
- Still to find: tools that make or show such files

## Sources

- Date: [ETSI TS 101 812, version 1.1.1](https://www.etsi.org/deliver/etsi_ts/101800_101899/101812/01.01.01_60/ts_101812v010101p.pdf), July 2000
- [ETSI TS 102 728, version 1.2.1](https://www.etsi.org/deliver/etsi_ts/102700_102799/102728/01.02.01_60/ts_102728v010201p.pdf)
- [DripFeedDataSource.java](https://github.com/MediaPortal/libbluray/blob/2b3ae21849a9913975669685e4019f3ba2fb0b24/src/libbluray/bdj/java/org/dvb/media/DripFeedDataSource.java)
