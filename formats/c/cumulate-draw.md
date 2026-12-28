---
id: cumulate-draw
name: "Cumulate Draw drawing (FMD, MMD)"
also_known_as: []
kinds: ["vector"]
extensions: ["fmd", "mmd"]
mime_types: []
platforms: ["Web"]
developers: ["Cumulate Labs"]
first_released: "~2006"
date_basis: "estimate: the web archive has the maker's page from 5 December 2006 on"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification", "original software"]
---

# Cumulate Draw drawing (FMD, MMD)

Drawings of Cumulate Draw, a drawing program that ran in a web browser. It later became Project Draw of Autodesk Labs.

## How to recognise it

| Ending | Start of the file | Files behind the definition |
|---|---|---|
| `.fmd` | `<svg xmlns="http://www.w3.org/2000/svg"` | 6 |
| `.mmd` | `<?xml:` | 8 |

Both hold the text `schemas-cumulatelabs-com` further on. This is from TrID ([F](https://mark0.net/soft-trid-deflist-f.html), [M](https://mark0.net/soft-trid-deflist-m.html)).

## Versions and variants

- `.fmd`: SVG with additions
- `.mmd`: probably VML, the vector language of Internet Explorer, since the strings TrID lists include `fillcolor`, `strokeweight` and `coordsize`

## What opens it

| Program | What it does |
|---|---|
| Cumulate Draw (web page, gone) | the program itself; ran in Internet Explorer 6 and later and in Firefox 1.5 and later |

## Documentation

- [Cumulate Draw, copy of January 2008](https://web.archive.org/web/20080110073001/http://www.cumulatelabs.com:80/cumulatedraw/): says that it has become Project Draw
- [Cumulate Draw on SourceForge](https://sourceforge.net/projects/cumulatedraw/): a project page without files

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker.

## Related formats

None known.

## Technical specification

Not described. From the strings in TrID's definitions, both kinds hold a zoom factor and connection points beside the shapes; the page size is named only for `.fmd`.

## Open questions and notes

None recorded yet.

## Sources

- [Cumulate Draw, copy of January 2008](https://web.archive.org/web/20080110073001/http://www.cumulatelabs.com:80/cumulatedraw/)
- [Cumulate Draw on SourceForge](https://sourceforge.net/projects/cumulatedraw/)
