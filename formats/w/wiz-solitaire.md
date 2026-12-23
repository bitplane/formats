---
id: wiz-solitaire
name: "Wiz Solitaire"
also_known_as: []
kinds: ["raster"]
extensions: ["deck"]
mime_types: []
platforms: []
developers: ["Simone Tellini"]
first_released: "~2002"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Wiz Solitaire"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["wizSolitaireDeck"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Wiz Solitaire

Sets of playing cards for Wiz Solitaire, a collection of card games by Simone Tellini. The program can also use [REKO](../r/reko-cardset.md) cards.

## How to recognise it

Files start with the text `WizSolitaireDeck`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | unpacks the pictures inside: every card is an ordinary JPEG in the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- <https://ftp.zx.net.nz/pub/software/Win32/WinSite-95/games/> → WizSolitaireJava.zip - Wiz Solitaire v1.7(?) (Java based)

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

- [REKO cardset](../r/reko-cardset.md): another format for playing cards, which the program also reads

## Technical specification

From the source of deark. After the text and 4 more bytes, the cards follow one after the other, from byte 20. Each has a little data that says which card it is, a length, and a complete [JPEG](../j/jpeg.md) picture. The first one is the back of the cards.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Wiz_Solitaire>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Wiz_Solitaire), CC0
- [deark: `modules/reko.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/reko.c)
