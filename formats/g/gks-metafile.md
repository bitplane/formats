---
id: gks-metafile
name: "GKS metafile"
also_known_as: ["GKSM"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: []
developers: ["ISO"]
first_released: "1985"
date_basis: "sourced; the year of the standard"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "original software"]
---

# GKS metafile

A record of a session with GKS, the Graphical Kernel System, which was the first ISO standard for computer graphics. Programs that drew with GKS could save what they had drawn to such a file and play it back later on another device.

## How to recognise it

Not known. Descriptions often call the format GKSM; no fixed beginning was found in a source that could be read.

## Versions and variants

| Kind | Defined in |
|---|---|
| GKS metafile (GKSM), a log of the session | annex E of the GKS standard |
| GKS session metafile | annex H, added in 1991; built from [CGM](../c/cgm.md) elements |
| NDC metafile | ISO/IEC 7942-2:1997 |

## What opens it

No open reader was found.

## Documentation

- [ISO 7942:1985, Amendment 1 (1991)](https://cdn.standards.iteh.ai/samples/14916/03ec1554545d4c3096e5b96becef9007/ISO-7942-1985-Amd-1-1991.pdf): the first pages, with the start of the session metafile
- [Enderle, Kansy, Pfaff: "The GKS Metafile"](https://link.springer.com/chapter/10.1007/978-3-642-96707-8_12), a book chapter of 1984 (not read)
- DEC GKS Reference Manual, volume I, April 1989: its chapter 10 is about writing and reading these files (not read; the scan is large)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [CGM](../c/cgm.md): the metafile standard for finished pictures
- [PHIGS archive](../p/phigs-archive.md): the counterpart for 3D

## Technical specification

Of the session metafile, the pages that could be read say this. A file is one session, not a row of pictures. It is put between the elements BEGIN GKS SESSION METAFILE and END GKS SESSION METAFILE, with a description, then the body of the session. Unlike in CGM, nothing has a default value, so the writer stores every setting when the session starts. The byte layout of the older GKSM was not found.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Graphical_Kernel_System> (ISO 7942 was ratified in 1985)
- <https://cdn.standards.iteh.ai/samples/14916/03ec1554545d4c3096e5b96becef9007/ISO-7942-1985-Amd-1-1991.pdf>
- [PPPL: CGM supplement](https://w3.pppl.gov/ngdoc/ng/supplements/cgm_supp/cgm_supp.html), for annex E
