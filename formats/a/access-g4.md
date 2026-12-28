---
id: access-g4
name: "Access G4"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["g4", "acc"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# Access G4

A fax or scanned page format that XnView lists as "Access", with the extensions `.g4` and `.acc`. The name suggests CCITT Group 4 compression. What program wrote it was not found.

## How to recognise it

Not found. TrID's definitions have no entry for it.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org were searched for the name on 28 December 2026.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has an entry called AccessFax with a two-byte zero signature and an 8-byte header. It names no source for that layout, so it is not used here.
- Not checked: a list of file endings has `.ag4` for an "Access G4 File" and puts Microsoft's name next to `.ag4` and `.g4`. Nothing else was found that links the format to Microsoft.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 26
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/AccessFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AccessFax)
