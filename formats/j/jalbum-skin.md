---
id: jalbum-skin
name: "jAlbum skin"
also_known_as: ["jalbum project settings"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["jaskin", "jap"]
mime_types: []
platforms: []
developers: ["jAlbum"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["documentation", "specification", "samples", "platform"]
---

# jAlbum skin

The look of a picture album made with jAlbum, a program that turns folders of photos into web pages. A skin is a set of page templates, style sheets, small programs and pictures. The page also covers the `.jap` file, the settings of an album.

## How to recognise it

- `.jaskin` is a ZIP archive with another ending. It holds `index.htt`, `slide.htt` and `skin.properties`.
- `.jap` is plain text with lines such as `thumbSize=160x120` and `skin.backgroundColor=\#222222`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| jAlbum | uses skins and album settings |
| Any ZIP program | takes a `.jaskin` file apart after a change of the ending to `.zip` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Base skin, `readme.txt`](https://github.com/Laza/base-skin/blob/537b74faf66078c31972d35c476e0dd0b8077ab3/readme.txt), a guide to the files of a skin by one of the skin makers

## Samples

- [Base skin](https://github.com/Laza/base-skin), an unpacked skin

## Original software

jAlbum.

## Related formats

- [CEWE photo book project](../c/cewe-photo-book.md)

## Technical specification

### The skin

| File or folder | Contents |
| --- | --- |
| `index.htt` | template for the page with the small pictures |
| `slide.htt` | template for the page of one picture |
| `skin.properties` | text: title, version, author, and the versions of jAlbum and Java it needs |
| `init.bsh`, `onload.bsh` | small programs in BeanShell, a script form of Java |
| `common.css` | style used by all variants |
| `res/` | pictures and scripts copied into the finished album |
| `styles/` | the variants: `Name.css`, start values in `Name.jap`, pictures in the folder `Name`, and a preview `Name.jpg` about 480 pixels wide |
| `texts/` | words of the pages, one file for each language |
| `includes/`, `plugins/` | shared template parts, parts written in Java |

Templates are HTML with variables such as `${imagePath}` and elements such as `<ja:include>` and `<ja:if>`.

### The `.jap` file
A Java properties file: a line with the date starting with `#`, then `name=value`. A `#` in a value can be written `\#`.

| Name | Meaning |
| --- | --- |
| `thumbSize` | size of the small pictures, as `160x120` |
| `imageSize` | size of the large pictures, as `830x620` |
| `cols`, `rows` | small pictures on one page |
| `slides` | `true` or `false`, seemingly whether each picture gets a page |
| `style` | the variant of the skin |
| names starting with `skin.` | settings of the skin itself |

## Open questions and notes

- The skin that was read is of 2012 and asks for jAlbum 10.4. The `.jap` files in it set start values for a skin. A whole album project should have more lines; none was seen.
- The help pages of jalbum.net that were tried no longer exist at their old addresses.
- Still to find: the full list of settings in an album project

## Sources

- Date: no source
- [Base skin, `skin.properties`](https://github.com/Laza/base-skin/blob/537b74faf66078c31972d35c476e0dd0b8077ab3/skin.properties)
- [Base skin, `slide.htt`](https://github.com/Laza/base-skin/blob/537b74faf66078c31972d35c476e0dd0b8077ab3/slide.htt)
- [Base skin, `styles/Pure.jap`](https://github.com/Laza/base-skin/blob/537b74faf66078c31972d35c476e0dd0b8077ab3/styles/Pure.jap)
- [Base skin, `headless-settings.jap`](https://github.com/Laza/base-skin/blob/537b74faf66078c31972d35c476e0dd0b8077ab3/headless-settings.jap)
- [Base skin, `hints.jap`](https://github.com/Laza/base-skin/blob/537b74faf66078c31972d35c476e0dd0b8077ab3/hints.jap)
- [Base skin, `readme.txt`](https://github.com/Laza/base-skin/blob/537b74faf66078c31972d35c476e0dd0b8077ab3/readme.txt)
