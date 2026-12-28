---
id: system-shock-movi
name: "MOVI film (System Shock)"
also_known_as: ["LG movie", "Looking Glass MOVI"]
kinds: ["animation"]
extensions: ["res"]
mime_types: []
platforms: ["DOS", "Classic Mac OS", "Windows"]
developers: ["Looking Glass Studios"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# MOVI film (System Shock)

Films, recorded messages and subtitles of System Shock. In the large films the picture is made of tiles of 4 × 4 pixels, and codes of 12 bits and more point into a dictionary of ready-made instructions.

## How to recognise it

The file or entry starts with the letters `MOVI`. The first part starts at 1024 plus the size at offset 8.

## Versions and variants

| Kind of picture part | Meaning |
|---|---|
| 0x21 | low resolution, packed with runs |
| 0x79 | high resolution, made of tiles |

A file without a width holds only sound.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts both kinds, as `origin-ssm` |
| [HackEd](https://github.com/inkyblackness/hacked) | editor for the files of System Shock; shows, writes and makes films with tiles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ssm.rs`: a reader of both kinds
- [HackEd, `Header.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/movie/internal/format/Header.go): the head
- [HackEd, `Entry.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/movie/internal/format/Entry.go): the kinds of parts
- [HackEd, `Read.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/movie/Read.go): how the parts belong together
- [HackEd, `FrameDecoder.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/movie/internal/compression/FrameDecoder.go): the tiles

## Samples

None recorded yet.

## Original software

- [System Shock](https://archive.org/details/000093-SystemShock), 1994, DOS, 9 floppy disks
- [System Shock for the Macintosh](https://archive.org/details/shockmac_bin-cue), 1995, disc image
- [System Shock and System Shock 2](https://archive.org/details/system-shock-system-shock-2): one ZIP file; its page gives no version

The CD version for DOS was not found by itself on archive.org.

## Related formats

[Looking Glass resource bitmap](../l/looking-glass-res-bitmap.md): the still pictures of the same game. Its films stand in the `.res` files too, without names.

## Technical specification

Numbers have the low byte first. Numbers marked "16.16" have a fraction in the low 2 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MOVI` |
| 4 | 4 | number of entries in the table |
| 8 | 4 | size of the table |
| 12 | 4 | size of the data after it |
| 16 | 4 | length in seconds, 16.16 |
| 20 | 4 | frames in a second, 16.16 |
| 24 | 2 | width |
| 26 | 2 | height |
| 28 | 2 | bits of a pixel, 8. HackEd also names 15 and 24 |
| 30 | 2 | not 0 if there is a palette |
| 32 | 2 | channels, 0 = no sound |
| 34 | 2 | bytes of a sample, 1 or 2 |
| 36 | 4 | samples in a second, 16.16 |
| 40 | 216 | unused |
| 256 | 768 | first palette, red, green, blue up to 255 |
| 1024 | | table, 8 bytes for each entry |

**Entry:** time as a fraction of a second (2 bytes) and in seconds (1), kind (1), offset from the start of the film (4). A part goes on to the offset of the next entry. Kind 0 ends the table. In the kind the lowest three bits tell the group and the next four a variant:

| Kind | Data |
|---|---|
| 0x02 | sound, 8 bits without or 16 bits with a sign |
| 0x03 | subtitle |
| 0x04 | palette, 768 bytes |
| 0x4C | no data: the palette and the picture become black |
| 0x05 | list of colours for the tiles |
| 0x0D | dictionary for the tiles |
| 0x21 | picture with runs |
| 0x79 | picture with tiles |

**Picture with runs.** Four numbers of 2 bytes give the rectangle: left column, top row, width, height. The runs go through it row by row and can go on in the next row:

| Byte | Meaning |
|---|---|
| 0x00 | count (1 byte) and colour: a run |
| 0x01–0x7F | this many plain pixels |
| 0x81–0xFF | byte − 0x80 pixels stay as they were |
| 0x80 | a number n of 2 bytes follows: 0 = the rest stays as it was; up to 0x7FFF = n pixels stay; 0x8000–0xBFFF = n − 0x8000 plain pixels; from 0xC000 on = n − 0xC000 pixels of the colour that follows |

**Dictionary.** The size of the unpacked dictionary in bytes (4 bytes), at 3 bytes for each word. Then numbers of 4 bytes: the low 24 bits are a word, the high 8 bits tell how many times it is put into the dictionary.

**Picture with tiles.** It starts with the offset of the masks (2 bytes, from the start of the part). From 2 on come the codes as bits, the highest of a byte first. The tiles of 4 × 4 go from left to right and from top to bottom.

*Finding a word:* look at the next 12 bits and take the word with this number. Its highest 4 bits are the number of bits that the code really has. Go on by so many bits. If they are 0, go on by all 12 bits, and the lower 20 bits are the start of another group: look at the next 4 bits, add them and take the word there. If its count is 0 too, go on by 4 bits and repeat this.

*Meaning of a word:* bits 17 to 19 are the kind, bits 0 to 16 the value p.

| Kind | Meaning |
|---|---|
| 0 | the columns take turns between the colours p & 255 and p >> 8 |
| 1 | the same two colours. The mask has 1 bit for each pixel, 2 bytes |
| 2 | 4 colours from place p of the list of colours. 2 bits for each pixel, 4 bytes |
| 3 | 8 colours. 3 bits, 6 bytes |
| 4 | 16 colours. 4 bits, 8 bytes |
| 5 | skip: 5 bits n follow. n + 1 tiles stay as they were; 31 means all to the end of the row |
| 6 | the same as the last word |

Masks are read one after another from their own part, low byte and lowest bits first. The highest bit of p for the kinds 0 and 1 has no meaning. The list of colours has to be made longer by some zeros, because a group can go beyond its end.

## Open questions and notes

- The readers differ about colour 0. HackEd never draws it, so the old pixel stays. The NihAV tool leaves out only the first colour of a group if it is 0, and it draws the two colours of kind 0 always.
- After a skip, kind 6 is read in two ways. HackEd reads a new count of 5 bits, the NihAV tool uses the old count again.
- HackEd doesn't allow kind 6 for the first tile of a row.

## Sources

- Date: <https://en.wikipedia.org/wiki/System_Shock>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [HackEd, `Header.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/movie/internal/format/Header.go)
- [HackEd, `Entry.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/movie/internal/format/Entry.go)
- [HackEd, `Read.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/movie/Read.go)
- [HackEd, `FrameDecoder.go`](https://github.com/inkyblackness/hacked/blob/e61a1307a9284ad07112491b2778d4613d187d6e/ss1/content/movie/internal/compression/FrameDecoder.go)
