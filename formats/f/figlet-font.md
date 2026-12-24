---
id: figlet-font
name: "FIGlet font"
also_known_as: ["FLF", "FIGfont", "TOIlet font"]
kinds: ["text or character art"]
extensions: ["flf", "flc", "tlf"]
mime_types: []
platforms: ["Any"]
developers: ["Glenn Chappell", "Ian Chai", "John Cowan", "Paul Burton"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "FIGlet font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# FIGlet font

A font whose big letters are built from ordinary characters. The program FIGlet uses it to print banners in plain text. The rules for pushing letters together are part of the file.

## How to recognise it

The text starts with `flf2a`, or with `tlf2a` in a font of TOIlet. The next character, without a space, is the "hardblank", often `$`.

## Versions and variants

**TOIlet font** (`.tlf`): the program TOIlet has its own variant. It starts with `tlf2a` and has the same first line and the same order of letters. Its text is UTF-8, so letters can be made of block and line characters, and it may have ANSI codes for colours. TOIlet's library libcaca reads the numbers of letters with a code tag as decimal or with `0x`, but not octal, and leaves out letters with a negative number. FIGlet reads this kind too, if it was built for it. It doesn't mind which character follows `tlf2`.

The file may be the only member of a ZIP archive and still have the ending `.flf`.

A **control file** (`.flc`) has no letters. It tells the program which letter to use for which character of the text. It often starts with `flc2a`, which versions before 2.1 required.

## What opens it

| Program | What it does |
|---|---|
| [FIGlet](https://github.com/cmatsuoka/figlet/blob/202a0a8110650a943f1125f536b3bb455cf72ee1/figlet.c) | prints text with the font |
| [TOIlet](https://github.com/cacalabs/toilet) (C, with the library libcaca) | prints text with both kinds of font |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/figlet.py) | reads and writes the format as a bitmap font, for fonts that use only one character as ink |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`figfont.txt`](https://github.com/cmatsuoka/figlet/blob/202a0a8110650a943f1125f536b3bb455cf72ee1/figfont.txt): the FIGfont Version 2 standard
- [FIGlet, `figlet.c`](https://github.com/cmatsuoka/figlet/blob/202a0a8110650a943f1125f536b3bb455cf72ee1/figlet.c): the reader
- [monobit, `figlet.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/figlet.py): a second reader
- [libcaca, `figfont.c`](https://github.com/cacalabs/libcaca/blob/de48e1a0888caabdc6276afdea46e9096d0adb05/caca/figfont.c): the reader of TOIlet

## Samples

[Fonts of TOIlet](https://github.com/cacalabs/toilet/tree/3eb9d58037afb0a1baec6dca82caa045fb2217c0/fonts), such as `future.tlf`

## Original software

None recorded yet.

## Related formats

[ASCII Art](../a/ascii-art.md) is what the program makes with it.

## Technical specification

**First line**

`flf2a$ 6 5 20 15 3 0 143 229`

| Place | Example | Meaning |
|---|---|---|
| 1 | `flf2a$` | signature and hardblank |
| 2 | 6 | height: lines for each letter |
| 3 | 5 | baseline: lines from the top down to the baseline |
| 4 | 20 | longest line of a letter, with some reserve |
| 5 | 15 | old layout |
| 6 | 3 | number of comment lines |
| 7 | 0 | print direction: 0 left to right, 1 right to left |
| 8 | 143 | full layout |
| 9 | 229 | number of letters with a code tag |

The last three may be missing. The comment lines follow.

**Letters.** Each one has as many lines as the height says. Every line ends with an end mark, usually `@`, and the last line of a letter with two. A reader drops the spaces at the end of a line, takes the last character as the end mark, and removes all copies of it from the end. The hardblank is printed as a space, but other letters can't be pushed into it.

First come the 95 characters from 32 to 126 in ASCII order, then seven German letters: 196, 214, 220, 228, 246, 252 and 223. These 102 have no labels.

Letters with a code tag follow. Before each one there is a line with its number and a comment. The number is decimal, octal with a leading `0`, or hexadecimal with `0x`. It may be negative, but not −1. A letter with the number 0 is shown for missing characters.

**Layout.** Letters are set side by side, moved together until they touch ("fitting"), or moved one column further so that two characters share one place ("smushing"). The full layout is a sum:

| Value | Meaning |
|---|---|
| 1 | sideways rule 1: equal characters become one |
| 2 | rule 2: an underscore gives way to a line or bracket |
| 4 | rule 3: classes of characters, the later one in this list wins: <code>&#124;</code>, `/\`, `[]`, `{}`, `()`, `<>` |
| 8 | rule 4: opposite brackets become <code>&#124;</code> |
| 16 | rule 5: `/\` becomes <code>&#124;</code>, `\/` becomes `Y`, `><` becomes `X` |
| 32 | rule 6: two hardblanks become one |
| 64 | fitting sideways |
| 128 | smushing sideways |
| 256 to 4096 | five rules for lines above each other |
| 8192 | fitting downwards |
| 16384 | smushing downwards |

Without any rule, smushing lets the later letter cover the earlier one. The old layout is −1 for no moving, 0 for fitting, or the sum of the rules 1 to 6.

**Control file.** It is a text file with one command on each line. Lines that begin with `#` are remarks.

| Command | Meaning |
|---|---|
| `t a b` | print the letter *b* for the character *a* |
| `t a-c d-f` | the same for a range; both must have the same length |
| two numbers | the same as the first, with character codes |
| `f` | end of a stage; the next lines work on its result |
| `h`, `j`, `b`, `u` | how to read the text: HZ, Shift-JIS, two-byte codes, UTF-8 |
| `g` and a choice | the character sets of a text in ISO 2022 |

A character is itself, or its code after a backslash, such as `\65` or `\0x41`. Within a stage only the first line that fits a character is used. From [`figfont.txt`](https://github.com/cmatsuoka/figlet/blob/202a0a8110650a943f1125f536b3bb455cf72ee1/figfont.txt).

## Open questions and notes

- When the full layout is missing, `figlet.c` uses only the rules 1 to 5 of the old layout.

## Sources

- Date: [`figfont.txt`](https://github.com/cmatsuoka/figlet/blob/202a0a8110650a943f1125f536b3bb455cf72ee1/figfont.txt): its copyright notice gives 1991, 1993 and 1994 for the first parts by Glenn Chappell and Ian Chai, and 1996 and 1997 for the standard by John Cowan and Paul Burton
- [FIGlet, `figlet.c`](https://github.com/cmatsuoka/figlet/blob/202a0a8110650a943f1125f536b3bb455cf72ee1/figlet.c)
- [monobit, `figlet.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/figlet.py)
- [libcaca, `figfont.c`](https://github.com/cacalabs/libcaca/blob/de48e1a0888caabdc6276afdea46e9096d0adb05/caca/figfont.c), and [TOIlet's `future.tlf`](https://github.com/cacalabs/toilet/blob/3eb9d58037afb0a1baec6dca82caa045fb2217c0/fonts/future.tlf)
