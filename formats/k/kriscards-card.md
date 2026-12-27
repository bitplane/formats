---
id: kriscards-card
name: "KrisCards card or template"
also_known_as: []
kinds: ["raster"]
extensions: ["krs"]
mime_types: []
platforms: ["DOS"]
developers: ["Duckbill Group"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["krisCardsCardTemplate"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "samples", "documentation", "specification", "reverse engineering", "original software"]
---

# KrisCards card or template

A greeting card, or a pattern for one, from KrisCards, a DOS program by Duckbill Group LLC. The program can turn a card into a small program that shows itself.

## How to recognise it

Begins with `4B 43 80 02 5E 01 00 00 FF FF` (TrID, from 25 files).

## Versions and variants

No versions were found.

## What opens it

No open reader was found.

## Documentation

None found.

## Samples

None found yet.

## Original software

No copy was found.

- Perhaps an earlier program of the same kind: Kris_Jr 1.2, which makes Christmas cards that show themselves, as `KRIS_JR1.ZIP` and `KRIS_JR2.ZIP` (1993) in the folder `GRAPHICS` of the disc [So Much Shareware 4](https://archive.org/details/So_Much_Shareware_4_Power_User_Software_1994). Whether it has to do with KrisCards is not known

It was not opened for this page.

## Related formats

- [KrisCard COM](../k/kriscard-com.md): the finished card, as a program

## Technical specification

Not known.

## Open questions and notes

- After `KC`, the bytes `80 02 5E 01` read as 640 and 350 with the low byte first. That is the size of an EGA screen, so they may be the size of the card. No source says so.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (KrisCards card/template)
- [dexvert's list of formats it cannot open](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/UNSUPPORTED.md)
