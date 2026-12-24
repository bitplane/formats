---
id: icon-heaven-library
name: "Icon Heaven library"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["fim"]
mime_types: []
platforms: ["OS/2"]
developers: ["Paul van Keep"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Icon Heaven library"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Icon Heaven library

Icon Heaven library (.FIM) is a compressed icon library format associated with the OS/2 shareware utility Icon Heaven, by Paul van Keep. FIM probably stands for Frobozz Icon Manager, which is apparently the software's nickname.

See also [OS/2 Icon](../o/os-2-icon.md).

## How to recognise it

Known files begin with bytes `4c 49 00 01 00 00 00 00`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| deark | takes the icons out, as OS/2 icons |
| Icon Heaven | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Icon Heaven article](https://www.os2world.com/wiki/index.php/Icon_Heaven) at OS/2 World.Com Wiki

## Samples

- Some FIM files are included with Icon Heaven (see above).
- [ticn10ih.zip](http://hobbes.nmsu.edu/download/pub/multimedia/images/icons/ticn10ih.zip) - THE OS/2 Icon Collection #10, Icon Heaven edition
- [dexvert samples: iconHeaven](https://sembiance.com/fileFormatSamples/archive/iconHeaven/)

## Original software

- Icon Heaven
  - [fih100.zip](http://cd.textfiles.com/cream04/os2/fih100.zip)
  - [fih110.zip](http://cd.textfiles.com/psl/pslv3nv08/OS2/UT/FIH110.ZIP)
  - [fih113.zip](http://hobbes.nmsu.edu/download/pub/os2/util/wps/fih113.zip)
- [deark](https://entropymine.com/deark/)

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format details

[This section contains unconfirmed information based on reverse engineering. Written for the fileformats.archiveteam.org wiki.]

#### File structure

A FIM file consists of a 140-byte header, followed by a sequence of icon segments. The two-byte integer at offset 8 is the number of icons. All numbers have the low byte first.

An icon segment consists of:
- ASCII "`ci`"
- Compressed size, 2 bytes
- Original size, 2 bytes
- Unknown 2-byte field. deark unpacks only icons where it is 1
- Name length, 2 bytes
- Name
- Compressed data

An icon decompresses to a complete file, in [OS/2 Icon](../o/os-2-icon.md) or [Bitmap Array](../o/os-2-bitmap-array.md) format.

#### Compression

The compression scheme is a kind of [LZW](https://fileformats.archiveteam.org/wiki/LZW). Technical information follows. 

All codes are 9 bits, msb-first. Codes 0 to 255 are single bytes and 256 is the first free one. There are no codes for clearing or for the end: the original size tells when to stop. The code table is cleared after every 256 nonspecial codes. The only known special codes are if the very first code is 510 or 511.

Special code 510 decodes to a particular 88-byte sequence that is common in files whose decompressed size is 3498 bytes:

```
42 41 28 00 00 00 78 00 00 00 00 00 00 00 43 49
1a 00 00 00 10 00 10 00 da 01 00 00 0c 00 00 00
20 00 40 00 01 00 01 00 00 00 00 ff ff ff 43 49
1a 00 00 00 10 00 10 00 da 02 00 00 0c 00 00 00
20 00 20 00 01 00 04 00 00 00 00 3f 3f 3f 80 80
80 c0 c0 c0 ff ff ff 00
```


Special code 511 decodes to a particular 75-byte sequence that is common in files whose decompressed size is 888 bytes:

```
42 41 28 00 00 00 00 00 00 00 00 00 00 00 43 49
1a 00 00 00 00 00 00 00 78 00 00 00 0c 00 00 00
20 00 40 00 01 00 01 00 00 00 00 ff ff ff 43 49
1a 00 00 00 00 00 00 00 78 01 00 00 0c 00 00 00
20 00 20 00 01 00 04 00 00 00 00
```

## Open questions and notes

None recorded yet.

## Sources

- [deark: `src/fmtutil-lzw.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/src/fmtutil-lzw.c) and [`modules/misc3.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc3.c)

- Date: <http://fileformats.archiveteam.org/wiki/Icon_Heaven_library>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Icon_Heaven_library), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 345
