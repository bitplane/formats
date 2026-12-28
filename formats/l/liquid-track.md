---
id: liquid-track
name: "Liquid Track (LQT)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["lqt"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Liquid Audio"]
first_released: "<=1998"
date_basis: "sourced limit: a book of 1998 on web audio tells of the Liquid Track"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "specification", "reverse engineering"]
---

# Liquid Track (LQT)

A song for sale over the net, by the firm Liquid Audio. One file holds the coded music together with the cover picture, the words and the rules on what the buyer may do with it. The converter Konvertor lists "Liquid Track (image)" among the picture formats; it presumably takes out the cover picture.

## How to recognise it

By [TrID](https://mark0.net/soft-trid-e.html) the file starts with `4C 69 63 6B 00 00 00 02 00`, the letters `Lick` and five more bytes. Its rule rests on 4 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Konvertor (Windows, closed) | reads the file, by its own list |
| Liquid Player (Windows and Classic Mac OS, closed) | plays the file |

No program was run for this page.

## Documentation

- [ReallyRareWares on Liquid Audio](https://www.rarewares.org/rrw/liquid.php): how masters and tracks were made, and which kinds of sound they hold
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

None recorded yet.

## Original software

All from [ReallyRareWares](https://www.rarewares.org/rrw/liquid.php), which also gives the dates.

- [Liquifier Pro 5.0 beta 2](https://www.rarewares.org/rrw/files/aac/liquid/LiquifierPro5.0-b24.exe), Windows, 23 December 1999: makes the masters (`.lqm`). The page says it will not install on Windows XP
- [Liquifier 4.0](https://www.rarewares.org/rrw/files/aac/liquid/liquifier4.zip), Windows, 24 February 1999
- [Liquid Player 5.0](https://www.rarewares.org/rrw/files/aac/liquid/lmp50026b.exe), Windows, 7 August 1999
- [Liquid Player 5.1](https://www.rarewares.org/rrw/files/aac/liquid/LiquidPlayer5.1Installer.sit), Classic Mac OS, 12 April 2001; also [version 5.0 on archive.org](https://archive.org/details/liquidplayer5mac)
- [lqm2lqt 2.0](https://www.rarewares.org/rrw/files/aac/liquid/lqm2lqt.zip), Windows, 10 August 2000: turns a master into a track

## Related formats

- `.lqm`: the Liquid Master, from which the shop made the track

## Technical specification

Only the first bytes are known. The sound is AAC, AC-3 or MP3, by ReallyRareWares.

## Open questions and notes

- Searched for this name: archive.org (titles and full text), GitHub and the web. The maker's programs were found, but no sample
- With Liquifier and lqm2lqt a sample could be made.

## Sources

- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- Date: [the book of 1998](https://archive.org/details/webdevelopercomg0000alve), read as a search result only
- [TrID](https://mark0.net/soft-trid-e.html), its definition "Liquid Audio"
- [ReallyRareWares on Liquid Audio](https://www.rarewares.org/rrw/liquid.php)
