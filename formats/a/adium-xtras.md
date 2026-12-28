---
id: adium-xtras
name: "Adium icon and emoticon packs"
also_known_as: ["Adium Xtras"]
kinds: ["icon or cursor", "document, catalogue or container"]
extensions: ["adiumicon", "adiummenubaricons", "adiumemoticonset"]
mime_types: []
platforms: ["macOS"]
developers: ["The Adium Team"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "MIME type"]
---

# Adium icon and emoticon packs

Packs that change the look of Adium, a chat program for the Mac. The Mac shows each pack as one file, but it is a folder with ordinary pictures and a list. There are packs for the icon in the Dock, for the menu bar and for emoticons.

## How to recognise it

The extension names the kind: `.AdiumIcon`, `.AdiumMenuBarIcons` or `.AdiumEmoticonset`. Inside is a file with the extension `.plist`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Adium](https://github.com/adium/adium/tree/0f7136b34698b09e886f8a41f64d81636c47c567) | the original program, with open source |

## Documentation

- [Creating dock icons](http://web.archive.org/web/20130127232346/http://trac.adium.im/wiki/CreatingDockIcons), Adium's wiki
- [Creating menu bar icons](http://web.archive.org/web/20130211132735/http://trac.adium.im/wiki/CreatingMenuBarIcons), Adium's wiki

## Samples

From Adium's own source. Each is a folder:

- [`Adiumy Black.AdiumIcon`](https://github.com/adium/adium/tree/0f7136b34698b09e886f8a41f64d81636c47c567/Resources/Dock%20Icons/Adiumy%20Black.AdiumIcon), 7 files
- [`Adiumy.AdiumEmoticonset`](https://github.com/adium/adium/tree/0f7136b34698b09e886f8a41f64d81636c47c567/Resources/Emoticons/Adiumy.AdiumEmoticonset), 17 files
- [`Adiumy.AdiumMenuBarIcons`](https://github.com/adium/adium/tree/0f7136b34698b09e886f8a41f64d81636c47c567/Resources/Menu%20Bar%20Icons/Adiumy.AdiumMenuBarIcons), 3 files
- [`Adiumy Flashy.AdiumMenuBarIcons`](https://github.com/adium/adium/tree/0f7136b34698b09e886f8a41f64d81636c47c567/Resources/Menu%20Bar%20Icons/Adiumy%20Flashy.AdiumMenuBarIcons), 7 files

## Original software

- [Adium 1.5.10.4](https://adiumx.cachefly.net/Adium_1.5.10.4.dmg), for Mac OS X 10.7.5 or newer
- [Adium 0.89.1](https://adiumx.cachefly.net/AdiumX_0.89.1.dmg)

Both are from the [program's site](https://adium.im/), which has more versions.

## Related formats

None known.

## Technical specification

From Adium's wiki.

An `.AdiumIcon` holds PNG pictures and `IconPack.plist`. The list gives a title, the maker and a link, and then the pictures for each state: `Base`, `Online`, `Alert`, `Away`, `Connecting`, `Idle`, `Preview` and, if wanted, `Invisible`. A state can also be animated with several pictures. The icons have 128 by 128 pixels.

An `.AdiumMenuBarIcons` has an `Info.plist` and PNG pictures such as `online.png`, `away.png` and `offline.png`.

The emoticon packs were not described in the pages opened here.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Creating dock icons](http://web.archive.org/web/20130127232346/http://trac.adium.im/wiki/CreatingDockIcons)
- [Creating menu bar icons](http://web.archive.org/web/20130211132735/http://trac.adium.im/wiki/CreatingMenuBarIcons)
