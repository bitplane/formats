---
id: imagelab-printtechnic
name: "ImageLab/PrintTechnic"
also_known_as: []
kinds: ["raster"]
extensions: ["b_w", "b&w"]
mime_types: []
platforms: []
developers: []
first_released: "<=1999"
date_basis: "sourced limit: XnView's format list of October 1999 names it; our estimate without a source: about 1990"
registry_ids:
  just_solve: "ImageLab/PrintTechnic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imageLab"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# ImageLab/PrintTechnic

ImageLab images are used in image software packaged with BioRad biomedical imaging hardware (from the same company responsible for the [BioRad confocal image](../b/biorad-confocal-image.md)). There's apparently also something called PrintTechnic (some sort of image scanner?) that's similar or related; various lists of formats supported by other products includes the two with a slash just as in this article title. Online documentation is a bit scanty.

## How to recognise it

Files begin with `B&W256` (TrID and RECOIL). The ArchiveTeam wiki writes `B.W256`.

Names other tools give it: `ImageLab bitmap`, `ImageLab :ilab:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| abydos | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Manual: Using Image Lab™ Software with the Gel Doc™ EZ System](http://www.bio-rad.com/webroot/web/pdf/lsr/literature/Bulletin_10019683.pdf)
- [Atari-Forum Wiki: ImageLab](https://temlib.org/AtariForumWiki/index.php/ImageLab_file_format): the header; says that the endings `.B&W` and `.B_W` mean the same

## Samples

- [dexvert samples: imageLab](https://sembiance.com/fileFormatSamples/image/imageLab/)

## Original software

Not found. archive.org was searched on 28 December 2026. It has no such program, but German magazines there show Print Technik as a seller of scanners for the Atari ST, for example [ST Magazin 6/1988](https://archive.org/details/st_magazin_1988-06).

## Related formats

None recorded yet.

## Technical specification

From RECOIL: big-endian. `B&W256`, the width and height (2 bytes each), and the pixels, with one byte each. 0 is black and 255 is white.

## Open questions and notes

RECOIL lists it as an Atari Falcon format. The ArchiveTeam wiki links it to laboratory equipment by BioRad. Which is right was not settled.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/19991001211954/http://perso.wanadoo.fr:80/pierre.g/html/formats.html), archived 1 October 1999
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ImageLab/PrintTechnic), CC0
- [recoil: `recoil.fu` line 14555](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14555)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 208
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (ImageLab bitmap)
- [Manual: Using Image Lab™ Software with the Gel Doc™ EZ System](http://www.bio-rad.com/webroot/web/pdf/lsr/literature/Bulletin_10019683.pdf)
- [Atari-Forum Wiki: ImageLab](https://temlib.org/AtariForumWiki/index.php/ImageLab_file_format)
