---
id: bernina-art-embroidery
name: "Bernina ART and ARX embroidery"
also_known_as: ["ART", "ART42", "ARX", "artista design"]
kinds: ["vector"]
extensions: ["art", "art42", "arx"]
mime_types: []
platforms: ["Windows"]
developers: ["Bernina", "Wilcom"]
first_released: "<=1999"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Bernina ART and ARX embroidery

The design files of Bernina's embroidery software, which is built on Wilcom's. `.art` holds the shapes, stitches, thread colours, a small picture and remarks. `.arx` is a cross stitch design of the sister program BERNINA Cross Stitch.

## How to recognise it

`.art` is an OLE2 compound file (`D0 CF 11 E0 A1 B1 1A E1`). [TrID](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28art%29%20Bernina%20Artista.yaml) looks for the streams `AUX_INFO` at byte 640 and again at 1664, `Contents` at 768 and 1792, and `Root Entry` at 1536. Further on come `WilcomDesignInformationDDD`, `DESIGN_ICON` and property names such as "NUMBER OF STITCHES", all as in [Wilcom EMB](../w/wilcom-emb-embroidery.md).

At least a dozen other picture formats end in `.art`, among them [AOL ART](../a/art-aol-compressed-image.md), [PFS: First Publisher](../a/art-pfs-first-publisher.md), [Crayola Art](../c/crayola-art.md) and [GFA Artist](../g/gfa-artist.md). The first three start with other bytes.

For `.arx` only the ending is known.

## Versions and variants

| Ending | What it is | BERNINA 9 |
|---|---|---|
| `.art` | versions 1 to 4; the machines artista 200 and 730 read their own `.art` files | reads all, writes 3 and 4 |
| `.art50`, `.art60` and so on | version 5 and later. The help writes `ARTx0` | reads and writes |
| `.art42` | OESD's Explorations | reads and writes |
| `.arx` | cross stitch | reads. Only BERNINA Cross Stitch writes it |

## What opens it

| Program | What it does |
|---|---|
| [BERNINA embroidery software](https://softwarehelp.bernina.com/en/MainHelp/PART_Basics/assets/assets-3.htm) | see the table above |
| [ARTlink](https://archive.org/details/berninaembroidery-software-artlink-v-8.2-aug-2019) (free from Bernina) | shows `.art` files and sends them to the machine |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-6.htm) | reads `.art` up to version 4, `.art42` and the later ones, and [`.arx`](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm) |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists `.art` "version 3" |

[pystitch](https://github.com/inkstitch/pystitch) has a file for ART, but all of its code is switched off. [libembroidery](https://github.com/Embroidermodder/libembroidery) has an empty reader.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pystitch: `ArtReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/ArtReader.py): unfinished, but it shows how the main stream is packed
- [embroidery-ksy: `bernina_art`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/bernina_art/README.md): the same in words, not tried on a file

## Samples

- [Bernina 830 Design](https://archive.org/details/Bernina830Design), a disc of 2008 at the Internet Archive: 150 `.ART` files, and the same designs as `.EXP` files with `.bmp` pictures. Only its list of contents was read

A [disc about the artista 630 and 640](https://archive.org/details/BerninaArtista630640) of 2005 is at the Internet Archive too. Its list of contents shows a simulator of the machines with 196 designs as `.exp` files, but no `.art`.

## Original software

- [ARTlink 8.2](https://archive.org/details/berninaembroidery-software-artlink-v-8.2-aug-2019) of 2019 and [ARTlink 2.0](https://archive.org/details/artlink-v-20) of 1999 at the Internet Archive
- [Artista Data Transfer CD 1.02](https://archive.org/details/Bernina_ADX_102) of 2003: ARTlink 4.0 and a service pack for the Artista software 3.0

## Related formats

- [Wilcom EMB](../w/wilcom-emb-embroidery.md): the format of Wilcom's own program
- [Wilcom templates](../w/wilcom-embroidery-templates.md): `.amt` is the template of the same program
- [BERNINA Quilter ARQ](../b/bernina-arq-quilt.md)
- [Bernina WCN](../b/bernina-wcn-thumbnail.md): a preview picture

## Technical specification

By the unfinished reader, the design is in the stream `Contents`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the file |
| 4 | | packed data |

To unpack it, change each byte by XOR with `D2`, turn it left by one bit (the top bit comes back in at the bottom), and unpack the result as zlib. What comes out isn't described.

The property set and the icon have the same names as in EMB, so they may be readable in the same way. No source says so.

`.arx`: no description was found.

## Open questions and notes

- Everything in the unpacked data.
- Whether `.art50` and later pack the data in the same way.

## Sources

- Date: ARTlink 2.0, a CD of 1999, is for `.art` files
- [BERNINA: design files](https://softwarehelp.bernina.com/en/MainHelp/PART_Basics/assets/assets-3.htm)
- [pystitch: `ArtReader.py`](https://github.com/inkstitch/pystitch/blob/0593ccd8271fa565548ed38774ea9a27d598b9f3/src/pystitch/ArtReader.py)
- [embroidery-ksy: `bernina_art`](https://github.com/broideryfab/embroidery-ksy/blob/6e7c33ec64c71575284d012bc65e203f6a67ff7e/formats/bernina_art/README.md)
- [libembroidery: `format-art.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-art.c)
- [Wilcom: design files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-6.htm) and [machine files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-7.htm)
- [TrID definition for `.art`](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28art%29%20Bernina%20Artista.yaml)
- [ARTlink 2.0](https://archive.org/details/artlink-v-20), 1999, at the Internet Archive
- [Bernina 830 Design](https://archive.org/details/Bernina830Design): list of contents
