---
id: rpcs-ricoh
name: "RPCS (Ricoh)"
also_known_as: ["Refined Printing Command Stream"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers", "Windows"]
developers: ["Ricoh"]
first_released: "<=2002"
date_basis: "sourced limit: the paper on the printer IPSiO Color 8100 in Ricoh's technical report no. 28"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples"]
---

# RPCS (Ricoh)

Ricoh's own printer language for its office printers and copiers. It is made by Ricoh's printer drivers, first of all for Windows. The computer prepares the page in bands, with shapes and not only as one bitmap.

## How to recognise it

The text line `@PJL ENTER LANGUAGE=RPCS`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Ricoh's printers | print the data |
| Ricoh's RPCS drivers | make the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Ricoh has not published the format, according to Undocumented Printing.

- [Undocumented Printing: RPCS](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/rpcs), archived: how the language works and how a job starts
- [Wikipedia: Refined Printing Command Stream](https://en.wikipedia.org/wiki/Refined_Printing_Command_Stream): the drivers

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [RPDL (Ricoh)](../r/rpdl-ricoh.md): an older language of Ricoh

## Technical specification

None found.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Ricoh Technical Report no. 28](https://jp.ricoh.com/technology/techreport/28/pdf/C2804.pdf), in Japanese: the printer has both RPCS and RPDL
- [Undocumented Printing: RPCS](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/rpcs)
- [Wikipedia: Refined Printing Command Stream](https://en.wikipedia.org/wiki/Refined_Printing_Command_Stream)
