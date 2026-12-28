---
id: triangle-tri
name: "Triangle TRI packed bitmap"
also_known_as: ["TRIz"]
kinds: ["raster"]
extensions: ["tri"]
mime_types: []
platforms: ["Windows"]
developers: ["Triangle"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Triangle TRI packed bitmap

A packed Windows bitmap from visual novels of the Japanese maker Triangle.

## How to recognise it

The file starts with `TRIz`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | unpacks and shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTRI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Triangle/ImageTRI.cs)

## Samples

None recorded yet.

## Original software

Two games of the maker. The lists of their files don't show this format, so other games of the maker may have it.

- [Yume Tenshi](https://archive.org/details/yume-tenshi), 1999, Windows, for adults. Changed copy: patched for newer Windows and made to run without installing; no unchanged copy was found
- [Yume Tenshi Returns](https://archive.org/details/yume-tenshi-returns), 2000, Windows, for adults. Changed copy: patched in the same way; no unchanged copy was found

## Related formats

- [BMP](../b/bmp.md): what is inside
- [Triangle IAF picture](../t/triangle-iaf.md): another packed bitmap of this maker

## Technical specification

The 4-byte number at 4, XORed with 0x65641538, is the length after unpacking. Data start at 8. Numbers have the low byte first.

Flags come in 4-byte words, read from the highest bit. The lowest bit that is set in a word only marks its end, so a word has at most 31 flags.

- **0** is a plain byte. The stored byte is XORed with a key. The key starts as 0x7F, and each plain byte is the key for the next one. Copies don't change the key.
- **1** is a copy. Read a 2-byte number and add the lower 16 bits of the flag word to it, in 16 bits; the word is taken as it stands then, shifted left past all the flags already read, this one too. The low 12 bits of the sum plus 1 are the distance, so 1 is the byte just before. The upper 4 bits are the length less 2. If they are 0, another byte is read and the key of the last plain item is added to it, in 8 bits. That is the key before that byte was unpacked, so the plain byte one step earlier (0 when no plain item came yet). If the result is 0 the data end, otherwise the length is the result plus 17.

The result is a complete BMP file.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageTRI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Triangle/ImageTRI.cs)
