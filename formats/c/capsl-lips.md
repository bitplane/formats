---
id: capsl-lips
name: "CaPSL and LIPS (Canon printer languages)"
also_known_as: ["Canon Printing System Language", "Laser-beam Image Processing System"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: ["application/vnd.canon-lips"]
platforms: ["printers"]
developers: ["Canon"]
first_released: "1984"
date_basis: "the printers with LIPS I"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["documentation", "samples"]
---

# CaPSL and LIPS (Canon printer languages)

The language of Canon's early laser printers. CaPSL and LIPS are two names for it. A page is a stream of text and escape sequences that place text, lines and bitmaps.

## How to recognise it

A stream for LIPS II or later made by Ghostscript starts a job with the byte 90 (hex), a number, `;`, the resolution, `;0J`, a text and the byte 9C. The number is `21` for LIPS II, `31` for LIPS III and `41` for LIPS IV.

## Versions and variants

- LIPS I, 1984: LBP-8 AJ1 and AJ2.
- LIPS II, 1987: LBP-B406 and LBP-A408.
- LIPS III, 1989: LBP-B406, LBP-A404, LBP-A304 and others.
- LIPS IVc, 1993: the BJC-880J and BJC-680J colour printers.
- LIPS IV, 1995: LBP-730.

These years and printers are from the site Undocumented Printing.

The LBP-310 and LBP-320 have an "image mode" that Ghostscript uses to print at 600 dpi. Its notes say that LIPS III does not reach this resolution on them.

## What opens it

| Program | What it does |
|---|---|
| Canon printers of that time | print the data |
| [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/lips4/gdevl4r.c) (C) | writes it (devices `lbp8`, `lips3`, `lips2p`, `lips4` and others); does not read it |
| [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevlbp3.c) (C) | writes it for the LBP-310 and LBP-320 (devices `lbp310` and `lbp320`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Canon's own manuals for programmers weren't found. IANA's entry names those of LIPS 4.2: LLEEFA1 (statements), LLEEFA2 (commands) and LLEEFA3 (cook book). Undocumented Printing names Japanese reference manuals on Canon's old FTP site. By [a manual of Canon](https://oip.manual.canon/USRMA-0667-zz-SS-jaJP/contents/SS843_appendix_465mozisettokodoomotetokontororukomandor.html), in Japanese, the CDs of its printers hold a list of the commands, `LIPSCONT.TXT` in the folder `COMLIST`.

- [Command summary of the LBP-8 A1 and A2](https://ftp.math.utah.edu/pub/tex/dvi/doc/canon.ltx), 1987, by Nelson Beebe, a LaTeX file
- [IANA: application/vnd.canon-lips](https://www.iana.org/assignments/media-types/application/vnd.canon-lips), Canon's entry for the MIME type
- [Undocumented Printing: LIPS](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/lips), archived: versions and some commands
- [Undocumented Printing: CaPSL](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/capsl), archived: the two names
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/lips4/gdevl4r.c): `contrib/lips4/gdevl4r.c`, source of a writer
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/lips4/gdevlips.c): `contrib/lips4/gdevlips.c`, the ways to pack a bitmap
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevlbp8.c): `devices/gdevlbp8.c`, a writer for the LBP-8II and LIPS III
- [gdevlbp3.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevlbp3.c): `contrib/japanese/gdevlbp3.c`, a writer for the image mode of the LBP-310 and LBP-320; notes in Japanese in [gdevlbp3.txt](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/doc/gdevlbp3.txt)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md): HP's language for the same kind of printer

## Technical specification

From the Ghostscript writers. Only the parts for bitmaps are given.

A command starts with CSI, which is the byte 9B (hex) or the two bytes 1B 5B (`ESC [`). Numbers are decimal digits in ASCII with `;` between them. Longer texts are between DCS (90, or `ESC P`) and ST (9C, or `ESC \`).

| Command | Meaning |
|---|---|
| `ESC <` | soft reset |
| `CSI 11 h` | sizes are given in the unit chosen |
| `CSI 7 SP I` | the unit is a dot of 1/300 inch (`SP` is a space); `CSI ?7;n SP I` for n dots per inch |
| `CSI n p` | page size, for example 14 = A4 upright and 15 = A4 sideways |
| `CSI n a`, `CSI n j` | move n units right, left |
| `CSI n e`, `CSI n k` | move n units down, up |
| `CSI ... .r` | a bitmap; its bytes follow |
| 0C (hex) | end of the page (`ESC =` on the LBP-8) |

**Bitmap**: `CSI bytes;width;dpi.r`. *Bytes* is the number of bytes after the command and *width* the number of bytes in a row. A 1 bit is a black dot and the highest bit is the left dot. Rows run from top to bottom.

**Packed bitmap**: `CSI bytes;width;dpi;method;height.r`. The rows are packed as one block.

- Method 9: a byte stands for itself. When the same byte comes twice, a third byte says how many more of it follow (0–255).
- Method 10: pairs of a count and a byte. The byte is written count + 1 times.
- Method 11: PackBits. A count byte of 0–127 means that count + 1 bytes follow; a negative count −n means the next byte is written n + 1 times.

**LIPS IVc**: `CSI bytes;width;dpi;12;height;;bits;colour;;1.r`. *Width* is the number of dots, *bits* the bits for each colour, and *colour* is 0 for one colour and 10 for three. Each row is stored as its difference from the row above it; the first row is compared with zeros. A row starts with the length of its data: bytes are added up until one is less than 255. A length of 0 means the same row again. The byte 01 starts a row of zeros and is followed by a count of more such rows. The data has groups of a command byte and new bytes. The top 3 bits of the command are the number of new bytes minus 1, and the low 5 bits are the bytes to skip. When the low bits are 31, more skip bytes follow until one is less than 255.

**Image mode of the LBP-310 and LBP-320.** The page is one bitmap in the form `CSI 1;width;dpi;11;height;.r`, with `.&r` instead of `.r` on the LBP-320. *Width* is in units of 16 dots. Method 11, PackBits, runs over the whole bitmap, and the bits of every byte are in reverse order here. Behind the command the driver writes the byte 80 (hex), the size of the data in digits and four bytes 80 before the form feed.

## Open questions and notes

- The driver writes the count after 01 one lower than the rows it stands for once there are two or more, so its exact meaning should be checked with Canon's manual.
- Undocumented Printing gives other byte values for CSI, DCS and ST than Ghostscript. The values here are those of Ghostscript.

## Sources

- [IANA: application/vnd.canon-lips](https://www.iana.org/assignments/media-types/application/vnd.canon-lips)
- [Command summary of the LBP-8 A1 and A2](https://ftp.math.utah.edu/pub/tex/dvi/doc/canon.ltx)
- [Manual of Canon](https://oip.manual.canon/USRMA-0667-zz-SS-jaJP/contents/SS843_appendix_465mozisettokodoomotetokontororukomandor.html)
- [Undocumented Printing: LIPS](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/lips)
- [Undocumented Printing: CaPSL](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/capsl)
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/lips4/gdevl4r.c)
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/lips4/gdevlips.c)
- [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevlbp8.c)
- [gdevlbp3.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevlbp3.c)
- [gdevlbp3.txt](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/doc/gdevlbp3.txt)
