---
id: knowledge-adventure-lzh2
name: "MOV and IMG (Knowledge Adventure, LzH2)"
also_known_as: ["Knowledge Adventure MoVie", "MOVv2", "LzH2"]
kinds: ["animation", "raster"]
extensions: ["mov", "img", "im0", "mv0", "mvi"]
mime_types: []
platforms: ["DOS"]
developers: ["Knowledge Adventure"]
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
needs: ["date", "samples", "original software"]
---

# MOV and IMG (Knowledge Adventure, LzH2)

Pictures and films of the learning programs of Knowledge Adventure. A film and a single picture have the same layout. The picture is divided into blocks of 4 × 2 pixels, and five streams of data are packed with Huffman codes. Many pictures are stored lying on their side.

## How to recognise it

The file starts with the letters `LzH2`.

## Versions and variants

- `LzH2`: described below
- `LzH3` (`.mvi`): not one film but an archive with several streams. Numbers have the low byte first: `LzH3`, 0 (4), 1 (4), number of streams n, up to 8 (4), 48 + 8 × n bytes that the reader skips, then n file names, each ending with 0. After them come pieces: number of the stream (1), size − 1 (2), unknown (2), data. The numbers count from the last name backwards. A size field of 0 ends the file. What the streams hold isn't said

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts both. It doesn't read files with an outside palette or with the table described below |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/kamov2.rs`: a reader; `src/input/archives/lzh3.rs`: a reader of `LzH3`

## Samples

None recorded yet.

## Original software

- [Space Adventure, Undersea Adventure and Speed](https://archive.org/details/Knowledge_Adventure_Compilation_Space_Adventure_Undersea_Adventure_Speed_Packard) (1994, DOS): a disc that came with Packard Bell computers
- [3D Body Adventure](https://archive.org/details/3d-body-adventure_202311) (1995)
- [Science Adventure II](https://archive.org/details/msdos_Isaac_Asimov_-_Science_Adventure_2_1994) (1994, DOS)
- [3-D Dinosaur Adventure, Anniversary Edition](https://archive.org/details/3DDinosaurAdventureAnniversaryEdition) (1996)
- [Bug Adventure](https://archive.org/details/6705530001) (1995)

It isn't known which of them have files that begin with `LzH2`. None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `LzH2` |
| 4 | 2 | flags, see below |
| 6 | 2 | number of stored rows, up to 768 |
| 8 | 2 | length of a stored row, up to 1024 |
| 10 | 2 | unknown |
| 12 | 1 | number of colours. 0 means 256, unless flag 0x0001 is set |
| 13 | 1 | number of other colours, which the reader skips |
| 14 | 5 | sizes of the five code tables, in bytes |
| 19 | 5 | unknown |
| 24 | 2 | probably the length of a row in memory |
| 26 | 2 | unknown |
| 28 | 2 | size s of the second header |
| 30 | 2 | size of the first strip |
| 32 | 2 | unknown |
| 34 | s | second header |

| Flag | Meaning |
|---|---|
| 0x0001 | a number of colours of 0 is really 0 |
| 0x0010 | the palette is in another file. In place of the colours stand 12 bytes, a name of 8 and a size of 4 |
| 0x0020 | film: the larger table of moves is used. Without it the file is a picture or a film with the smaller table |
| 0x0080 | without flag 0x0020: each strip has another table in front, not known |
| 0x0400 | with sound |
| 0x8000 | the rows are stored as rows, **bottom row first**. Without this flag each stored row is a **column** of the picture, from left to right, and goes from the top down |

The reader has names for the flags 0x0002, 0x0004, 0x0008, 0x0040, 0x0100 and 0x0200, but doesn't use them.

**Second header:**

1. the colours: red, green, blue with 6 bits each, the highest bit first. The last byte is filled up. Then the other colours in the same way
2. from its end counted back: 2 unknown bytes, before them the five code tables one after another, and before those, only with sound, the samples in a second (2 bytes) and the size of the first sound (2 bytes)

The first sound follows after the second header, then come the strips.

**Codes.** A table gives the length of the code for each symbol, 0 to 8 bits, two in a byte, the lower half first. A length of 0 means that the symbol isn't used. Codes are given out from the shortest to the longest and within one length in the order of the symbols, beginning with 0 bits; from one length to the next the number is doubled, as in Deflate. Codes are read from the highest bit of a byte down. If only one symbol has a length, it takes no bits at all. The symbols are:

| Table | Symbols, in order |
|---|---|
| 1, kinds | the 81 bytes in which none of the four pairs of bits is 0: 0x55, 0x56, 0x57, 0x59 and so on up to 0xFF |
| 2, moves | 1 to 0x31. With flag 0x0020: 0 to 255 |
| 3, patterns | 0 to 255 |
| 4, choice of colours | 00 01 02 03 04 08 0A 0B 0C 10 11 13 14 18 19 1A 1C 20 21 22 23 24 (hexadecimal) |
| 5, colours | 0 to 255 |

**Strip.** A frame is one strip or more, from the first stored row on, until all rows are done:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of rows / 2. 0 only in the first strip of a frame: nothing changes, and the frame is complete |
| 2 | 10 | number of unpacked bytes in each of the five streams |
| 12 | 2 | size of the next strip with these 16 bytes; 0 ends the film |
| 14 | 2 | unknown |
| 16 | | the five streams, each packed with its table and filled up to a whole byte. The rest up to the size of the strip is sound |

**Blocks** have 4 × 2 pixels, in rows from left to right and from top to bottom of the stored picture. If its sizes aren't multiples of 4 and 2, they are rounded up. The kinds are taken from the first stream as numbers of 2 bytes, low byte first, each with eight kinds of 2 bits, beginning with the highest ones:

| Kind | Block |
|---|---|
| 0, 1 | one move for the whole block, from the second stream |
| 2 | two moves, for the left and the right 2 × 2 pixels |
| 3 | new colours |

*Moves.* The number chooses a pair (rows, columns) from a list. The pixels are copied from this place in the **same picture**, which still holds the old frame where nothing new has been drawn. All pixels of one row of the block are read before they are written, first the upper row, then the lower one. Move 0 leaves the block as it was.

- Smaller list, from number 0 on: (0, 0), (0, −6) to (0, −2), then (−4, 0) to (−4, 6), (−4, −6) to (−4, −1), then the same 13 places for row −3 and for row −2, and at last (−1, −6) to (−1, −2). These are 50.
- Larger list: (0, 0), then for the rows −3 and −2 the columns −6 to 5, for row −1 the columns −6 to −2 and 2 to 5, for row 0 the columns −6 to −2 and 1 to 5, for the rows 1 and 2 the columns −6 to 5. These are 68.

*New colours.* A byte from the fourth stream tells where the two colours of the block come from. If it is 0x24, eight pixels follow in the fifth stream, upper row first. Otherwise the low 3 bits belong to the first colour and the next 3 bits to the second. 0 means that the colour is taken from the fifth stream. Any other value v means the entry p + v − 3 of a line store, with p = column of the block / 2. Then a byte from the third stream has a bit for each of the eight pixels, the lowest first, upper row first: 0 is the first colour, 1 the second.

*Line store.* It has an entry for every two columns and starts with 0. Each block writes its two entries p and p + 1 when it is done:

| Block | Entry p | Entry p + 1 |
|---|---|---|
| kinds 0 and 1, or eight pixels | last pixel of the upper row | last pixel of the lower row |
| kind 2 | second pixel of the lower row | last pixel of the lower row |
| two colours | first colour | second colour |

So the entries before p belong to the block on the left, those from p on to the blocks above.

**Sound** has 8 bits without a sign and one channel. The tool shows 6 frames in a second.

## Open questions and notes

- The tool says that not all features are supported. The first version of the format isn't described here.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
