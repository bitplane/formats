---
id: msn-messenger-wink
name: "MSN Messenger wink"
also_known_as: ["Messenger Content Object"]
kinds: ["animation", "document, catalogue or container"]
extensions: ["mco", "mct"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "~2005"
date_basis: "estimate: an item of winks on the Internet Archive bears the date 30 March 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "MIME type"]
---

# MSN Messenger wink

Short animation with sound that plays in the chat window of the other person, sent with MSN Messenger or Windows Live Messenger. The file is a Microsoft cabinet with the animation, in Flash, and a description, `content.xml`, inside.

## How to recognise it

A cabinet, so it begins with `MSCF`. The name `content.xml` stands near the beginning.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| MSN Messenger, Windows Live Messenger | play them |
| [DMsn Winks Manager](https://sourceforge.net/projects/winksmanager/) | Java, open source; shows and plays `.mco` files |

## Documentation

- [TrID, MSN Messenger Wink](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mco.trid.xml): first bytes, from 197 files
- [Wink](https://en.wikipedia.org/wiki/Wink_%28animated_file%29): Wikipedia

## Samples

- [The Winks Archive](https://archive.org/details/the-msn-windows-live-messenger-winks-archive): collections of winks, with a program for fetching and installing them
- [Animal Crossing winks](https://archive.org/details/acww_winks): four files, each with a picture
- [Orangina "Feu"](https://archive.org/details/orangina_feu): one file

## Original software

- [MSN Messenger 7.0](https://archive.org/details/microsoft-msn-messenger-7.0) (Microsoft, Windows)
- [MSN Messenger 7.5](https://archive.org/details/install-msn-messenger-75) (Windows)
- [Windows Live Messenger 8.5](https://archive.org/details/wlm-8.5) (Windows)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

The cabinet is an open Microsoft format. No description of `content.xml` was found.

## Open questions and notes

- The ending `.mct` for winks is known only from lists of file endings. The files found all end in `.mco`.
- The date of 2005 is the one given by the person who uploaded the Animal Crossing winks, not one from Microsoft.

## Sources

- [TrID, MSN Messenger Wink](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mco.trid.xml)
- [Wink](https://en.wikipedia.org/wiki/Wink_%28animated_file%29)
