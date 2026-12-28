---
id: ibm-kips-bitmap
name: "IBM KIPS bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["kps", "pal", "kpl"]
mime_types: []
platforms: []
developers: ["IBM"]
first_released: "<=2001"
date_basis: "sourced limit: a newsletter of May 2001 names it; our estimate without a source: about 1988"
registry_ids:
  just_solve: "IBM KIPS bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ibmKIPS"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# IBM KIPS bitmap

IBM KIPS bitmap (KPS) is an obscure image file format. It supports paletted images with 8 bits/pixel.

The palette is stored in a separate file, and there are two possible formats for the palette file: .pal and .kpl.

## How to recognise it

KPS files begin with ASCII signature "`DFIMAG00`".

.kpl files also use this signature. .pal files have no signature.

Names other tools give it: `IBM KIPS bitmap`, `IBM Kips :kps:`.

## Versions and variants

The colours are in a second file, of the `.pal` or `.kpl` kind.

## What opens it

| Program | What it does |
|---|---|
| Generalised Bitmap Module (GBM) | reads, with the colours from the second file (ArchiveTeam wiki) |
| wuimg | decodes the picture in grey; does not read the colours |
| XnView | named in its format list, depth unknown |
| Konvertor, Rest7 Online Image Converter | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Generalised Bitmap Module](http://heikon.home.tlink.de/)

## Samples

- [dexvert samples: ibmKIPS](https://sembiance.com/fileFormatSamples/image/ibmKIPS/)

## Original software

Not found. The Internet Archive was searched for the name in titles and texts, which gave only lists of formats. None of them says what kind of program KIPS was.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Examples

To use GBM to convert from KPS/KPL to BMP:
  gbmref example.kps,kpl example.bmp

From wuimg: little-endian. `DFIMAG00`, the height and the width (2 bytes each), the bytes `01 00 00 00` and 16 bytes that it skips. The pixels follow, one byte each.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [VOICE Newsletter, May 2001](https://archive.org/details/os2-voice-newsletter-2001-05), in a list of formats
- [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IBM_KIPS_bitmap), CC0
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 195
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IBM KIPS bitmap)
