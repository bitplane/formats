---
id: modaris-pattern-symbol
name: "Modaris pattern symbol"
also_known_as: ["PST"]
kinds: ["vector"]
extensions: ["pst"]
mime_types: []
platforms: ["Windows"]
developers: ["Lectra"]
first_released: "<=2025"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "documentation", "samples", "reverse engineering"]
---

# Modaris pattern symbol

A symbol for sewing patterns in Modaris, the clothing design program of Lectra. Only the marks by which TrID knows the file are recorded.

## How to recognise it

[TrID](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28pst%29%20%28application_octet-stream%29%20Modaris%20Pattern%20Symbol.yaml) wants the text `GRAPHIV` at byte 2 and the text `PICT` somewhere in the file. The second may point to a [Macintosh PICT](../p/pict.md) drawing inside, but nothing confirms that.

`.pst` is also a [Ulead pattern](../u/ulead-pattern.md), a LightWave preset and an Outlook mail folder.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Lectra Modaris (Windows) | reads the format, going by its name in TrID |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TrID's entry](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28pst%29%20%28application_octet-stream%29%20Modaris%20Pattern%20Symbol.yaml)

Two searches found nothing else about it.

## Samples

None recorded yet.

## Original software

Modaris is still sold. The [maker's page](https://www.lectra.com/en/products/modaris-expert) has no download. The Internet Archive has:

- [Modaris V6R1C1](https://archive.org/details/mdsv6r1c1) (541 MB, ZIP), the CD with manuals in many languages. The program uses FLEXlm for its licence
- [Modaris V8 and Diamino V6](https://archive.org/details/lectramodarisv8anddiaminov6) (1.9 GB, RAR)
- [Lectra Basics apparel R3](https://archive.org/details/lectrabasicsappa0000unse), a CD for Windows of 1996. Only a scan for lending, without the files

No file named `.pst` is in the lists of contents of the first two. None of them was opened or run for this page.

## Related formats

None recorded yet.

## Technical specification

No description of the layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://web.archive.org/web/20251015081936/http://mark0.net/soft-trid-deflist-p.html> (TrID's list of file types, copy of 15 October 2025, which is a limit. The program is much older: one CD with it is of 1996)
- [TrID's entry](https://github.com/Papyrus7914/TrId2-file-type-identifier/blob/04ad7159f266b5e94de2215ea876a8b6a8fef49f/database/%28pst%29%20%28application_octet-stream%29%20Modaris%20Pattern%20Symbol.yaml)
- [Lectra: Modaris](https://www.lectra.com/en/products/modaris-expert)
- Internet Archive: [Modaris V6R1C1](https://archive.org/details/mdsv6r1c1) with its list of contents, [Modaris V8](https://archive.org/details/lectramodarisv8anddiaminov6) and [Lectra Basics apparel R3](https://archive.org/details/lectrabasicsappa0000unse)
