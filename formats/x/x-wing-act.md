---
id: x-wing-act
name: "ACT image (X-Wing series)"
also_known_as: ["ACT", "XACT"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["act"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Totally Games"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the CD-ROM edition of Star Wars: TIE Fighter, the first game known to use it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# ACT image (X-Wing series)

Backdrops and explosions in the space games TIE Fighter (the CD-ROM edition of 1995) and X-Wing vs. TIE Fighter with its add-on Balance of Power. A file holds one or more frames of up to 256 colours, each with its own table of colours and its own place around a common centre. The same data can also be a part of type `XACT` in an [LFD file](../l/lucasarts-lfd.md).

## How to recognise it

There is no signature. The first four bytes are the size of the file, and the number at 16 is normally 52, the size of the header.

An `.act` file from Adobe Photoshop is a table of colours of about 768 bytes and has nothing to do with this format.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ImageFormat-Act](https://github.com/MikeG621/ImageFormat-Act) (C#, open source) | library that reads, changes and writes the files |
| [LfdReader](https://github.com/MikeG621/LfdReader) (C#, open source) | library for LFD files; reads the part `XACT` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ImageFormat-Act, [`ACT_Image_File.txt`](https://github.com/MikeG621/ImageFormat-Act/blob/ac7cccd596369311097e7102cb90431ed3f971c2/ACT_Image_File.txt): a full description by the author of the library
- [`ActImage.cs`](https://github.com/MikeG621/ImageFormat-Act/blob/ac7cccd596369311097e7102cb90431ed3f971c2/ActImage.cs) and [`Frame.cs`](https://github.com/MikeG621/ImageFormat-Act/blob/ac7cccd596369311097e7102cb90431ed3f971c2/Frame.cs): the code

Both are by the same person. A search in repository names found no second reader.

## Samples

None recorded yet.

## Original software

- [X-Wing vs. TIE Fighter, demo](https://archive.org/details/XWingVsTIEFighter): 1997, for Windows
- [TIE Fighter, CD-ROM edition, German](https://archive.org/details/star-wars-tie-fighter-cd-rom-edition-german-deutsch): 1995, for DOS, disc image
- [X-Wing vs. TIE Fighter, Europe](https://archive.org/details/StarWarsXWingVsTIEFighterEurope): 1997, disc images
- [Balance of Power, Europe](https://archive.org/details/StarWarsXWingVsTIEFighterBalanceOfPowerEurope): the add-on

## Related formats

- [LucasArts LFD](../l/lucasarts-lfd.md): the container of the same games, with older kinds of pictures

## Technical specification

All numbers have 4 bytes, low byte first, unless the table says otherwise.

**File header:**

| Offset | Meaning |
|---|---|
| 0 | size of the file |
| 4 | the numbers of colours of all frames added up |
| 8 | 0 |
| 12 | place of the common colours |
| 16 | place of the table of frames, normally 52 |
| 20 | 0 |
| 24 | number of frames |
| 28 | width − 1 |
| 32 | height − 1 |
| 36, 40 | centre, x and y |
| 44 | 24 if there are common colours, otherwise 0 |
| 48 | number of common colours |

The table has the place of each frame, counted from the start of the file. The author of the description never saw a file with common colours.

**Frame header**, with places counted from the start of the frame:

| Offset | Meaning |
|---|---|
| 0 | size of the frame |
| 4 | place of the colours, normally 44 |
| 8 | place of the picture data |
| 12 | size of the frame once more |
| 16 | width |
| 20 | height |
| 24 | 8 bytes of 0 |
| 32 | L, the number of bits for a length in the short codes, 3 to 5 |
| 36 | 24 if the frame has colours of its own, otherwise 0 |
| 40 | number of colours |

A colour is red, green, blue and an unused byte.

**Picture data.** First come four numbers: left, top, right and once more top, counted from the centre. Then the rows follow, **from the bottom to the top**, and in each row the pixels go **from right to left**.

| Code | Meaning |
|---|---|
| `FB` s 0 | from now on add s to the colour of every short code |
| `FC` n | n + 1 clear pixels |
| `FD` n c | n + 1 pixels of colour c |
| `FE` | end of the row |
| `FF` | end of the frame, after the last row |
| other | short code: the low L bits are the number of pixels − 1, the bits above them are the colour, to which s is added |

Clear pixels are left at colour 0.

## Open questions and notes

- The text says that the places of the frames count from the table in one spot and from the file's start by its code. The code counts from the start of the file.
- One code sets s with 16 bits, but only the low byte is used, and the other was always 0.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars:_TIE_Fighter>, <https://en.wikipedia.org/wiki/Star_Wars:_X-Wing_vs._TIE_Fighter> (1997)
- [`Xact.cs`](https://github.com/MikeG621/LfdReader/blob/81c1d67247ee433bd8b09a6c676e41e10460f8c8/Xact.cs)
- [`ACT_Image_File.txt`](https://github.com/MikeG621/ImageFormat-Act/blob/ac7cccd596369311097e7102cb90431ed3f971c2/ACT_Image_File.txt)
- [`ActImage.cs`](https://github.com/MikeG621/ImageFormat-Act/blob/ac7cccd596369311097e7102cb90431ed3f971c2/ActImage.cs)
- [`Frame.cs`](https://github.com/MikeG621/ImageFormat-Act/blob/ac7cccd596369311097e7102cb90431ed3f971c2/Frame.cs)
