---
id: crash-mutant-island-font
name: "Crash Bandicoot: Mutant Island font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Java ME"]
developers: ["Vivendi Games Mobile"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Crash Bandicoot: Mutant Island font

The font of a Crash Bandicoot game for mobile phones. The file says where each letter is in a PNG picture that has the same name with `.png` added.

## How to recognise it

The file begins with the letters `FAC`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Crash Mutant Island Font Tool](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Crash%20Bandicoot%20Mutant%20Island%202008/Crash%20Mutant%20Island%20Font%20Tool/Crash_Mutant_Island_Font_Tool.py) (Python) | turns the file into a table and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Bartłomiej Duda, [`Crash_font_file_format.txt`](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Crash%20Bandicoot%20Mutant%20Island%202008/Crash%20Mutant%20Island%20Font%20Tool/Crash_font_file_format.txt) and the [manual of the tool](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Crash%20Bandicoot%20Mutant%20Island%202008/Crash%20Mutant%20Island%20Font%20Tool/crash_font_tool_manual.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md): the picture

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `FAC` |
| 3 | 1 | height of the font |
| 4 | 1 | called `TopDec`; its use isn't said |
| 5 | 1 | width of a space |
| 6 | 2 | number of letters |
| 8 | 2 | number of composed letters |
| 10 | | the letters, 7 bytes each |

| Offset | Size | A letter |
|---|---|---|
| 0 | 2 | code |
| 2 | 1 | width |
| 3 | 1 | height |
| 4 | 1 | x in the picture |
| 5 | 1 | y in the picture |
| 6 | 1 | position of the base line |

**Composed letters** such as those with accents follow, 13 bytes each: code (2), width, height and position of the base line (1 each), and then two parts. A part has the number of a letter (2), and its shift in x and y (1 each).

## Open questions and notes

- The notes of the tool give 2008 as the year of the game, Wikipedia gives July 2009. Glu Mobile published it.
- The text file doesn't name the two parts of a composed letter. They are from the code of the tool.

## Sources

- [`Crash_font_file_format.txt`](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Crash%20Bandicoot%20Mutant%20Island%202008/Crash%20Mutant%20Island%20Font%20Tool/Crash_font_file_format.txt)
- [`Crash_Mutant_Island_Font_Tool.py`](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Crash%20Bandicoot%20Mutant%20Island%202008/Crash%20Mutant%20Island%20Font%20Tool/Crash_Mutant_Island_Font_Tool.py)
- [Manual](https://github.com/bartlomiejduda/Tools/blob/7f7ce0095177186f61635c70153d746dac9f23d5/NEW%20Tools/Crash%20Bandicoot%20Mutant%20Island%202008/Crash%20Mutant%20Island%20Font%20Tool/crash_font_tool_manual.html)
- Date: [Wikipedia: list of Crash Bandicoot games](https://en.wikipedia.org/wiki/List_of_Crash_Bandicoot_video_games), July 2009. Also the maker
