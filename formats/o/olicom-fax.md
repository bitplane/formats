---
id: olicom-fax
name: "Olicom Fax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["ofx"]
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
needs: ["date", "versions", "documentation", "specification", "samples", "reverse engineering"]
---

# Olicom Fax

Fax pages. The name comes from XnView's format list, and the program behind it is not certain. Olitec, a French maker of modems, sold its modems with programs named Olicom and OLIFAX for Windows.

## How to recognise it

Not known. The extension is `.ofx`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | in its format list |

No open program that reads it was found.

## Documentation

No description of the file was found.

- [Un passeport pour le monde](https://archive.org/details/un-passeport-pour-le-monde-olitec), Olitec's handbook for its modem programs, in French. It does not name the ending `.ofx`

## Samples

None recorded yet.

## Original software

- [Olicom and Olifax-Voix](https://archive.org/details/olitec_fr_v2) (1999), which may be the program
- [Olifax Software](https://archive.org/details/olifax-software) (2000), a disc for the modems by Olitec, with Olicom in its folder `Olicom`. Its list names no `.ofx` file

## Related formats

None recorded yet.

## Technical specification

Not known.

## Open questions and notes

- PNGCrushCS has a reader with this name. No source was found for the header it expects (`OLFX`), so it is not counted as a reader here.
- Looked in TrID's definitions, the ArchiveTeam wiki and Wikipedia.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 304
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/OlicomFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/OlicomFax)
