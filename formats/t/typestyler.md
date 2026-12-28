---
id: typestyler
name: "TypeStyler"
also_known_as: []
kinds: ["vector"]
extensions: ["tsdx", "tsx"]
mime_types: []
platforms: ["Classic Mac OS", "macOS"]
developers: ["Strider Software", "Broderbund"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "TypeStyler"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# TypeStyler

A design file from TypeStyler, a Macintosh program by Strider Software for making fancy lettering. Broderbund sold the first versions. Later ones, for Mac OS X, were sold by Strider Software itself.

## How to recognise it

Old files have no extension. Numbers are big-endian. Tyler Thorsted compared files from many versions and found this at the start:

| Offset | What is there |
|---|---|
| 0 | height and width of the page in points, for example `02 DA 02 28` for 730 x 552 |
| 8 | four bytes for the version of the program that wrote the file, see below |
| 12 | size of the page at the zoom it was shown in |
| 20 | size of the page again |
| 28 | usually 144 bytes `FF`; a few files differ a little |
| 512 | print settings, for example `00 03 00 00 00 48 00 48`, 72 x 72 dots per inch |

His signature for versions 1 to 3 starts at offset 8: `00 00 02`, a byte from `30` to `FF`, 16 to 20 bytes of any value, then 64 bytes `FF`.

A document of version 10 or 11 is a folder with the extension `.tsdx`. In it are `QuickLook/Thumbnail.png`, a folder `Template`, `contents/PkgInfo`, `contents/TSDoc.tsx` and `contents/TypeStyler Document.xml`. `TSDoc.tsx` starts in the same way as the old files.

## Versions and variants

| Program version | File |
|---|---|
| 1 to 3 | one binary file |
| 10 and 11 | a folder with the extension `.tsdx`, with a `.tsx` file inside |

The version number at offset 8, last two bytes, by Thorsted:

| Program | Bytes |
|---|---|
| 1.0 beta | `02 34` |
| 1.0 | `02 35` |
| 1.5.2 | `02 39` |
| 2.0.1 | `02 3B` |
| 3.2.1 | `02 3D` |
| 3.43.2 | `02 DA` |
| 3.46.3 | `02 DB` |
| 3.5.8 | `02 DC` |
| 3.7.2 | `02 F9` |
| 10 | `03 30` |
| 11.6 | `03 36` |

Version 1.01 followed in January 1990 and could turn Type 1 fonts into the program's own SmoothFont format. The first version for Mac OS X was announced for 15 October 2009. 11.6, of 2019, was the last. Its maker says that it runs up to macOS 10.14 (Mojave) and not on 10.15 or later, and that there is no newer version.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| TypeStyler 1 to 3 (Classic Mac OS; closed) | original program. It exports EPS, Adobe Illustrator, Paint and PICT |
| TypeStyler 10 and 11 (Mac OS X 10.4 to macOS 10.14; closed) | original program. A user reports that it opens documents of the old program |

From the test in MacWEEK and a comment at The Mac Observer. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Last version of Typestyler 3.7.2](https://web.archive.org/web/20060621072553/http://typestyler.com:80/downloads/TS3.7.2_Installer.hqx)
- [Typestyler 11.6](https://web.archive.org/web/20220408094842/http://typestyler.com/download/TypeStyler_11.6.dmg.zip)

## Documentation

- [TypeStyler](https://preservation.tylerthorsted.com/2026/08/21/typestyler/) by Tyler Thorsted, 2026: history of the program and what is known of the file
- [Notes and signature for PRONOM](https://github.com/thorsted/PRONOM_Research/blob/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/TypeStyler/Readme.md), by the same author
- [MacWEEK, volume 4 number 5](https://archive.org/details/mac-week-v-4-n-5), early 1990: test of version 1.0, with its import and export formats
- [TypeStyler help](http://www.stridersoftware.com/help) by the maker, for version 11. It explains the program, not the file
- [Knowledge base](https://www.typestyler.com/knowledge.html) by the maker: which version runs on which Mac

## Samples

- [Sample files](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/TypeStyler/Samples) in Tyler Thorsted's repository: 30 files from versions 1.0 to 3.7.2, and one `.tsdx` folder from version 11

## Original software

- [TypeStyler 2.0](https://www.macintoshrepository.org/1755-typestyler-2-0) for the classic Macintosh
- [TypeStyler 3 and 3.7.2](https://www.macintoshrepository.org/1063-typestyler-3-and-3-7-2) for the classic Macintosh
- [TypeStyler](https://www.typestyler.com/), the site of the maker, still up in December 2026 with an expired certificate. It has [TypeStyler 11.6](https://typestyler.com/download/TypeStyler_11.6.dmg.zip) (142 MB, January 2019) and gives a [30-day trial](https://www.typestyler.com/try.html) of versions 10 and 11 by e-mail

None of them was opened for this page.

## Related formats

None known.

## Technical specification

What the ArchiveTeam wiki says:

### File Information

- TypeStyler Version 1-3 (Binary format)
- TypeStyler Version 10-11 ([Apple Bundle/Package Format](https://fileformats.archiveteam.org/wiki/Bundle_file_(OS_X))) package uses TSDX extension. Contains binary file with TSX extension.

## Open questions and notes

- The signature is from a private study of samples, not from the maker.
- The rest of the file, with the lettering itself, is not described anywhere that was found.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TypeStyler>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TypeStyler), CC0
- [Tyler Thorsted: TypeStyler](https://preservation.tylerthorsted.com/2026/08/21/typestyler/)
- [Readme of his signature](https://github.com/thorsted/PRONOM_Research/blob/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/TypeStyler/Readme.md)
- [MacWEEK, volume 4 number 5](https://archive.org/details/mac-week-v-4-n-5)
- [The Mac Observer: The Return of TypeStyler](https://web.archive.org/web/20111009043506/http://www.macobserver.com/tmo/article/the_return_of_typestyler/)
- <https://www.macintoshrepository.org/1063-typestyler-3-and-3-7-2>
- <https://www.macintoshrepository.org/1755-typestyler-2-0>
- <https://www.macworld.com/article/218665/typestyler_11_sports_new_grunge_styles_better_documentation_lower_price.html> (not checked: the site refuses automated readers)
- [TypeStyler: questions and answers](https://www.typestyler.com/faqs.html), [trial](https://www.typestyler.com/try.html) and [knowledge base](https://www.typestyler.com/knowledge.html), Strider Software
