---
id: kvantum-theme
name: "Kvantum theme"
also_known_as: ["kvconfig"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["kvconfig"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Pedram Pourang"]
first_released: "2014"
date_basis: "sourced; first release of the program"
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

# Kvantum theme

The look of buttons, menus, scroll bars and other parts of programs made with Qt. Kvantum draws them from one SVG picture. A text file with the same name says how wide the frames are and which elements of the picture belong to which part.

## How to recognise it

A folder with two files of the same name, `<name>.kvconfig` and `<name>.svg`. The text file has a part `[%General]`. The SVG has elements with names such as `button-normal-topleft`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kvantum](https://github.com/tsujan/Kvantum) (C++) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Making new themes](https://github.com/tsujan/Kvantum/blob/7997ca9c264f51b515163357abd75694ab5fc813/Kvantum/doc/Theme-Making.pdf) (PDF), the maker's guide to the SVG picture
- [Theme-Config](https://github.com/tsujan/Kvantum/blob/7997ca9c264f51b515163357abd75694ab5fc813/Kvantum/doc/Theme-Config), the maker's list of all settings

## Samples

- [37 themes](https://github.com/tsujan/Kvantum/tree/7997ca9c264f51b515163357abd75694ab5fc813/Kvantum/themes/kvthemes) in the source code of the program

## Original software

Kvantum and its program Kvantum Manager, free, for KDE, LXQt and other desktops with Qt.

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md), the form of the picture
- [Plasma style](../p/plasma-style.md) and [Aurorae window decoration](../a/aurorae-theme.md), which work in a like way

## Technical specification

### Folder

| File | Contents |
|---|---|
| `<name>.svg` | all pictures |
| `<name>.kvconfig` | settings |
| `<name>.colors` | a KDE colour scheme, if there is one |

Themes lie in `~/.config/Kvantum/<name>/`, in `Kvantum/<name>/` of the system's data folder, or in a folder `Kvantum` inside a general theme folder. A dark form of a theme has the same name followed by `Dark`.

### Settings

The file has parts in square brackets with lines `key=value`. `[%General]` has the general settings; the percent sign is there because Qt uses `[General]` itself. `[GeneralColors]` has the main colours and `[Hacks]` has exceptions for some programs. Every other part stands for a kind of control, such as `[PanelButtonCommand]`, `[Scrollbar]`, `[Tab]`, `[MenuItem]` or `[LineEdit]`.

| Key | Meaning |
|---|---|
| `frame.element` | first word of the names of the eight frame pictures |
| `interior.element` | first word of the name of the inner picture |
| `indicator.element` | first word of the names of arrows and other signs |
| `frame.top`, `frame.left` and the like | width of the frame |
| `interior.x.patternsize`, `interior.y.patternsize` | size for repeating the inner picture |
| `text.normal.color` and the like | colour of the text in each state |
| `inherits` | another part from which missing keys are taken |

A key that is missing here and in the part named by `inherits` is taken from Kvantum's own default theme.

### Names in the picture

| Name | Part |
|---|---|
| `<interior>-<state>` | inside of a control |
| `<frame>-<state>-<place>` | frame, with the places `top`, `bottom`, `left`, `right`, `topleft`, `topright`, `bottomleft`, `bottomright` |
| `<indicator>-<direction>-<state>` | arrow, with `up`, `down`, `left`, `right` |

There are five states: `normal`, `focused`, `pressed`, `toggled` and `disabled`. For frames and insides `disabled` isn't drawn. The program makes it from `normal` by lowering the opacity. `-inactive` after a state is for windows not in use.

If a state is missing the program takes `normal` from the same picture, and if that is missing too the element from the default theme.

Words before or in the name are for special cases:

| Word | Use |
|---|---|
| `flat-` | signs on buttons without a background |
| `menu-`, `item-` | check boxes in menus and lists |
| `floating-` | tabs that belong to no page |
| `expand-`, `border-` | frames with very round corners |
| `-shadow-` | shadow of a menu, as in `menu-shadow-top` |
| `-shadow-hint-` | a rectangle that isn't drawn and gives the width of the shadow |
| `-pattern` | picture that is repeated over the inside |

A control that can stand or lie is drawn only once, scroll bars upright and tabs lying at the top. The program turns the picture for the other cases. Arrows are an exception: each direction needs its own.

## Open questions and notes

- Only the two guides were read, not the source of the program.
- Kvantum began as a changed copy of QuantumStyle, says its list of changes. Whether that program had the same form of theme was not looked up.

## Sources

- Date: [first entries of the source code](https://github.com/tsujan/Kvantum/commits/7997ca9c264f51b515163357abd75694ab5fc813/Kvantum/COPYING), of 8 August 2014
- [Kvantum: ChangeLog](https://github.com/tsujan/Kvantum/blob/7997ca9c264f51b515163357abd75694ab5fc813/Kvantum/ChangeLog)
- [Kvantum: README](https://github.com/tsujan/Kvantum/blob/7997ca9c264f51b515163357abd75694ab5fc813/Kvantum/README.md)
- [Making new themes](https://github.com/tsujan/Kvantum/blob/7997ca9c264f51b515163357abd75694ab5fc813/Kvantum/doc/Theme-Making.pdf)
- [Theme-Config](https://github.com/tsujan/Kvantum/blob/7997ca9c264f51b515163357abd75694ab5fc813/Kvantum/doc/Theme-Config)
