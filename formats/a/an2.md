---
id: an2
name: "AN2"
also_known_as: ["ANSI/2"]
kinds: ["raster"]
extensions: ["an2"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AN2"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples"]
---

# AN2

AN2 (short for ANSI/2, though it's unlikely its creators were authorized to use such a name) is an extension of [ANSI Art](../a/ansi-art.md) format. It defines new [escape codes](https://fileformats.archiveteam.org/wiki/ANSI_escape_code) to support customizing the palette and font. It does not appear to have caught on.

AN2 is not backward-compatible with ANSI Art. An ANSI Art viewer lacking AN2 support will probably display a lot of garbage characters when rendering an AN2 file.

It was proposed by the authors of a text art editor called ArtWorx.

## How to recognise it

Not found as a signature. The file is text with ANSI codes; codes ending in `P`, `Q`, `T`, `t` or `Z` in the forms below are the new ones. The extension is `.an2`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Draft | not found | The specification calls itself a beta that may change | [ANSI/2 draft](https://github.com/bricas/image-textmode/blob/20759f45684102a195c8cadf762e6bd741e1e77c/corpus/specs/ansi2.txt) |

## What opens it

No open reader for the full picture was found.

## Documentation

- [artx091a.zip](http://ftp.icm.edu.pl/packages/demos/resources/graphics/artx091a.zip) → ARTWORX.TXT - Contains a draft specification
  - [ansi2.txt](https://github.com/bricas/image-textmode/blob/20759f45684102a195c8cadf762e6bd741e1e77c/corpus/specs/ansi2.txt) - Excerpted from the above document

## Samples

None recorded yet.

## Original software

- ArtWorx, for DOS: [artx091a.zip](http://ftp.icm.edu.pl/packages/demos/resources/graphics/artx091a.zip), by its name version 0.91a. Whether this version already saves the format is not known

It was not opened for this page.

## Related formats

- [ANSI Art](../a/ansi-art.md): what it extends
- [Artworx Data Format](../a/artworx-data-format.md): another format that keeps its own font and colours

## Technical specification

From the draft. ESC is the byte `1B`. Each value takes one character with a code from 128 to 255; smaller values are written as the character 1 and then the value plus 128.

| Code | Meaning |
|---|---|
| ESC `[V` | asks the terminal which version it supports |
| ESC `[` x `;` r g b `P` | sets one colour; r, g and b go from 0 to 63 |
| ESC `[Q;` + 192 bytes | sets all 64 colours |
| ESC `[T;` + 4,096 bytes | sets the whole font: 256 characters of 16 rows |
| ESC `[t;` first `;` count `;` + data | sets some characters, 16 bytes each |
| ESC `[Z` | goes back to the normal colours and font |
| ESC `[z;` f p i | does so for the font (f) and colours (p) separately, and turns bright backgrounds on or off (i) |

## Open questions and notes

None recorded yet.

## Sources

- Date: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AN2) (about 1996, no source given there)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AN2), CC0
- [ANSI/2 draft](https://github.com/bricas/image-textmode/blob/20759f45684102a195c8cadf762e6bd741e1e77c/corpus/specs/ansi2.txt)
