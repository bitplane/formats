---
id: leaf-bjr
name: "Leaf BJR picture"
also_known_as: ["BJR"]
kinds: ["raster"]
extensions: ["bjr"]
mime_types: []
platforms: ["Windows"]
developers: ["Leaf (Aquaplus)"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Leaf BJR picture

A 24-bit BMP file whose rows are shuffled and whose colours are changed with the name of the file, from Windows visual novels of Leaf, a label of the Japanese company Aquaplus. Without its original name a file can't be read. The maker published the source of games that use it, under the GNU General Public License.

## How to recognise it

It looks like an ordinary BMP: it starts with `BM` and has the usual headers. Only the ending `.bjr` and the noise in the picture show that it isn't one.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture, if the file still has its name |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | shows the picture, if the file still has its name |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The maker's own source, `Bmp.cpp`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/ToHeart2/my_inc2/Bmp.cpp) (in Japanese): `BMP_MakeBMP_F2F_BJR`
- [GARbro, `Leaf/ImageBJR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImageBJR.cs)
- [arc_unpacker, `bjr_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/kcap_group/bjr_image_decoder.cc)
- [Crass, `Leaf.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Leaf/Leaf.cpp)
- [asmodean, exkizpak](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exkizpak.html) (archived): a tool with source, from June 2009, that unpacks the archives and restores these pictures

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [BMP](../b/bmp.md): what it is made of
- [Leaf BMP with alpha plane](../l/leaf-bmp-alpha.md): another changed BMP from the same source
- [Leaf BBM picture](../l/leaf-bbm.md): a picture from the same archives

## Technical specification

The headers are those of a 24-bit [BMP](../b/bmp.md), with the height positive and the bottom row first. A row has width x 3 bytes, filled up to a multiple of 4.

**Keys.** Both come from the bytes of the file name with its ending, as it is stored in the archive. Capital and small letters matter.

- *S*: the sum of the bytes
- *K*: the bytes joined with XOR

**Rows.** Take *K* modulo the height as the start. For each row of the picture add 7 to it, again modulo the height; the result is the number of the stored row to take. GARbro, Crass and asmodean count both rows as in a BMP file, from the bottom.

**Bytes.** In each row, counted from 0:

- bytes with an even number: 255 less the value, plus *S*
- bytes with an odd number: the value less *S*

Both are kept to 8 bits.

## Open questions and notes

- In the maker's published source the line key *K* is made with OR and not with XOR. All the other readers use XOR. The maker says in a note that the published source of the older games can differ from the programs that were sold.
- In the maker's published source the first row made this way is the top row of the picture, although the height is positive. That would give a picture upside down against the other readers. arc_unpacker counts the rows of the picture and of the file from the top, which gives rows shifted against the others.
- When the height can be divided by 7, the steps of 7 don't reach every row. Nothing in the sources says what happens then.

## Sources

- [The maker's own source, `Bmp.cpp`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/ToHeart2/my_inc2/Bmp.cpp)
- [GARbro, `Leaf/ImageBJR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImageBJR.cs)
- [arc_unpacker, `bjr_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/kcap_group/bjr_image_decoder.cc)
- [Crass, `Leaf.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Leaf/Leaf.cpp)
- [asmodean, exkizpak](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exkizpak.html)
