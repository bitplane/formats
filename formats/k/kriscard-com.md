---
id: kriscard-com
name: "KrisCard COM"
also_known_as: ["KrisCards"]
kinds: ["raster"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: ["Duckbill Group"]
first_released: "<=1993"
date_basis: "sourced limit: KrisCards Jr 1.2"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["krisCard"]
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering", "documentation"]
---

# KrisCard COM

A greeting card that is also a DOS program: running the `.com` file shows the card. Cards were made with KrisCards, by Duckbill Group LLC.

## How to recognise it

By the program code at the start of the file. TrID has patterns for cards made with KrisCards Jr 1.2 and KrisCards 2.0. It also knows a card or template file, `.krs`, which begins `4B 43 80 02 5E 01 00 00 FF FF`.

Names other tools give it: `16bit COM self displaying KrisCard`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| KrisCards Jr 1.2 | not found | Starts `B8 00 1A CD 10` | [TrID](https://mark0.net/soft-trid-deflist.html) |
| KrisCards 2.0 | not found | Different code: `B8`, then `01 BB` at offset 2 | [TrID](https://mark0.net/soft-trid-deflist.html) |

## What opens it

No reader for the picture was found. dexvert runs the card in a DOS emulator and takes a screenshot.

## Documentation

None found.

## Samples

- [dexvert samples: krisCard](https://sembiance.com/fileFormatSamples/image/krisCard/)
- Of these, by the list there: [TRIFOLD.COM](https://sembiance.com/fileFormatSamples/image/krisCard/TRIFOLD.COM) (19,836 bytes), [CLINKLAS.COM](https://sembiance.com/fileFormatSamples/image/krisCard/CLINKLAS.COM) (29,250 bytes), [US2U1994.COM](https://sembiance.com/fileFormatSamples/image/krisCard/US2U1994.COM) (31,131 bytes)

## Original software

- KrisCards Jr 1.2 for DOS (1993): `KRIS_JR1.ZIP` and `KRIS_JR2.ZIP` in the folder `GRAPHICS` of [So Much Shareware 4](https://archive.org/details/So_Much_Shareware_4_Power_User_Software_1994). It makes Christmas cards that show themselves.

## Related formats

- [KrisCards card or template](../k/kriscards-card.md): the card before it is made into a program

## Technical specification

Not known. The picture data is inside the program file.

## Open questions and notes

- KrisCards 2.0 was not found.

## Sources

- Date: [So Much Shareware 4](https://archive.org/details/So_Much_Shareware_4_Power_User_Software_1994), whose copy of KrisCards Jr 1.2 is of 1993
- [dexvert: `src/format/image/krisCard.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/krisCard.js)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
