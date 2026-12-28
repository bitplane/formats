---
id: xna-spritefont
name: "XNA font description (SPRITEFONT)"
also_known_as: ["Sprite Font Description"]
kinds: ["font"]
extensions: ["spritefont"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=2011"
date_basis: "sourced limit: the date on Microsoft's page; 2011-09-29"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# XNA font description (SPRITEFONT)

A short XML file that tells XNA Game Studio which font a game needs, in what size, and which letters. The file holds no letters itself. When the game is built, the tools draw the letters of a font that is installed on that computer into a picture. MonoGame still uses the same file.

## How to recognise it

It is an XML file with the root `XnaContent`. In it stands `<Asset Type="Graphics:FontDescription">`.

## Versions and variants

`Graphics:LocalizedFontDescription` is a second kind, for games in several languages.

## What opens it

| Program | What it does |
|---|---|
| XNA Game Studio (Windows; closed) | makes the picture of the font from it |
| [MonoGame](https://docs.monogame.net/articles/getting_to_know/whatis/content_pipeline/CP_SpriteFontSchema.html) | open source, does the same today |
| any text editor | shows it and changes it |

## Documentation

- [Sprite Font XML Schema Reference](https://learn.microsoft.com/en-us/previous-versions/windows/xna/bb447759(v=xnagamestudio.41)), by Microsoft
- [Making a font with many letters](https://learn.microsoft.com/en-us/previous-versions/windows/xna/bb447751(v=xnagamestudio.10)), by Microsoft
- [The same reference for MonoGame](https://docs.monogame.net/articles/getting_to_know/whatis/content_pipeline/CP_SpriteFontSchema.html)

## Samples

- [`Arial.spritefont`](https://courses.washington.edu/css490/2011.Spring/XNAReference/FontFile/Arial.spritefont), from a course; not opened for this page

## Original software

[XNA Game Studio](https://archive.org/details/microsoft-xna-complete-collection123), all versions from Express 1.0 to 4.0 Refresh, for Windows. It was free. None of them was opened for this page.

## Related formats

- [Microsoft XNA Compiled Format](../m/microsoft-xna-compiled-format.md): the finished font goes into a file of this kind
- [DirectX Tool Kit SpriteFont](../d/directxtk-spritefont.md): another thing with the same ending, which holds the letters

## Technical specification

From Microsoft's reference. These tags stand in `Asset`:

| Tag | Meaning |
|---|---|
| `FontName` | name of an installed font |
| `Size` | size in points |
| `Spacing` | room between letters, in pixels |
| `UseKerning` | whether the room depends on the pair of letters; true if the tag is missing |
| `Style` | `Regular`, `Bold`, `Italic` or `Bold Italic` |
| `DefaultCharacter` | shown in place of a letter that isn't there; may be left out |
| `CharacterRegions` | the letters to take, as one or more `CharacterRegion` with `Start` and `End` |

TrueType fonts can be used. The old bitmap fonts of Windows (`.fon`) can't.

## Open questions and notes

None recorded yet.

## Sources

- [Sprite Font XML Schema Reference](https://learn.microsoft.com/en-us/previous-versions/windows/xna/bb447759(v=xnagamestudio.41))
- [Making a font with many letters](https://learn.microsoft.com/en-us/previous-versions/windows/xna/bb447751(v=xnagamestudio.10))
- [The same reference for MonoGame](https://docs.monogame.net/articles/getting_to_know/whatis/content_pipeline/CP_SpriteFontSchema.html)
