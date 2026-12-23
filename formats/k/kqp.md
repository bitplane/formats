---
id: kqp
name: "KQP"
also_known_as: []
kinds: ["raster"]
extensions: ["kqp"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "KQP"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["konicaQualityPhoto"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# KQP

.KQP is a raster graphics format associated with Konica Picture Show, and related software (PC PictureShow). Konica Picture Show seems to have been a 1990s-era photo development service that provided digital images on floppy disk.

The .KQP file extension was probably derived from Konica Quality Photo, a division of Konica. It is also said to stand for Konica Quality Picture

KQP is a form of [Pegasus PIC](../p/pegasus-pic.md). See [Pegasus PIC](../p/pegasus-pic.md) for more information relevant to KQP.

## How to recognise it

Refer to [Pegasus PIC](../p/pegasus-pic.md). It's not known if it's possible to distinguish between KQP and PIC.

Names other tools give it: `Konica Quality Photo`, `Pegasus PIC bitmap`, `Konica Camera File :kqp:`, `deark: picjpeg (Pegasus JPEG or KQP)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | separate converter: marked experimental; rewrites the Pegasus wrapper as ordinary JPEG |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [A forum thread, with KQP links](https://newsgroup.xnview.com/viewtopic.php?t=23489)
- [Usenet thread - rec.photo.digital](https://groups.google.com/g/rec.photo.digital/c/lkz_8p8S2U0)
- [Usenet thread - comp.graphics.misc](https://groups.google.com/g/comp.graphics.misc/c/nPQyhOi_LRw)
- [Archived Konica PC PictureShow website](https://web.archive.org/web/19971009124355/<http://www.konica.com/soft.htm)>
- [Konica Minolta PC Picture Show](https://archive.org/details/Konica_Minolta_PC_Picture_Show_ML2-084271-924781_11-08-05_2004) - CD image at Internet Archive (no idea if this supports KQP format)

## Samples

- [Archived PC PictureShow website](https://web.archive.org/web/19971009124355/<http://www.konica.com/soft.htm)> → [v1.4.1 for Mac](https://web.archive.org/web/19971009124355/<http://www.konica.com/software/Konica_PC_PictureShow.sit.hqx)> → ... → *.KQP
- [dexvert samples: konicaQualityPhoto](https://sembiance.com/fileFormatSamples/image/konicaQualityPhoto/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KQP), CC0
- [deark: `modules/bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 245
