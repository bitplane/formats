---
id: imagelab-printtechnic
name: "ImageLab/PrintTechnic"
also_known_as: []
kinds: ["raster"]
extensions: ["b_w", "b&w"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ImageLab/PrintTechnic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imageLab"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# ImageLab/PrintTechnic

ImageLab images are used in image software packaged with BioRad biomedical imaging hardware (from the same company responsible for the [BioRad confocal image](../b/biorad-confocal-image.md)). There's apparently also something called PrintTechnic (some sort of image scanner?) that's similar or related; various lists of formats supported by other products includes the two with a slash just as in this article title. Online documentation is a bit scanty.

## How to recognise it

ImageLab files begin with ASCII "`B.W256`".

Names other tools give it: `ImageLab bitmap`, `ImageLab :ilab:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header B&W256, plain 256-grey picture of any size |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [Manual: Using Image Lab™ Software with the Gel Doc™ EZ System](http://www.bio-rad.com/webroot/web/pdf/lsr/literature/Bulletin_10019683.pdf)

## Samples

- [dexvert samples: imageLab](https://sembiance.com/fileFormatSamples/image/imageLab/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ImageLab/PrintTechnic), CC0
- [recoil: `recoil.fu` line 14555](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14555)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 208
