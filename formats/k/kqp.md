---
id: kqp
name: "KQP"
also_known_as: ["Konica Quality Photo", "Konica Quality Picture"]
kinds: ["raster"]
extensions: ["kqp"]
mime_types: []
platforms: []
developers: ["Konica", "Pegasus Imaging"]
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "KQP"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["konicaQualityPhoto"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# KQP

KQP is the picture file of Konica's PC PictureShow, a 1990s service that gave customers their developed photos on floppy disk. It is a form of [Pegasus PIC](../p/pegasus-pic.md): a JPEG picture in a BMP-like wrapper.

## How to recognise it

Begins with `BM`, has `44 00 00 00` at offset 14 and `JPEG` at offset 30, the same as Pegasus PIC. No sure way to tell the two apart is known.

Names other tools give it: `Konica Quality Photo`, `Pegasus PIC bitmap`, `Konica Camera File :kqp:`.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [deark](https://entropymine.com/deark/) | rewrites it as an ordinary JPEG file |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [A forum thread, with KQP links](https://newsgroup.xnview.com/viewtopic.php?t=23489)
- [Usenet thread - rec.photo.digital](https://groups.google.com/g/rec.photo.digital/c/lkz_8p8S2U0)
- [Usenet thread - comp.graphics.misc](https://groups.google.com/g/comp.graphics.misc/c/nPQyhOi_LRw)
- [Archived Konica PC PictureShow website](https://web.archive.org/web/19971009124355/http://www.konica.com/soft.htm)
- [Konica Minolta PC Picture Show](https://archive.org/details/Konica_Minolta_PC_Picture_Show_ML2-084271-924781_11-08-05_2004) - CD image at Internet Archive (no idea if this supports KQP format)

## Samples

- [Archived PC PictureShow website](https://web.archive.org/web/19971009124355/http://www.konica.com/soft.htm) → [v1.4.1 for Mac](https://web.archive.org/web/19971009124355/http://www.konica.com/software/Konica_PC_PictureShow.sit.hqx) → ... → *.KQP
- [dexvert samples: konicaQualityPhoto](https://sembiance.com/fileFormatSamples/image/konicaQualityPhoto/)

## Original software

None recorded yet.

## Related formats

- [Pegasus PIC](../p/pegasus-pic.md): the same format, or nearly
- [JPEG](../j/jpeg.md): the picture inside

## Technical specification

See [Pegasus PIC](../p/pegasus-pic.md). The JPEG data inside lacks its quantisation tables, and sometimes its Huffman tables, so it can't simply be cut out. A reader has to rebuild them from two quality numbers.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KQP), CC0
- [deark: `modules/bmp.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmp.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 245
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
