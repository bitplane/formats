---
id: zenographics-mirage
name: "Zenographics Mirage picture"
also_known_as: ["Mirage IMA", "ZenoGraphics Metafile", "ZGM"]
kinds: ["vector"]
extensions: ["ima", "zgm"]
mime_types: []
platforms: ["Windows"]
developers: ["Zenographics"]
first_released: "<=1989"
date_basis: "sourced limit: ZGM in a table of March 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "platform", "samples", "original software", "documentation", "reverse engineering"]
---

# Zenographics Mirage picture

Pictures of Mirage, a program by Zenographics for business graphics and presentations. It had two formats. IMA was its own. ZGM, the ZenoGraphics Metafile, was a reduced form of CGM that the software of film recorders could read.

## How to recognise it

By TrID's list, made from 546 files, an IMA file has `00 00 00` at offset 1, `00 25 01` at offset 5 and `FF` at offset 29, and holds the word OBJECT somewhere. The bytes at offsets 0 and 4 differ.

No first bytes are known for ZGM.

## Versions and variants

| Kind | What is known |
|---|---|
| IMA, older | used by Mirage 5.12 and earlier |
| IMA, newer | came with Mirage 5.20 |
| ZGM | "a subset of CGM", by a magazine of 1990 |

Whether TrID's bytes belong to the older or the newer IMA isn't said.

## What opens it

No program that opens it today was found.

## Documentation

- [Graphics File Formats FAQ, part 3](http://www.faqs.org/faqs/graphics/fileformats-faq/part3/): a few lines about IMA and its two versions
- [MCmicrocomputer 95](https://archive.org/details/MC_microcomputer-095), April 1990, in Italian: the software of the film recorder Polaroid CI-4400 reads ZGM and writes CGM or Mirage IMA
- [Computer Graphics World, March 1989](https://archive.org/details/computer-graphics-world-march-1989): a table names "Videoshow Pic/ZGM" among the inputs of a film recorder
- [TrID's list](https://mark0.net/soft-trid-deflist-i.html), which has IMA as "Zenographics Mirage Image"

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "Zenographics". The maker's site zeno.com was looked at in the web archive of 1999. It has a [list of technical notes for Mirage](https://web.archive.org/web/19990202233423/http://www.zeno.com/tech/mirindex.htm), but not the program. zenographics.com is an empty page today.

## Related formats

- [CGM](../c/cgm.md): the standard that ZGM is a part of
- [SuperPrint spool file (IMF)](../s/superprint-imf.md): a print file of the same maker
- [Zenographics ZjStream](../z/zjstream.md): the same maker's language for printers

## Technical specification

The layout of IMA isn't known. For ZGM a reader for CGM is the thing to try first.

## Open questions and notes

- Zenographics also sold Pixie, a program for charts under Windows 2. [A disk of Pixie 1.02](https://archive.org/details/zenographics_pixie_102) of 1988 is at the Internet Archive. Whether Pixie reads or writes IMA or ZGM isn't known, and the disk was not opened.
- TrID calls Mirage a Windows program. No other source for the system was found.

## Sources

- Date: [Computer Graphics World, March 1989](https://archive.org/details/computer-graphics-world-march-1989)
- [Graphics File Formats FAQ, part 3](http://www.faqs.org/faqs/graphics/fileformats-faq/part3/)
- [MCmicrocomputer 95](https://archive.org/details/MC_microcomputer-095)
- [TrID's list](https://mark0.net/soft-trid-deflist-i.html)
