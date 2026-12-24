---
id: lepton
name: "Lepton"
also_known_as: []
kinds: ["raster"]
extensions: ["lep", "ujg"]
mime_types: []
platforms: []
developers: ["Dropbox"]
first_released: "2016"
date_basis: "sourced; announced 14 July 2016"
registry_ids:
  just_solve: "Lepton"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Lepton

Lepton packs an existing [JPEG](../j/jpeg.md) file about 22% smaller and can restore it exactly, byte for byte. Dropbox released it in July 2016 and no longer supports it; Microsoft has its own version of the program.

## How to recognise it

Files begin with `0xcf 0x84` (lepton), or  `0xce 0xb6` (zlib compressed lepton).

The lepton software appears to also support a format it calls "UJG", which starts with ASCII "`UJ`".

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | July 2016 | The only version number in Microsoft's source | [Dropbox](https://dropbox.tech/infrastructure/lepton-image-compression-saving-22-losslessly-from-images-at-15mbs), [Microsoft's source](https://github.com/microsoft/lepton_jpeg_rust/blob/ce9584042c4c23abd40e71af21f74992458b29d2/lib/src/consts.rs) |

## What opens it

| Program | What it does |
|---|---|
| [lepton](https://github.com/dropbox/lepton) (Dropbox) | the original; packs and restores; no longer supported |
| [lepton_jpeg_rust](https://github.com/microsoft/lepton_jpeg_rust) (Microsoft) | packs and restores the same format |
| ImageMagick | calls the `lepton` program if it is installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Dropbox announcement](https://dropbox.tech/infrastructure/lepton-image-compression-saving-22-losslessly-from-images-at-15mbs), which explains how it works
- [Dropbox repository](https://github.com/dropbox/lepton)
- [Microsoft repository](https://github.com/microsoft/lepton_jpeg_rust)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): what it holds

## Technical specification

From Microsoft's source and Dropbox's article:

| Offset | Size | Field |
|---|---|---|
| 0 | 2 | `CF 84`, the Greek letter tau in UTF-8 |
| 2 | 1 | version, 1 |
| 3 | 1 | `Z` for baseline, `X` for progressive JPEG |
| 4 | 1 | number of parts that can be unpacked side by side |
| 5 | 3 | 0 |
| 8 | 12 | which program version wrote it, and other notes |
| 20 | 4 | size of the JPEG file, low byte first |
| 24 | 4 | size of the packed header, low byte first |
| 28 | | the header, packed with zlib |
| | 3 | `CMP`, then the picture |

The unpacked header begins with `HDR`, a length of 4 bytes and the JPEG file's own header. Other pieces with names of their own follow, such as `P0D` for the bits that fill up bytes, `HH` for the parts, `CRS` and `FRS` for restart marks, and `GRB` for bytes after the end of the JPEG picture.

The picture stays in JPEG's 8 × 8 blocks. Each number is guessed from the blocks around it, and packed with the arithmetic coder from VP8. The rules for guessing are only in the source.

## Open questions and notes

- ImageMagick only calls the outside program lepton

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Lepton>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lepton), CC0
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
- <https://dropbox.tech/infrastructure/lepton-image-compression-saving-22-losslessly-from-images-at-15mbs>
- [lepton_jpeg_rust: `lepton_header.rs`](https://github.com/microsoft/lepton_jpeg_rust/blob/ce9584042c4c23abd40e71af21f74992458b29d2/lib/src/structs/lepton_header.rs)
