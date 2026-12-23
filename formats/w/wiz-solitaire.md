---
id: wiz-solitaire
name: "Wiz Solitaire"
also_known_as: []
kinds: ["raster"]
extensions: ["deck"]
mime_types: []
platforms: []
developers: []
first_released: "~2002"
date_basis: "sourced"
registry_ids:
  just_solve: "Wiz Solitaire"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["wizSolitaireDeck"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Wiz Solitaire

Wiz Solitaire is computer software for playing card games. It was developed by Simone Tellini.

It has at least one native "deck" format, containing playing card graphics. (It also supports other formats, at least [REKO](../r/reko-cardset.md).)

## How to recognise it

Deck files start with ASCII "`WizSolitaireDeck`".

Names other tools give it: `Wiz Solitaire Deck`, `Wiz Solitaire cards Deck`, `deark: wizsolitaire`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | unpacks the pictures inside: every card is an ordinary JPEG in the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <https://ftp.zx.net.nz/pub/software/Win32/WinSite-95/games/> → WizSolitaireJava.zip - Wiz Solitaire v1.7(?) (Java based)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Wiz Solitaire website](https://www.tellini.org/products/mac/wiz-solitaire/)
- [Wiz Solitaire for iPad website](https://www.tellini.org/products/ios/wiz-solitaire-for-ipad/)

## Samples

- <https://ftp.zx.net.nz/pub/software/Win32/WinSite-95/games/> → WizSolitaireJava.zip → Decks/DragonWorks.deck
- There are a few dozen "WizSolitaire" files at [RekoNet](https://www.rekonet.org/listA.html).
- [dexvert samples: wizSolitaireDeck](https://sembiance.com/fileFormatSamples/image/wizSolitaireDeck/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Wiz_Solitaire>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Wiz_Solitaire), CC0
- [deark: `modules/reko.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/reko.c)
