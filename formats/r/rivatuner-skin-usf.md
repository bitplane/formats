---
id: rivatuner-skin-usf
name: "RivaTuner skin (USF)"
also_known_as: ["MSI Afterburner skin", "EVGA Precision skin", "EVGA Precision X skin", "D3DOverrider skin", "RivaTuner Statistics Server skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["usf"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "developer", "reverse engineering"]
---

# RivaTuner skin (USF)

A skin for the tools that grew out of RivaTuner, a program that watches and tunes graphics cards: MSI Afterburner, EVGA Precision, D3DOverrider and RivaTuner Statistics Server. One `.usf` file holds all the pictures of a window and a text that says where each of them goes. The program has the packer and the unpacker built in.

## How to recognise it

By TrID's list, made from 7 files, the file starts with `0AZS`, and `0FSU` stands at offset 20.

## Versions and variants

The text inside gives the version of the format, as `Format = 00010002h` for 1.2. Picture effects came with version 1.1.

The skins of the four programs are of the same kind, but each names its program in `Host`, and a program doesn't show the skins of another.

## What opens it

| Program | What it does |
|---|---|
| MSI Afterburner, EVGA Precision, D3DOverrider, RivaTuner Statistics Server | use the skins, unpack them to BMP files and a text, and pack them again |

This comes from the maker's manual. No files have been opened to test it.

## Documentation

- [Afterburner skin creation manual](https://gist.github.com/yangmungi/ab3504d503c96cef7f66c9cb0abd9b0b), an early draft of the maker's manual, put online by a reader in 2020. It covers the source files and the commands, not the bytes of the packed file.
- [TrID's list for U](https://mark0.net/soft-trid-deflist-u.html)

## Samples

- [Dark and light skins for MSI Afterburner and RivaTuner](https://archive.org/details/msiafterburner-dark-light-theme-skin-v-6.2) by NOXVII (2023), at the Internet Archive
- Each of the programs comes with skins of its own in its folder `Skins`

## Original software

- [MSI Afterburner 1.2 to 2.0](https://archive.org/details/msiafterburner-1.2-2.0) at the Internet Archive
- [EVGA Precision X OC 6.2.7](https://archive.org/details/evga-precision-x-oc-setup-v-6.2.7) at the Internet Archive
- [RivaTuner Statistics Server](https://www.guru3d.com/download/rtss-rivatuner-statistics-server-download/) at Guru3D
- MSI's discs for its graphics cards: [2010](https://archive.org/details/g-71-vnl-1062) and [2011](https://archive.org/details/MSIAfterburnerRadeonDriverAndUtilityDVDG71-VA31025)

None of them was opened for this page.

## Related formats

- [BMP](../b/bmp.md): the pictures that go in

## Technical specification

The layout of the packed file isn't described anywhere that was found. The programs themselves unpack it, so it can be worked out from them.

**Unpacking and packing.** The skin's name is given without its ending. The result lies in a folder of that name inside `Skins`.

| Command | What it does |
|---|---|
| `MSIAfterburner.exe -ds name,password` | unpacks |
| `MSIAfterburner.exe -ds -dc name,password` | unpacks, with the pictures made by effects |
| `MSIAfterburner.exe -cs name` | packs |
| `MSIAfterburner.exe -cs -oc name` | packs without the originals of pictures changed by effects |

A skin can have a password, which is only needed for unpacking. The manual gives those of the makers' own skins:

| Program | Password |
|---|---|
| RivaTuner Statistics Server, EVGA Precision | `jsRfsgTd` |
| D3DOverrider | `ye6fyhmR` |
| MSI Afterburner | `te6Xfjz3` |

**The pictures** are BMP files with 24 bits and without packing. See-through parts have a second picture that serves as alpha channel. Black there is see-through and doesn't react to clicks.

**The text** is an INI file whose first characters are `;HDR`.

| Section | Contents |
|---|---|
| `[Global]` | `Format`, `Host` (the program), `Name`, `Author`, `Password`, `Windows` (list of windows) |
| `[Bitmaps]` | a name for each picture, its file and any effects, as in `BMP_PROFILE1_HOT = Profile1Button.bmp,Hot` |
| `[WND_MAIN]` | `Base`: the pixel that gives the see-through colour, flags and the background picture. `Preview`: a small picture for the list of skins |
| `[WND_MAIN.Sites]` | parts of the window that can be shown and hidden, with their own background |
| `[WND_MAIN.Buttons]` | buttons, with pictures for the normal, touched, pressed, and pressed and touched state |
| `[WND_MAIN.Sliders]` | sliders: the knob, and the background on both sides of it |
| `[WND_MAIN.Texts]` | places for text, each with a font as a picture: all letters below each other, the first letter, width and height |
| `[WND_MAIN.Placeholders]` | places kept free for parts without a skin |
| `[WND_MAIN.Indicators]` | pictures that change with a value |
| `[WND_MAIN.AdditionalButtons]` | buttons of the skin's own, with a command to run |
| `[WND_MAIN.AdditionalIndicators]` | indicators tied to a button or slider |
| `[BitmapEffect.Hot]` | an effect, here with the name `Hot` |

`WND_MAIN` is the name of the window in MSI Afterburner. The entry of every part starts with x, y, flags, order in depth, and the site it belongs to. Flag 1 means visible, 2 enabled, 10 hex counted from the right edge, 20 hex from the bottom edge.

Buttons and indicators can move: their picture is then a grid of frames, with the number of columns and rows and the time of a frame in milliseconds.

**Effects** are always worked out in this order: `ColorMix` (nine weights in percent), then `Brightness`, `Contrast` and `Gamma`, then `Hue`, `Saturation` and `Luminance`, then `Scroll`. The packed file holds the finished pictures and, unless `-oc` is given, the originals too.

## Open questions and notes

- The bytes of the packed file: the two marks from TrID are all that is known. A small skin packed with the program itself, with known pictures, would show the rest.

## Sources

- Date: no source
- [Afterburner skin creation manual](https://gist.github.com/yangmungi/ab3504d503c96cef7f66c9cb0abd9b0b)
- [TrID's list for U](https://mark0.net/soft-trid-deflist-u.html)
