---
id: enhanced-simplex
name: "Enhanced Simplex"
also_known_as: []
kinds: ["raster"]
extensions: ["esm"]
mime_types: []
platforms: ["Atari Falcon"]
developers: ["TmS"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1993"
registry_ids:
  just_solve: "Enhanced Simplex"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["esm"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Enhanced Simplex

Enhanced Simplex (ESM) is the picture format of the image editors TmS Cranach Paint and TmS Cranach Studio for Atari computers. It holds black-and-white, 256-colour and full-colour pictures.

## How to recognise it

Extension `.esm`. Files begin with `TMS` and a zero byte.

Names other tools give it: `Enhanced Simplex bitmap`, `Enhance simplex :esm:`.

## Versions and variants

The header has a version number, which is 4 in the description on AtariForumWiki.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 1, 8 and 24 bits per pixel; read only |
| XnView | named in its format list, depth unknown |
| [GEM-View](http://www.fiebelkorn.net/) (Atari) | saves it, with an add-on whose [source](http://cd.textfiles.com/230/EMULATOR/ATARI/TOOLS/GEMVIEW/MODULS_SRC/SAVEMODL/ESM/) is available |
| [Atari ST Plus Picture Viewer](https://web.archive.org/web/20140209022101/http://www.walbeehm.com/download/), Konvertor, Rest7 | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: TmS Cranach file format](https://temlib.org/AtariForumWiki/index.php/TmS_Cranach_file_format), based on the GEM-View source

## Samples

- [FLOWER.ESM](http://cd.textfiles.com/geminiatari/FILES/DTP/CALAMUS/FLOWER/FLOWER.ESM)
- [dexvert samples: esm](https://sembiance.com/fileFormatSamples/image/esm/)

## Original software

- TmS Cranach Paint and TmS Cranach Studio, Atari; no copy found

## Related formats

None recorded yet.

## Technical specification

Big-endian. The header is usually 812 bytes: signature, header size, width, height, bits per pixel (1, 8 or 24), resolution, and a palette of 256 reds, 256 greens and 256 blues, which only 8-bit pictures use. The pixels follow without compression.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Enhanced_Simplex), CC0
- [recoil: `recoil.fu` line 14955](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14955)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 140
- [AtariForumWiki: TmS Cranach](https://temlib.org/AtariForumWiki/index.php/TmS_Cranach_file_format)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Enhanced Simplex bitmap)
