---
id: microsoft-agent-character
name: "Microsoft Agent character"
also_known_as: ["ACS", "ACF", "ACA", "AAF", "MSAgent character"]
kinds: ["animation", "document, catalogue or container"]
extensions: ["acs", "acf", "aca", "aaf"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1997"
date_basis: "sourced: first release of Microsoft Agent, 8 September 1997 (Wikipedia, which cites Microsoft)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Microsoft Agent character

Animated figures that talk and move on the Windows desktop, such as Merlin, Genie and Peedy. A file holds all pictures, animations and sounds of a figure. Windows 2000 to Vista had the program for them, and web pages could show them, too. Pictures have up to 256 colours, one of them clear.

## How to recognise it

An `.acs` file of version 2 starts with the bytes C3 AB CD AB (hexadecimal), an `.acf` file with C4 AB CD AB. An `.acs` file of version 1.5 is an OLE compound file, which starts with D0 CF 11 E0 A1 B1 1A E1. It has an entry with the name `char.acf`.

## Versions and variants

| Files | Start (hexadecimal) | What it is |
|---|---|---|
| `.acs`, version 2 | C3 AB CD AB | everything in one file |
| `.acf` with `.aca`, version 2 | C4 AB CD AB for the `.acf` | for web pages: the figure, and a file for each animation |
| `.acf` with `.aaf`, version 1.5 | C2 AB CD AB for the `.acf` | the same, older |
| `.acs`, version 1.5 | D0 CF 11 E0 A1 B1 1A E1 | an OLE compound file with the parts `char.acf` (starts with C1 AB CD AB), `anim1.aaf`, `anim2.aaf` and so on |

The assistants of Microsoft Bob and Office 97 (`.act`) are another, older format: [Microsoft Actor](../m/microsoft-actor.md). The text files of the program that made the figures end in `.acd`.

## What opens it

| Program | What it does |
|---|---|
| [bentwire](https://github.com/mschabhuettl/bentwire) | shows the figures of all these files on Linux and changes them to its own form; its description says that it was built with the help of AI |
| [bonzi](https://github.com/Ell/bonzi) | shows `.acs` files of version 2 in a web page; its description says that it was made with the help of AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Remy Lebeau: [MSAgent File Format Spec Sheet](http://www.lebeausoftware.org/software/fileformats.aspx), version 1.6 of 2022: the best known description, of version 2
- CharacterRuntime: [`ACS.md`](https://github.com/lubomirklimes/CharacterRuntime.Conformance/blob/7fe0458abde7053cba266248f5be3bc1cd42cdc3/specifications/ACS.md) and [`ACS15.md`](https://github.com/lubomirklimes/CharacterRuntime.Conformance/blob/7fe0458abde7053cba266248f5be3bc1cd42cdc3/specifications/ACS15.md), a description that was compared with Microsoft's program and 847 files
- bentwire: [`acs.rs`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/crates/agent-formats/src/acs.rs) and [`acf.rs`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/crates/agent-formats/src/acf.rs); [`credits.md`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/docs/credits.md) lists where it differs from Lebeau
- bonzi: [`acs.hexpat`](https://github.com/Ell/bonzi/blob/7f834a81576e478a27854420ce331673afcf7bda/notes/acs.hexpat)

## Samples

- [Matilda](https://archive.org/details/MatildaMicrosoftAgentCharacter) and [Negrent Father](https://archive.org/details/NegrentFatherMicrosoftAgentCharacter): characters made by users
- [Clippit](https://archive.org/details/clippitclippy-microsoft-agent): the paper clip from Office 2000

## Original software

- [Microsoft Agent 2.0](https://web.archive.org/web/20021208163459/http://activex.microsoft.com/activex/controls/agent2/MSagent.exe) (Windows): the maker's installer
- [Page with all downloads](https://web.archive.org/web/20030203080737/http://www.microsoft.com/products/msagent/downloads.htm) (Microsoft, February 2003)

None of them was opened for this page.

## Related formats

- [Microsoft Actor](../m/microsoft-actor.md), the `.act` files of Microsoft Bob and Office 97: the format before this one, with the same packing

## Technical specification

Numbers have the low byte first. A text in an `.acs` file of version 2 is the number of its characters (4 bytes), the characters (2 bytes each) and a zero character. An empty text has only the number. In the other files texts have no zero character at the end.

**File of version 2.** After the first 4 bytes come four pairs of place and length (4 bytes each): the figure, the list of animations, the list of pictures and the list of sounds. All places are counted from the start of the file.

**Figure:**

| Size | Meaning |
|---|---|
| 2, 2 | version: 1, then 2, for 2.1 |
| 4, 4 | place and length of the names in different languages |
| 16 | number that is unique for the figure |
| 2, 2 | width and height of all frames |
| 1 | number of the clear colour |
| 4 | flags: 20 (hexadecimal) with a voice, 100 without a speech balloon, 200 with one |
| 4 | 2, 0: version of the set of animations |
| | the voice, only with the flag 20: 38 bytes, a mark, and more if the mark isn't 0 |
| | the balloon, only with the flag 200: 14 bytes, the name of the font, 10 bytes |
| 4 | number of colours |
| 4 each | colours: blue, green, red, unused |
| 1 | 1 if there is a small picture for the taskbar: two parts, each with its length in front |
| 2 | number of states. Each has a name, the number of its animations (2 bytes) and their names |

**Lists.** Each starts with the number of entries (4 bytes). An animation has its name, place and length. A picture or a sound has place, length and another number. Lebeau calls it a checksum, but CharacterRuntime found that it doesn't fit the contents.

**Picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1; 0 for no picture |
| 1 | 2 | width |
| 3 | 2 | height |
| 5 | 1 | 1 if packed, else 0 |
| 6 | 4 | length of the pixels |
| 10 | | the pixels |
| | 4, 4 | length of the outline packed (0 if it isn't packed) and unpacked; may be missing |
| | | the outline of the solid part, as a Windows region |

A pixel is one byte. The bottom row comes first, and each row is filled up to a multiple of 4 bytes. A sound is a whole WAV file and is never packed.

**Animation.** The name again, the kind of ending (1 byte: 0 another animation follows, 1 through the exits of the frames, 2 none), the name of the following animation, the number of frames (2 bytes), and the frames:

| Size | Meaning |
|---|---|
| 2 | number of pictures |
| 8 each | picture: its number, counted from 0 (4 bytes), left and top edge (2 each) |
| 2 | number of the sound; −1 for none |
| 2 | time in hundredths of a second |
| 2 | frame to go to when the animation must end; −1 none, −2 just go on |
| 1 | number of jumps |
| 4 each | jump: the frame, counted from 0, and the chance in percent |
| 1 | number of mouths |
| 14 each | mouth: shape (0 closed, 1 to 4 wide, 5 medium, 6 narrow), 1 if it takes the place of the first picture, number of the picture (4 bytes), left and top edge, and the point for the tail of the balloon (2 bytes each) |

The first picture of a frame lies on top. So a program draws them from the last to the first, and then the mouth.

**Packing.** The packed data start with a zero byte and end with at least 6 bytes FF (hexadecimal). The bits of each byte are taken from the lowest to the highest. Numbers also have the lowest bit first.

- 0: the next 8 bits are a byte.
- 1: copy bytes that were already unpacked. First comes the distance back from the current place:

| Bits | Then | Distance | Shortest copy |
|---|---|---|---|
| 0 | 6 bits | number + 1 | 2 |
| 10 | 9 bits | number + 65 | 2 |
| 110 | 12 bits | number + 577 | 2 |
| 111 | 20 bits | number + 4,673 | 3 |

Then comes the length: count the bits that are 1 until the first 0. There may be up to 11 of them. For a count of k, read a number of k bits. The length is this number, plus (2 to the power of k), less 1, plus the shortest copy. A copy may overlap with what it writes. If all 20 bits of a far distance are 1, the data end.

**Files for the web.** After the first 4 bytes the `.acf` has its length unpacked and packed (4 bytes each), and then packed data: the version, the list of animations with the names of their files, and the figure. An `.aca` file starts with the version (4 bytes), a checksum (4) that must be the same as in the `.acf`, 1 if it is packed, and the two lengths if so. Inside are its own sounds and pictures, which all have the size of the figure, and the frames with only one picture each. The pictures of the mouth stand in the frames themselves.

**Version 1.5.** The parts `char.acf` and `anim1.aaf` are built like the files for the web, with fewer fields: names in one language only, no small picture, no exits of the frames.

## Open questions and notes

- Lebeau's text gives the colours as red, green, blue. bentwire, CharacterRuntime and bonzi have blue first.
- Lebeau has the flag for the voice at 10 (hexadecimal), the others at 20. In the files that they looked at exactly one of the two is set.
- Lebeau and bonzi have 2 bytes for the number of the picture of a mouth. CharacterRuntime saw that Microsoft's program takes 4. bonzi also has 2 bytes for the pictures of a frame, but Lebeau, bentwire and CharacterRuntime have 4.
- bentwire reads the balloon whenever the flag 100 isn't set, CharacterRuntime when 200 is set.
- For the packed part of an `.acf` or `.aca` file, Lebeau gives the packed length first. bentwire reads the unpacked length first, and CharacterRuntime found the same order in version 1.5. Behind a picture the packed length comes first in all descriptions.
- The meaning of −2 for the exit comes from bentwire. Lebeau leaves it open.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_Agent>
- [MSAgent File Format Spec Sheet](http://www.lebeausoftware.org/software/fileformats.aspx)
- [`ACS.md`](https://github.com/lubomirklimes/CharacterRuntime.Conformance/blob/7fe0458abde7053cba266248f5be3bc1cd42cdc3/specifications/ACS.md)
- [`ACS15.md`](https://github.com/lubomirklimes/CharacterRuntime.Conformance/blob/7fe0458abde7053cba266248f5be3bc1cd42cdc3/specifications/ACS15.md)
- [`acs.rs`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/crates/agent-formats/src/acs.rs)
- [`acf.rs`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/crates/agent-formats/src/acf.rs)
- [`credits.md`](https://github.com/mschabhuettl/bentwire/blob/90fb5bef63ab9ed5f9bd8d47514dcd475d6408f9/docs/credits.md)
- [`acs.hexpat`](https://github.com/Ell/bonzi/blob/7f834a81576e478a27854420ce331673afcf7bda/notes/acs.hexpat)
