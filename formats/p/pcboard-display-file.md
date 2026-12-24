---
id: pcboard-display-file
name: "PCBoard display file"
also_known_as: ["PCBoard @-codes", "PCBoard @X codes"]
kinds: ["text or character art"]
extensions: ["pcb"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Clark Development Company"]
first_released: "~1983"
date_basis: "PCBoard was released in 1983, Wikipedia; when the colour codes came is not known"
registry_ids:
  just_solve: "PCBoard"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original documentation"]
---

# PCBoard display file

Text screens with colour for the bulletin board program PCBoard. Colours are written as short codes that begin with `@`, so that a sysop could type them in any text editor.

## How to recognise it

There is no signature. Look for `@X` with two hexadecimal digits after it, for example `@X0F`, and for words between two `@` signs, such as `@CLS@`.

## Versions and variants

The codes were also taken over by other bulletin board programs. Icy Board and Synchronet both understand them.

## What opens it

| Program | What it does |
|---|---|
| [libansilove](https://github.com/ansilove/libansilove) | Turns the screens into PNG pictures |
| [Icy Draw](https://github.com/mkrueger/icy_tools) | Opens and saves them. Part of the code was written with AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pcboard.c](https://github.com/ansilove/libansilove/blob/f50220ebb8bcfbe932dff0503a5134758a1864f0/src/loaders/pcboard.c), the reader of libansilove.
- [Macros](https://github.com/mkrueger/icy_board/blob/75a50aa1712b5e47cd6f091ba50d82a317822cf1/docs/macros.md), a list of the codes in the documentation of Icy Board, a new program that follows PCBoard. Part of the project was written with AI.
- [PCBoard](http://fileformats.archiveteam.org/wiki/PCBoard) on the File Formats wiki.

## Samples

None recorded yet.

## Original software

PCBoard for MS-DOS, by Clark Development Company.

## Related formats

- [ANSI Art](../a/ansi-art.md) sets colours with ANSI escape codes.
- [AVATAR](../a/avatar.md) is another way to write coloured text for bulletin boards.

## Technical specification

Plain text in code page 437, usually 80 columns wide.

| Code | Meaning |
|---|---|
| `@X` and two digits | colour: the first digit is the background, the second the letters |
| `@X00` | keep the present colour |
| `@XFF` | go back to the colour that was kept |
| `@CLS@` | clear the screen |
| `@POS:n@` | add spaces up to column n, where the first column is 1 |
| `@DELAY:n@` | wait |

The digits are hexadecimal and there is no `@` at the end of a colour code. They follow the order of the PC's text screen: 0 black, 1 blue, 2 green, 3 cyan, 4 red, 5 magenta, 6 brown, 7 light grey, and 8 to F the bright form of each. A background of 8 to F makes the text blink on the PC, or gives a bright background, depending on the screen setting. Text begins in light grey on black.

Other names between two `@` signs are replaced by the board, for example with the caller's name, or start an action. Icy Board's list has them all.

A line feed begins a new row. libansilove ignores carriage returns, moves a tab to the next multiple of 8 columns, and stops at a byte of `1A`. A SAUCE record with the title and author may follow after that.

## Open questions and notes

- libansilove doesn't know the special meaning of `@X00` and `@XFF`: it shows black on black and white on white. It also drops everything before a `@CLS@`. Icy Board and Synchronet agree on what the two codes mean, but Icy Board says that its own text output doesn't bring the old colour back.
- PCBoard itself is said to wait tenths of a second for `@DELAY`; Icy Board counts hundredths.
- PCBoard's own documentation was not found.

## Sources

- Date and developer: [PCBoard](https://en.wikipedia.org/wiki/PCBoard), Wikipedia.
- [putmsg.cpp](https://github.com/SynchronetBBS/sbbs/blob/5786b214a1cac561fc154b0c8478fbf334a4b4ce/src/sbbs3/putmsg.cpp), Synchronet's text output. Part of that project was written with AI.
- [pcboard.rs](https://github.com/mkrueger/icy_tools/blob/ed19563bbc8e571f05024d9b24c43a5905a8f771/crates/icy_engine/src/formats/io/pcboard.rs), the writer in Icy Draw, and [its reader](https://github.com/mkrueger/icy_tools/blob/ed19563bbc8e571f05024d9b24c43a5905a8f771/crates/icy_parser_core/src/pcboard.rs).
- [pcboard.c](https://github.com/ansilove/libansilove/blob/f50220ebb8bcfbe932dff0503a5134758a1864f0/src/loaders/pcboard.c)
- [Macros](https://github.com/mkrueger/icy_board/blob/75a50aa1712b5e47cd6f091ba50d82a317822cf1/docs/macros.md)
- [PCBoard](http://fileformats.archiveteam.org/wiki/PCBoard)
