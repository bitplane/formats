---
id: ssi-packed-library-tlb
name: "SSI packed library TLB"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tlb", "glb"]
mime_types: []
platforms: ["DOS"]
developers: ["Strategic Simulations"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ssiTLB"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# SSI packed library TLB

A file that holds many pictures for games by Strategic Simulations (SSI).

## How to recognise it

Files start with `48 4C 49 42` (`HLIB`). From TrID.

## Versions and variants

None recorded.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| tlb2bmp (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found that could be read. The converter TLB2BMP has [a text file](http://frua.rosedragon.org/pc/misc/tlb2bmp.txt), but its site does not allow automated readers.

## Samples

- [dexvert samples: ssiTLB](https://sembiance.com/fileFormatSamples/image/ssiTLB/)

## Original software

- TLB2BMP; DOS; converter; a third party's
- Where: the converter TLB2BMP.EXE is in dexvert's repository; the games were not looked for further
- Best starting point available: only a viewer or converter

## Related formats

None known.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [dexvert: `src/format/image/ssiTLB.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ssiTLB.js)
- [dexvert: `dos/TLB2BMP.EXE`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/dos/TLB2BMP.EXE)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
