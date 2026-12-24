---
id: pcif
name: "PCIF"
also_known_as: []
kinds: ["raster"]
extensions: ["pcf"]
mime_types: []
platforms: []
developers: ["Stefano Brocchi"]
first_released: "<=2008"
date_basis: "sourced"
registry_ids:
  just_solve: "PCIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PCIF

PCIF (Polyomino Compressed Image Format; also known as PCF) is a compressed raster image format developed by Stefano Brocchi.

See also the newer [BCIF](../b/bcif.md) format.

## How to recognise it

According to the specification, PCIF files begin with the following 57-byte string: "`PCF, Polyomino Compressed Format. Author Stefano Brocchi.`".

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.1 | not found | the published version | [specification](https://web.archive.org/web/20160828105444/http://researchandtechnology.net/pcif/downloads/pcif_documentation_v0_1.pdf) |

## What opens it

| Program | What it does |
|---|---|
| PCIF | the author's own program, in Java with source; 24-bit pictures only |

The site's pages came back empty when tried here, so the source was not seen. The specification refers to it line by line.

## Documentation

- [Specification for the PCIF format 1.1](https://web.archive.org/web/20160828105444/http://researchandtechnology.net/pcif/downloads/pcif_documentation_v0_1.pdf), archived copy
- [PCIF website](http://www.researchandtechnology.net/pcif/)

## Samples

None recorded yet.

## Original software

- PCIF, in Java, by the author: [downloads page](http://www.researchandtechnology.net/pcif/downloads.php)

## Related formats

- [BCIF](../b/bcif.md): the author's newer format

## Technical specification

After the 57-byte signature come two version bytes, the 54-byte header of the original BMP file, a 4-byte check value and the filter settings, then the picture data. Only 24-bit pictures are supported.

| Offset | Size | Meaning |
|---|---|---|
| 57 | 1 + 1 | version, both 1 |
| 59 | 54 | header of the BMP file |
| 113 | 4 | check value |
| 117 | 1 + 1 | number of filters and of colour filters |
| 119 | 1 | how many points were tried for the choice of filters |
| 120 | 1 + 1 | width of a zone for the filters and for the colour filters, in pixels |
| 122 | | the filter of each zone, the colour filter of each zone, both filled up to whole bytes, and a table of 256 bytes that maps the values |

Then come the 24 layers, highest bit first, and for each bit blue, green and red. The lowest bit of a byte is read first. The specification has the filters and the coding of the shapes in full.

The picture is first filtered so that each sample becomes a difference from a guess based on its neighbours. It is then split into 24 layers of single bits, and each layer is stored in one of three ways: as polyominoes (shapes made of joined squares), run-length and Huffman coded, or plain.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 571](https://github.com/Hawkynt/PNGCrushCS/issues/571)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PCIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCIF), CC0
- <https://flore.unifi.it/handle/2158/372265>
