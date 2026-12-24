---
id: ace-film
name: "Ace Film"
also_known_as: ["Projector film", "Euclid film", "TCA"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Ace Computing"]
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
needs: ["date", "samples"]
---

# Ace Film

Films for Acorn's 32-bit computers. Ace Computing's drawing programs Euclid with Mogul (three dimensions) and Tween (flat drawings) save them. Its program Splice cuts them, and the free program Projector plays them.

## How to recognise it

Newer files begin with `ACEF`; older ones have no mark. On RISC OS the file has the type `D6A`, named `AceFilm`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV](https://nihav.org/) (Rust) | decodes the films; calls the format TCA and the packing Euclid |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [Graphics on the ARM, chapter 14](https://riscos.com/support/users/grapharm/chap14.htm), by Roger Amos: the programs around the format
- NihAV: [`tca.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/demuxers/tca.rs;hb=00dae7055a2e40ec81b24f26e90a558265c36201) and [`euclid.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/euclid.rs;hb=00dae7055a2e40ec81b24f26e90a558265c36201), source of a reader

## Samples

None recorded yet.

## Original software

- Euclid, Mogul, Tween, Splice and Projector, by Ace Computing

## Related formats

- [Acorn Sprite](../a/acorn-sprite.md)

## Technical specification

From the source of NihAV. Numbers have 4 bytes, low byte first, unless noted. A newer file begins with `ACEF` and the length of this part of the file, these 8 bytes included. Then follows the same as in an older file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the film |
| 4 | 12 | not read |
| 16 | 4 | not read |
| 20 | 4, 4 | width and height, in units of half a pixel on a screen of 640 × 512 |
| 28 | 4 | number of the screen mode |
| 32 | 4 | packing: 0 runs, 1 LZW, 2 none |
| 36 | 4 | lowest bit 1: a picture is joined with the one before by exclusive or |
| 40 | 24 | not read |
| 64 | | the pictures |

A picture begins with its length, these 4 bytes included. A length of 0 is the end.

**Screen modes:**

| Modes | Bits for each pixel | On a screen of 640 × 512 |
|---|---|---|
| 12, 39 | 4, the left pixel in the low half | each row is shown twice |
| 27 | 4, the left pixel in the low half | as it is |
| 15, 36, 40 | 8 | each row is shown twice |
| 21, 28 | 8 | as it is |

NihAV also reads mode 13 like mode 12.

**Runs.** First a number: one byte, or if this is 0, the next two bytes with the high byte first, or if the first of these is 0 too, the next three bytes with the high byte first. The number divided by 2 is the length. If the number is even, a byte follows that is repeated. If it is odd, the bytes are 0.

**LZW.** Codes of 9 bits, lowest bit first. The first code isn't used. 256 is the end, and new entries begin at 257. When the table is full for the length of the codes, they get one bit more, up to 16.

**After the film** a file with `ACEF` can have more parts. Each has a name of 4 letters and its length, with these 8 bytes:

| Name | Meaning |
|---|---|
| `PALE` | palette: 28 bytes not read, then for each colour its number, red, green and blue (1 byte each) |
| `RATE` | three numbers K, A and B. If K is 1, A pictures in a second. If it is 0, each picture lasts A / (2 × B) seconds |
| `SOUN` | sound for one channel, with 8000 values in a second. It begins with `WAV1` or `WAV2` |

## Open questions and notes

- Without `RATE`, NihAV takes 12.5 pictures in a second. This is its own choice.
- Without `PALE`, NihAV shows pictures with 256 colours in greys. The colours that RISC OS uses for these modes aren't in its source.
- The list of file types also has `C2A`, `IotaFilm`, for video. Nothing was found that tells how it differs.

## Sources

- Date: no source
- [List of RISC OS file types](https://mdfs.net/Docs/Comp/Acorn/Filetypes): `D6A`
- [Graphics on the ARM, chapter 14](https://riscos.com/support/users/grapharm/chap14.htm)
- [`tca.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/demuxers/tca.rs;hb=00dae7055a2e40ec81b24f26e90a558265c36201)
- [`euclid.rs`](https://git.nihav.org/?p=nihav.git;a=blob;f=nihav-acorn/src/codecs/euclid.rs;hb=00dae7055a2e40ec81b24f26e90a558265c36201)
