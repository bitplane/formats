---
id: ptg
name: "PTG"
also_known_as: []
kinds: ["raster"]
extensions: ["ptg"]
mime_types: []
platforms: []
developers: ["Ambient Design"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "PTG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ambientDesignArtRageProject"]
opened_by: "nothing found"
status: researched
needs: ["specification"]
---

# PTG

PTG (Painting) is the proprietary format used as the native image format of ArtRage, a paint program which apparently supports wet paint, since the official site claims that the information stored in the file includes "how much paint there is on the Canvas and how wet it is." ArtRage supports some other, more commmon, file types, to which you can save an image using the "Export" feature.

## How to recognise it

Files begin with the ASCII string `Ambient Design Project file`, or hex `41 6D 62 69 65 6E 74 20 44 65 73 69 67 6E 20 50 72 6F 6A 65 63 74 20 66 69 6C 65`.

Names other tools give it: `Ambient Design ArtRage project`, `Artrage :ptg:`.

## Versions and variants

| Kind | What differs |
|---|---|
| ArtRage 1 | the paper colour and the picture are stored apart |
| ArtRage 2 | small preview as PNG |
| ArtRage 2.5 (July 2007) | also has the whole picture as PNG |

From [the developer's post](https://newsgroup.xnview.com/viewtopic.php?p=50329).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| XnView | takes out a preview, says dexvert's author |
| ArtRage | the original program; reads and writes; can export common formats |

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/ArtRage)
- [Working with ArtRage files](http://www.artrage.com/manuals/working-with-artrage-files/)
- [Discussion of file conversion](http://forums.artrage.com/showthread.php?13114-Convert-PTG-to-other-image-file)
- [FILExt page](http://filext.com/file-extension/PTG)
- [The developer's post with example code](https://newsgroup.xnview.com/viewtopic.php?p=50329), on the XnView forum, July 2007

## Samples

- [dexvert samples: ambientDesignArtRageProject](https://sembiance.com/fileFormatSamples/image/ambientDesignArtRageProject/)

## Original software

- ArtRage 1.1 (2005); Windows 32-bit; full program, freeware
- Where: ArtRage 1.1 (2005) and ArtRage 2 for Macintosh on archive.org
- Best starting point available: a program that writes it

## Related formats

None known.

## Technical specification

After the opening text comes the name of the program, then a series of numbered blocks, each with its length. Two of the blocks are PNG pictures: a small preview, and, from ArtRage 2.5, the whole painting. The layout of the paint itself is not published.

## Open questions and notes

- from ArtRage 2.5 (July 2007) files hold a full-size PNG of the picture
- its developer posted code for finding it
- Other work: PNGCrushCS open issue #1049 (ArtRage painting (PTG))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PTG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PTG), CC0
- <https://archive.org/details/artrage1.1>
- <https://newsgroup.xnview.com/viewtopic.php?p=50329>
