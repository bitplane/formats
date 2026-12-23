---
id: media-pro
name: "Media Pro"
also_known_as: ["iView Media Pro", "Microsoft Expression Media"]
kinds: ["document, catalogue or container"]
extensions: ["ivc", "mpcatalog"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["iView Multimedia", "Microsoft", "Phase One"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of <=2006"
registry_ids:
  just_solve: "Media Pro"
  pronom: ["fmt/647", "fmt/648"]
  wikidata: ["Q59608150"]
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Media Pro

Catalogues of photos from a program that had several owners and names: iView Media Pro, Microsoft Expression Media and Phase One Media Pro. A catalogue lists pictures that are kept elsewhere. The program was discontinued in 2018.

## How to recognise it

- `.ivc`: the text `025i` at offset 4
- `.mpcatalog`: the text `030i` at offset 4

Early Macintosh versions used no extension, but the file type `IVWc` and the creator `IVW2`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| iView catalogues | not found | Early Macintosh files without an extension | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Media_Pro) |
| Expression Media (`.ivc`), [fmt/647](https://pronom.nationalarchives.gov.uk/fmt/647) | 30 April 2007 (program) | Microsoft's version | [Wikipedia](https://en.wikipedia.org/wiki/Phase_One_Media_Pro), [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Media_Pro) |
| Phase One Media Pro (`.mpcatalog`), [fmt/648](https://pronom.nationalarchives.gov.uk/fmt/648) | September 2011 (program) | Allows larger catalogues; still opens `.ivc` | [Wikipedia](https://en.wikipedia.org/wiki/Phase_One_Media_Pro), [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Media_Pro) |

PRONOM calls the second one "Media View Pro".

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| iView Media Pro, Expression Media, Media Pro | the original programs |

When the program ended, Phase One advised people to move their catalogues to Capture One.

## Documentation

None found for the file format.

- [Phase One Media Pro on Wikipedia](https://en.wikipedia.org/wiki/Phase_One_Media_Pro)

## Samples

None recorded yet.

## Original software

- [iView 2 and 3](https://macintoshgarden.org/apps/iview) on Macintosh Garden
- [Microsoft Expression Media 2 trial](https://web.archive.org/web/20090822192047/http://download.microsoft.com/download/4/7/B/47B6E0F3-EF66-4A38-AA36-3C6ECF690F36/Media_en.msi) (archived copy)

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File Information

Early versions of iView developed for Macintosh had no extension, but used Type/Code `IVWc/IVW2`

Microsoft Expression Media saved catalogs files using the IVC extension.

Phase One Media Pro could open IVC catalog files, but used the MPCATALOG extension for new catalogs.

#### Format Information

- IVC files begin with the ASCII `025i` at byte 4
- MPCATALOG files begin with the ASCII `030i` at byte 4

## Open questions and notes

- Wikipedia gives two dates for Microsoft buying iView: June 2006 and 27 June 2007.

## Sources

- Date: <https://en.wikipedia.org/wiki/Phase_One_Media_Pro>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Media_Pro), CC0
