---
id: imagine-texture
name: "Imagine texture"
also_known_as: []
kinds: ["texture"]
extensions: ["itx"]
mime_types: []
platforms: ["Amiga", "DOS", "Windows"]
developers: ["Impulse"]
first_released: "<=1994"
date_basis: "sourced limit: the date of the maker's description"
registry_ids:
  just_solve: "Imagine Texture File"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imagineTexture"]
opened_by: "closed program only"
status: researched
needs: []
---

# Imagine texture

Textures for Imagine, a 3D program by Impulse. They are not pictures but small programs that calculate a pattern: Imagine loads one while it runs, and calls it each time a ray hits an object that has the texture.

## How to recognise it

Extension `.itx`. The kind of program file depends on the computer:

| Made for | First bytes | Also in the file |
|---|---|---|
| Amiga | not given in the sources | the version mark `ITXT` |
| DOS | `4D 51` (`MQ`) (TrID, from 14 files) | `TEXTURE` and `ITXT` |
| Windows | `4D 5A` (`MZ`), a DLL (TrID, from 158 files) | `INQUIRETEXTURE` |

## Versions and variants

- **Amiga:** made with the compiler SAS/C 6.5. Imagine for the Amiga came in two versions, one with whole numbers and one with floating point numbers, and tells the texture which of them it is
- **DOS:** a 32-bit program that can be loaded to any address, the `.REX` kind of the Phar Lap tools
- **Windows:** a DLL. Only TrID's definition is known of this one

## What opens it

| Program | What it does |
|---|---|
| Imagine (Amiga, DOS, Windows, closed) | the program itself. Each kind needs the Imagine for its own system |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Texture format, Imagine 3.0](http://www.textfiles.com/programming/FORMATS/t3d_doc2.txt), revision 1.0 of 22 May 1994, by S. Kirvan, copyright Impulse: the maker's own description. [Aminet](https://aminet.net/package/gfx/3d/im3texdoc) has it too, together with the format of the objects
- [Imagine 3.0 reference manual](https://archive.org/details/imagine-3-d-graphics-and-animation-software-reference-manual-v-3) (1994) at the Internet Archive: a chapter on the textures and how to use them
- [Just Solve the File Format Problem: Imagine Texture File](http://fileformats.archiveteam.org/wiki/Imagine_Texture_File)
- [Wikipedia: Imagine](https://en.wikipedia.org/wiki/Imagine_(3D_modeling_software))
- [texturestudio.txt](https://discmaster.textfiles.com/view/1310/Network%20CD%20-%20Volume%202.iso/programs/graphics/texturestudio/docs/texturestudio.txt) on DiscMaster, from the ArchiveTeam wiki; not checked

## Samples

- [dexvert samples: imagineTexture](https://sembiance.com/fileFormatSamples/image/imagineTexture/)

## Original software

- [Imagine 2.0, 3.0 and 4.0 for DOS](https://archive.org/details/imagine-3D-for-DOS) at the Internet Archive
- [Commodore Amiga Applications](https://archive.org/details/CommodoreAmigaApplicationsADF) at the Internet Archive has disks of Imagine for the Amiga from 1.0 (1991) to 4.0 (1995); disk 3 of version 3.3 is called "Textures". It also has Essence (1992 and 1994) by Apex Software Publishing, an add-on for Imagine
- [Imagine 5.13 for the Amiga](https://archive.org/details/Imagine3D) (1998) at the Internet Archive
- [Imagine 2.0 for Windows](https://archive.org/details/ifw-20.7z) (1999) at the Internet Archive
- [Imagine 2.19 for Windows](https://archive.org/details/imagine-3d) at the Internet Archive. The person who put it there says that it can be installed on Windows 10 and 11

None of them was opened for this page.

## Related formats

- [TDDD](../t/turbo-silver-tddd.md): the objects of Imagine
- [Imagine animation](../i/imagine-animation.md): another file of the same program

## Technical specification

The file is a program, so there is no fixed layout of data. Impulse's description says how Imagine 3.0 and a texture work together:

- Imagine calls the first function of the file, `texture_init`, with a version number and a mark for whole or floating point numbers.
- The function gives back a table with these entries: an identification, the work function, the texts for the window with the settings, marks, the settings at the start and the axes. There is also room for a start and a clean-up function, which Imagine 3.0 doesn't use.
- The identification is the text `ITXT` (`0x49545854` on the Amiga and `0x54585449` on the PC, so the bytes in the file are the same).
- A texture has up to 16 settings. Each has a text, and marks that say if it is a red, green or blue value, or a value that changes with the size of the object.
- While Imagine draws, it calls the work function each time a ray hits an object that has the texture. The function can change the colours and the other properties of the surface at that point.

## Open questions and notes

- As the file is a program, a reader for pictures can't show it. dexvert says the same: it only recognises the DOS kind.
- Imagine for DOS and for Windows also have effects with the ending `.ifx`. TrID has definitions for both. They are not described here.

## Sources

- Date and layout: [Texture format, Imagine 3.0](http://www.textfiles.com/programming/FORMATS/t3d_doc2.txt)
- [Just Solve the File Format Problem: Imagine Texture File](http://fileformats.archiveteam.org/wiki/Imagine_Texture_File)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Imagine for DOS Texture, Imagine for Windows Texture)
- <https://en.wikipedia.org/wiki/Imagine_(3D_modeling_software)>
- [dexvert: `src/format/image/imagineTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/imagineTexture.js)
