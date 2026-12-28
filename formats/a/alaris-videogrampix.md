---
id: alaris-videogrampix
name: "Alaris VideoGramPiX"
also_known_as: ["VGPX"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: []
developers: ["Alaris"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "samples", "extension", "platform", "specification"]
---

# Alaris VideoGramPiX

A video codec of Alaris, known by its four-letter code VGPX. It works through a picture pixel by pixel and copies, skips or averages neighbours.

## How to recognise it

In a container that names the codec with four letters, the code is `VGPX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| A Java player of the maker | plays the video, according to the MultimediaWiki. It was not opened |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The [MultimediaWiki](https://wiki.multimedia.cx/index.php?title=Alaris_VideoGramPiX) describes the stream, with its tables of codes. It doesn't say how the author learned it.

## Samples

None recorded yet.

## Original software

- [QuickVideo Demo](https://archive.org/details/qvdemo) and [Videogram Rocket Demo](https://archive.org/details/rocket_202107) by Alaris, 1996, both Windows programs. Whether their films are in this codec is not known

## Related formats

- [VideoGram (VGM, VG2)](../v/videogram-vgm.md) is another video format of the same company. The wiki says that one of its codecs has something similar.

## Technical specification

From the MultimediaWiki, whose author marks several points as unsure.

**A picture**

| Byte | Field |
|---|---|
| 0 | flags |
| 1 to 3 | probably the order of the colour parts |
| from 4 | codes, packed as bits |

| Flag | Meaning |
|---|---|
| 0x02 | a skipped picture |
| 0x05 | either bit: use the other set of codes |
| 0x08 | a complete picture, unless the other set of codes is chosen |
| 0x10 | perhaps lines in two passes |
| 0x20 | perhaps upside down |

**Operations**

A pixel is a red, green and blue value. A code chooses what happens to it:

| Number | Operation |
|---|---|
| 0 | skip one pixel |
| 1 | copy the pixel to the left |
| 2 | copy the one above |
| 3 | copy the one to the right |
| 4 | copy the one below |
| 5 | average of above and left |
| 6 | average of above and right |
| 7 | average of below and right |
| 8 | average of below and left |
| 9 | read three codes, the difference for each colour part |
| 10 | skip several pixels |
| 11 | repeat the pixel to the left several times |

Byte 32 of the additional data of the codec gives the number for operation 10, and byte 33 that for operation 11. Both are 4 if nothing is given.

**Codes for the operations**

| Operation | Complete picture | Other picture | Complete, other set | Other picture, other set |
|---|---|---|---|---|
| 0 | | 11 | | 11 |
| 1 | 0 | 00 | 00 | 00 |
| 2 | 011 | 110 | 01 | 110 |
| 3 | | 11001 | | 11001 |
| 4 | | 01001 | | 01001 |
| 5 | 111 | 0001 | 011 | 0001 |
| 6 | | 00101 | | 000101 |
| 7 | | 10101 | | 010101 |
| 8 | | 1101 | | 1101 |
| 9 | 01 | 010 | 10 | 010 |
| 10 | | | | 100101 |
| 11 | | | 111 | 110101 |

As written, no code is the end of another, but some are the beginning of another. So the last digit seems to be the bit that is read first. This is a conclusion from the table, not a statement of the wiki.

The first colour part has its own table of difference codes, the second and third share another. The values are multiples of 8, from 8 to 248. How they are added isn't stated. Both tables are on the wiki.

## Open questions and notes

- The wiki describes the last two columns as those for "when global skip length is non-zero". It is taken here to be the same as the other set chosen by flag 0x05.
- How a pixel below or to the right can be copied in a picture that is built from one corner isn't explained. In a picture that is not complete it may be that of the picture before.
- The [address of the Java player](http://www.ila-ila.com/xvd-hist/sites/vgram/index.htm) given on the wiki shows a saved page of Videogram.com, "video email software", by The Right Bits, 2002.
- Still to find: order of the pixels

## Sources

- Date: no source
- [MultimediaWiki: Alaris VideoGramPiX](https://wiki.multimedia.cx/index.php?title=Alaris_VideoGramPiX)
