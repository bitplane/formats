---
id: segmented-hypergraphics
name: "Segmented Hypergraphics"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["shg", "mrb"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "Segmented Hypergraphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["multipleResolutionBitmap", "shg"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Segmented Hypergraphics

Segmented Hypergraphics (SHG), and its alter-ego Multiple Resolution Bitmap (MRB), are graphics formats used almost exclusively in the development of [HLP (WinHelp)](https://fileformats.archiveteam.org/wiki/HLP_(WinHelp)) files. An SHG/MRB file contains one or more images in a [BMP](../b/bmp.md)-like format, or [WMF](../w/windows-metafile.md) format. It also contains information about regions of the images that should be treated as hyperlinks.

Loosely speaking, SHG files are supposed to contain a single image, while MRB files contain more than one image. In practice, neither the file extension nor the file signature can be relied upon to be consistent with the image count, so the definition of SHG vs. MRB may be a matter of opinion.

## How to recognise it

SHG/MRB files begin with `6c 50` or `6c 70`.

Names other tools give it: `Multiple Resolution Bitmap`, `deark: shg (SHG)`, `Segmented Hypergraphics bitmap`, `deark: shg (MRB)`.

## Versions and variants

| Signature | Name | Meant for |
|---|---|---|
| `6C 50` (`lP`) | SHG | one picture |
| `6C 70` (`lp`) | MRB | several pictures |

From the notes of helpdeco's author. TrID gives the names the other way round. Files do not always follow the rule.

## What opens it

| Program | What it does |
|---|---|
| deark | reads all the pictures; saves them as BMP or WMF |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [helpdeco](http://sourceforge.net/projects/helpdeco/) → splitmrb [Ed. note: The splitmrb (v1.5) utility is in disrepair, and is unlikely to work correctly if built with a modern compiler.]
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
See also [HLP (WinHelp)](https://fileformats.archiveteam.org/wiki/HLP_(WinHelp)). (Open source WinHelp software can presumably decode SHG/MRB in some way, though it may not expose that functionality to the user.)

## Documentation

- [helpdeco](http://sourceforge.net/projects/helpdeco/) → helpfile.txt has information based on reverse-engineering.
  - [Windows Help File Format / Annotation File Format / SHG and MRB File Format](http://www.oocities.org/mwinterhoff/helpfile.htm)
- [SHED.ZIP](ftp://ftp.microsoft.com/developr/drg/Multimedia/SHED.ZIP) - "a rather questionable specification"
- [Windows Undocumented File Formats](http://www.amazon.com/Windows-Undocumented-Formats-Working-Inside/dp/0879304375/) - 1997 book by Pete Davis, Mike Wallace

### More links

- [Segmented Hyper Graphics](https://en.wikipedia.org/wiki/Segmented_Hyper_Graphics)
- [Using Graphics Within a Help File](https://web.archive.org/web/20100819114844/http://support.microsoft.com/kb/90291/) (archived copy)
### From Microsoft

- [Windows 3.1 Programming Tools](https://archive.org/details/bitsavers_microsoftwProgrammingTools1992_10444198), 1992, pages 30 and 31: the compiler MRBC, which joins BMP files into an `.mrb`. The first letter of each ending can tell it the screen: `C` for CGA, `E` for EGA, `V` for VGA and `8` for the 8514. The manual's example joins `MYBUTTON.EGA`, `MYBUTTON.VGA` and `MYBUTTON.854`

## Samples

- Some examples found on the web: <http://www.ticalc.org/archives/files/fileinfo/137/13715.html>, <http://www.lugaru.com/ftp/misc/manrtf9.zip>, <https://web.archive.org/web/20151028185732/http://axp1.nbpfaus.net/freeware/4/wxwindows/utils/tex2rtf/docs/> (archived copy), <http://web.mit.edu/Ghudson/dev/99/third/openafs/src/WINNT/win9xpanel/Help/>
- SHG/MRB files are embedded in countless [HLP](https://fileformats.archiveteam.org/wiki/HLP_(WinHelp)) files.
- [dexvert samples: multipleResolutionBitmap](https://sembiance.com/fileFormatSamples/image/multipleResolutionBitmap/)
- [dexvert samples: shg](https://sembiance.com/fileFormatSamples/image/shg/)

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md) and [WMF](../w/windows-metafile.md): the pictures inside

## Technical specification

Low byte first. After the signature come the number of pictures and where each one starts. A picture is a bitmap for one device, an ordinary bitmap, or a metafile. It can be packed with run-length coding, LZ77 or both. A list of areas that act as links can follow it.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Segmented_Hypergraphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Segmented_Hypergraphics), CC0
- <https://www.oocities.org/mwinterhoff/helpfile.htm>
- [deark: `modules/shg.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/shg.c)
- [Windows 3.1 Programming Tools](https://archive.org/details/bitsavers_microsoftwProgrammingTools1992_10444198), 1992
