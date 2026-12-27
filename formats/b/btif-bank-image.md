---
id: btif-bank-image
name: "BTIF bank image"
also_known_as: ["Bank image TIFF"]
kinds: ["fax or scanned page"]
extensions: ["btif", "btf"]
mime_types: ["image/prs.btif"]
platforms: ["Windows"]
developers: ["NationsBank"]
first_released: "<=1998"
date_basis: "sourced; the date of the registration"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "original software"]
---

# BTIF bank image

Pictures of paid bank cheques, with the details of each cheque as text. NationsBank made it as an extension of [TIFF](../t/tiff.md) 6.0.

## How to recognise it

The beginning is the same as in any TIFF file. The extensions are `.btif` and `.btf`.

## Versions and variants

Version 1.3 of the specification was sent in with the registration.

## What opens it

| Program | What it does |
|---|---|
| NationsBank's plug-in for Netscape and its viewers (Windows) | showed the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IANA: image/prs.btif](https://www.iana.org/assignments/media-types/image/prs.btif). The specification it says is attached is not on that page.

## Samples

None found yet.

## Original software

No copy of the plug-in or the viewers was found.

## Related formats

- [TIFF](../t/tiff.md): the format it extends

## Technical specification

The picture can be packed as CCITT Group 4, JPEG, ABIC, or IOCA with ABIC. ABIC is not part of TIFF 6.0 and needed a licence from IBM, so ordinary TIFF programs can't open those files. Next to the pictures, the file has text with the date of issue, the date of payment, the amount and other details.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.iana.org/assignments/media-types/image/prs.btif> (7 August 1998)
