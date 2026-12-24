---
id: fsh-ea-sports
name: "FSH (EA Sports)"
also_known_as: ["QFS", "SHPI"]
kinds: ["raster", "texture"]
extensions: ["fsh", "qfs", "ssh", "msh", "xsh", "psh", "gsh", "cmb"]
mime_types: []
platforms: ["Windows", "PlayStation", "PlayStation 2", "Xbox", "PSP", "GameCube", "Wii", "Game Boy Advance"]
developers: ["Electronic Arts"]
first_released: "1994"
date_basis: "sourced; the year of the first game known to use it"
registry_ids:
  just_solve: "FSH (EA Sports)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# FSH (EA Sports)

FSH is a texture format in PC games by Electronic Arts, such as the NBA Live series. One file can hold many pictures. Other machines have sister formats, such as SSH, XSH, PSH and GSH.

## How to recognise it

Extension `.fsh`. Type 1 files begin with `SHPI`, and type 2 files with `ShpF`. The sister formats have other last letters, such as `SHPS` or `ShpX`.

## Versions and variants

There are two main types, according to the wiki pages that EA Graphics Manager links to, and many ways to store the pixels. The ArchiveTeam wiki warns that some viewers fail for this reason.

### QFS

A `.qfs` file is a packed `.fsh` file from The Need for Speed (1994) and its sequels up to Hot Pursuit 2. It begins with `SHPI` after unpacking ([TailsLab](https://andygura.github.io/tailslab/tnfs-se/shpiblock/)).

## What opens it

| Program | What it does |
|---|---|
| [EA Graphics Manager](https://github.com/bartlomiejduda/EA-Graphics-Manager) (Python) | shows, exports and replaces pictures; also reads the sister formats; its README lists the kinds |
| [TailsLab](https://github.com/AndyGura/nfs-resources-converter), before called nfs-resources-converter | opens `.fsh` and `.qfs`, shows the pictures and saves them as PNG; can put PNG files back into `.qfs` |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) (Java) | shows the `SHPI` and `SHPS` pictures of some games |
| PNGCrushCS (C#) | decodes the picture; gives no source for its layout |
| [FshEd](http://forums.nba-live.com/downloads.php?cat=3) (Windows) | editor, listed by the ArchiveTeam wiki |
| IrfanView (with a plug-in), XnView, Konvertor | listed by the ArchiveTeam wiki; not confirmed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EA SSH FSH Image, type 1](https://rewiki.miraheze.org/wiki/EA_SSH_FSH_Image_(Type_1)) and [type 2](https://rewiki.miraheze.org/wiki/EA_SSH_FSH_Image_(Type_2)), Reverse Engineering Wiki: the layout
- [TailsLab: FSH and QFS](https://andygura.github.io/tailslab/tnfs-se/shpiblock/)
- [EA SSH FSH Image](https://github.com/XeNTaXBackup/XentaxBackup/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml), page of the XeNTaX wiki in its backup: header, list, blocks and a table of kinds with games
- EA Graphics Manager's source: [`dir_entry.py`](https://github.com/bartlomiejduda/EA-Graphics-Manager/blob/2f8100f771c0db0b4e08f25886c0a44da13d8f8a/src/EA_Image/dir_entry.py) (kinds and picture headers), [`ea_image_main.py`](https://github.com/bartlomiejduda/EA-Graphics-Manager/blob/2f8100f771c0db0b4e08f25886c0a44da13d8f8a/src/EA_Image/ea_image_main.py) (file header and list), [`ea_image_decoder.py`](https://github.com/bartlomiejduda/EA-Graphics-Manager/blob/2f8100f771c0db0b4e08f25886c0a44da13d8f8a/src/EA_Image/ea_image_decoder.py) (pixels)
- Game Extractor's source: [`Viewer_BIG_BIGF_CMB.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIG_BIGF_CMB.java), the `SHPS` pictures of NHL 2002
- The NBA Live wiki's page on FSH no longer exists

## Samples

- <http://www.nba-live.com/jaosming/> → *.fsh
- [dexvert samples: fshArchive](https://sembiance.com/fileFormatSamples/archive/fshArchive/)

## Original software

None recorded yet.

## Related formats

- [Need for Speed FAM](../n/need-for-speed-fam.md): a container of the same game

## Technical specification

From EA Graphics Manager, Game Extractor and the XeNTaX wiki. There are two generations. "SHP" is written in capitals in the first and as `Shp` in the second.

### Signatures

| First kind | Second kind | Machine |
|---|---|---|
| `SHPI` | `ShpF` | PC |
| `SHPP` | none known | PlayStation |
| `SHPS` | `ShpS` | PlayStation 2 |
| `SHPX` | `ShpX` | Xbox |
| `SHPM` | `ShpM` | PSP |
| `SHPG` | `ShpG` | GameCube, Wii |
| `SHPA` | `ShpA` | Game Boy Advance |

### First kind

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature |
| 4 | 4 | size of the file, always little-endian |
| 8 | 4 | number of pictures |
| 12 | 4 | version, four characters such as `G354` |
| 16 | 8 each | list of pictures: a name of 4 characters, then the offset from the start of the signature |

All numbers but the file size are big-endian in `SHPG` and little-endian in the others. After the list there may be the words "Buy ERTS", which only fill the space up to a multiple of 16. The list need not be in the order of the offsets.

Each picture starts with 16 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of pixels, in the low 7 bits. The top bit says that the pixels are packed |
| 1 | 3 | size of this block with its header and smaller levels, or 0 if nothing follows the picture |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | x of the centre, signed |
| 10 | 2 | y of the centre, signed |
| 12 | 2 | low 12 bits: x of the left side; above them one bit each for "referenced", "swizzled" and "transposed", and one reserved |
| 14 | 2 | low 12 bits: y of the top; high 4 bits: number of smaller levels |

The pixels follow, the largest level first. When the block size isn't 0, another block starts behind it: a palette or a note.

### Second kind

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature |
| 4 | 4 | size of the file, little-endian |
| 8 | 4 | number of pictures, big-endian |
| 12 | 4 | size of the header and the list, big-endian |
| 16 | varies | list: offset and size of 4 bytes each, then the name, ended by a zero byte |

The numbers of the list are little-endian only in `ShpM` and `ShpA`. The numbers of the pictures are big-endian in `ShpG` and `ShpM`, and little-endian in the others. Each picture has 32 bytes in front: the kind (1 byte), flags (3 bytes), and seven numbers of 4 bytes: block size, offset of the pixels from this header, size of the pixels, left x, top y, width and height. In the flags, bit 0 marks the new format, bit 1 packed pixels and bit 14 swizzled ones. Bits 20 to 23 are the number of smaller levels.

### Kinds of pixels

| Kind | Pixels | Machine, as far as the wiki names a game |
|---|---|---|
| 1, 2 | palette with 4 and 8 bits | PlayStation 2 |
| 3, 4, 5 | 5-5-5-1, 24-bit RGB, 32-bit RGBA | PlayStation 2 |
| 8 to 15 | "GST", a packed form of palette pictures on the PlayStation 2 | PlayStation 2 |
| 20, 21, 22 | 5-6-5, RGB5A3 and ARGB, big-endian | |
| 24, 25, 30 | palette with 4 and 8 bits, and CMPR | |
| 64, 65, 66 | palette with 4 and 8 bits, and 15-bit colours | PlayStation |
| 67 | 24-bit RGB | |
| 69, 70, 71 | DXT1, DXT3 and DXT5 as the PSP orders them | |
| 88, 89, 90, 91 | 5-6-5, 5-6-5, 4-4-4-4, 32-bit RGBA | |
| 92, 93 | palette with 4 and 8 bits | PSP |
| 96, 97, 98 | [DXT1, DXT3 and DXT5](../d/directdraw-surface.md) | PC |
| 99 | ETC1 | |
| 100 | 8-bit grey in EA Graphics Manager; PVRTC with 4 bits says the wiki | |
| 101 | brightness and opacity, 8 bits each | |
| 102, 106 | 24 bits with 6 for each value; 32 bits with 10 for each colour and 2 for opacity | |
| 104 | YUY2 | |
| 109 | 4-4-4-4, opacity in the highest bits | PC |
| 115, 119 | palette with 8 and 4 bits | |
| 120 | 5-6-5, red highest | PC |
| 121, 123 | palette with 4 and 8 bits | PC |
| 125, 126, 127 | 32-bit BGRA, 1-5-5-5 with opacity highest, 24-bit BGR | PC |
| 130, 131 | kinds 2 and 3 with packed pixels | PlayStation 2 |

With 8-bit pixels and an odd width Game Extractor skips one byte after each row. Packed pixels normally start with the bytes 10 FB hex and use RefPack, the packing of QFS files. EA Graphics Manager also names packed data that start with 18, 1A or 20 FB ("DXT") and `MG` or `GM` ("IDEC"), but doesn't read them.

### RefPack

As [nfs-resources-converter](https://github.com/AndyGura/nfs-resources-converter/blob/79a5bd32a3/resources/eac/compressions/ref_pack.py) reads it. The first byte holds flags and the second is `FB` hex. If the lowest bit of the first is set, the packed size comes next, 3 bytes. Then comes the unpacked size, 3 bytes, high byte first. The reader has a note that the highest flag makes both sizes 4 bytes long, but it doesn't act on it.

Then come codes. Each can bring a few plain bytes, which stand after the code, and then a copy from the output made so far:

| Bits of the code | Plain bytes | Distance back | Length |
|---|---|---|---|
| `0DDLLLPP DDDDDDDD` | P | D + 1 | L + 3 |
| `10LLLLLL PPDDDDDD DDDDDDDD` | P | D + 1 | L + 4 |
| `110DLLPP DDDDDDDD DDDDDDDD LLLLLLLL` | P | D + 1 | L + 5 |
| `111NNNNN`, N up to 27 | (N + 1) × 4 | no copy | |
| `111111PP` | P, and the data ends | no copy | |

The bits further left are the higher ones. At a distance of 1 the last byte is repeated.

### Blocks after the picture

| Kind | Block |
|---|---|
| 33 | palette of 32-bit RGBA (PlayStation 2). The opacity goes up to 128, and the colours are often in the machine's own order, with entries 8–15 and 16–23 of every 32 exchanged |
| 34 | palette with 6 bits for each colour |
| 35, 45 | palette with 15-bit colours |
| 36 | palette of 24-bit RGB |
| 41 | palette of 5-6-5 colours |
| 42 | palette of 32-bit BGRA |
| 50, 51, 58, 59 | other palettes |
| 105 | "metal bin": 64 bytes for the managing of textures at run time |
| 111 | a comment: length in 4 bytes, then the text |
| 112 | the name of the picture |
| 124 | hot spots: a number of 4 bytes, then areas with a 4-letter name, an unknown number, x, y, width and height |

A palette block has the same 16 bytes in front as a picture: kind, 3-byte size, width (number of colours), height (1), the number of colours again, 2 bytes whose meaning isn't known and a 32-bit number. Game Extractor takes a PlayStation 2 palette to be in the usual order when that last number is 0, and notes 8192 as the flag for the exchanged order.

### CMB

NHL 2002 for the PlayStation 2 has `.cmb` files in its BIG archives. They start with a 32-bit offset, and an `SHPS` file starts there. Game Extractor doesn't say what comes before it.

## Open questions and notes

- the wiki warns there are several incompatible kinds of FSH and that viewers often fail
- The sources disagree on kind 100: grey in EA Graphics Manager, PVRTC in the XeNTaX wiki. On kind 104, the tool reads YUY2 and the wiki says "484".
- For the byte order of kind 3 and of the palettes 33, 34 and 59 EA Graphics Manager has notes that they still need checking.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Need_for_Speed>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FSH_(EA_Sports)), CC0
- <https://github.com/bartlomiejduda/EA-Graphics-Manager>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Fsh`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Fsh)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 128
- [EA Graphics Manager](https://github.com/bartlomiejduda/EA-Graphics-Manager)
- [Reverse Engineering Wiki: EA SSH FSH Image (Type 1)](https://rewiki.miraheze.org/wiki/EA_SSH_FSH_Image_(Type_1)) and [(Type 2)](https://rewiki.miraheze.org/wiki/EA_SSH_FSH_Image_(Type_2))
- <https://andygura.github.io/tailslab/tnfs-se/shpiblock/>
- <https://raw.githubusercontent.com/AndyGura/nfs-resources-converter/79a5bd32a3bc9a7dd85447ad4911eab9b26238ea/README.md>
