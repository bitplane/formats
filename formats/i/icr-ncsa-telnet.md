---
id: icr-ncsa-telnet
name: "ICR (NCSA Telnet)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["NCSA"]
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ICR (NCSA Telnet)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# ICR (NCSA Telnet)

Interactive Color Raster (ICR) is a protocol for displaying graphics on a workstation using the NCSA Telnet application. It can also be used as a file format.

## How to recognise it

No signature was found.

## Versions and variants

Netpbm's tool was made for NCSA Telnet 2.3 for the Macintosh.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ppmtoicr (write-only)
- [NCSA Telnet](ftp://ftp.ncsa.uiuc.edu/Mac/Telnet/Telnet2.7/2.7b4/)

## Documentation

- [NCSA Telnet for the Macintosh User’s Guide](http://dwardmac.pitzer.edu/classes/skills/telnet/MacTelnet.pdf), Ch. 6: Interactive Color Raster Graphics

- Notes: NCSA Telnet user's guide, chapter 6

### More links

- [NCSA Telnet](https://en.wikipedia.org/wiki/NCSA_Telnet)

## Samples

None recorded yet.

## Original software

- [Netpbm: ppmtoicr](https://netpbm.sourceforge.net/doc/ppmtoicr.html), open source; writes the format
- NCSA Telnet, Macintosh; shows the pictures. No copy of this version was found
- Relatives: NCSA Telnet for Windows, [1.0 beta 2](https://archive.org/details/WTEL1B2_ZIP) (1993), and [BetterTelnet](https://archive.org/details/tucows_206669_BetterTelnet) (1999), a later Macintosh program that mends faults of NCSA Telnet. Whether they know this format was not checked

## Related formats

None recorded yet.

## Technical specification

Commands that begin with the escape character make a window, set up to 256 colours, and send the pixels. The method is like that of Tektronix terminals (Netpbm). The user's guide describes it.

## Open questions and notes

- a published escape-code description exists
- PNGCrushCS has a request for this format: [issue 845](https://github.com/Hawkynt/PNGCrushCS/issues/845)

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ICR_(NCSA_Telnet)), CC0
- <http://dwardmac.pitzer.edu/classes/skills/telnet/MacTelnet.pdf>
- [Netpbm: ppmtoicr](https://netpbm.sourceforge.net/doc/ppmtoicr.html)
