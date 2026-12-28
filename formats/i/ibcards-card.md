---
id: ibcards-card
name: "IBCards business card (IBC, IBT)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ibc", "ibt", "key"]
mime_types: []
platforms: ["Windows"]
developers: ["CR Technologies"]
first_released: "<=1998"
date_basis: "sourced limit: [the maker's page](http://web.archive.org/web/19980121202636/http://www.crtechnologies.com/IBCards/), as kept on 21 January 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# IBCards business card (IBC, IBT)

Business cards with links, to be sent over the Internet or shown on web pages. IBCards was a free program for making them.

## How to recognise it

| Ending | Start of the file | Files behind the definition |
|---|---|---|
| `.ibc`, card | `16 00 00 00 15`, then `IBCards Version 1.` | 5 |
| `.ibt`, template | `00 01 00 00 14`, then `Version 1.0.`; ` IBCard` at offset 18 | 8 |
| `.key`, key | `1F 00 00 00 1E`, then `Version 1.0.`; ` IBCards Key File` at offset 18 | 2 |

This is from TrID ([I](https://mark0.net/soft-trid-deflist-i.html), [K](https://mark0.net/soft-trid-deflist-k.html)).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IBCards (Windows, closed, free) | the program itself |

## Documentation

- [IBCards, copy of January 1998](http://web.archive.org/web/19980121202636/http://www.crtechnologies.com/IBCards/)

## Samples

- [crtibc.zip](https://web.archive.org/web/19980524150141/http://www.crtechnologies.com:80/crtibc.zip) and [ibcard.zip](https://web.archive.org/web/19980524151508/http://www.crtechnologies.com:80/IBCards/ibcard.zip), small packages from the maker's site; by their names they hold cards. Not unpacked

## Original software

- [IBC.zip](https://web.archive.org/web/19980524152019/http://www.crtechnologies.com:80/IBCards/download/IBC.zip), 462 kB, from the maker's download folder, kept by the web archive in May 1998

## Related formats

None known.

## Technical specification

Not described.

## Open questions and notes

None recorded yet.

## Sources

- [IBCards, copy of January 1998](http://web.archive.org/web/19980121202636/http://www.crtechnologies.com/IBCards/)
