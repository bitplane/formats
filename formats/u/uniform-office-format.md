---
id: uniform-office-format
name: "Uniform Office Format (UOF)"
also_known_as: ["UOF", "Unified Office Format", "标文通"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["uop", "uof"]
mime_types: []
platforms: []
developers: []
first_released: "2007"
date_basis: "first release, 30 April 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "developer"]
---

# Uniform Office Format (UOF)

A Chinese national standard for office files, GB/T 20916-2007. It has texts (`.uot`), tables (`.uos`) and slides (`.uop`). This page is about the slides. Version 2.0 followed in 2011.

## How to recognise it

XML with the root element `uof:UOF` and the namespace `http://schemas.uof.org/cn/2003/uof`. The names of most elements are Chinese. Slides are in the element `uof:演示文稿`. `.uof` can be any of the three kinds.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| LibreOffice | opens and saves the files |
| WPS Office | supports version 2.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [How LibreOffice turns slides into OpenDocument](https://github.com/LibreOffice/core/blob/1f5b19a71ddd3c79769b3b0e215af775993adde2/filter/source/xslt/import/uof/uof2odf_presentation.xsl), and [its entry for the format](https://github.com/LibreOffice/core/blob/1f5b19a71ddd3c79769b3b0e215af775993adde2/filter/source/config/fragments/types/Unified_Office_Format_presentation.xcu)
- [Wikipedia: Uniform Office Format](https://en.wikipedia.org/wiki/Uniform_Office_Format), with links to the Chinese standard

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OpenDocument Presentation](../o/opendocument-presentation.md)

## Technical specification

From LibreOffice's conversion, for version 1. The prefixes are `uof:` for general parts, `演:` for slides, `图:` for drawings, `字:` for text.

| Element | Contents |
|---|---|
| `uof:元数据` | title, author and so on |
| `uof:对象集` | all drawings and pictures of the file |
| `uof:式样集` | styles |
| `uof:演示文稿` | the slides |
| `演:公用处理规则` (in the slides) | common rules: `演:度量单位` is the unit (cm, mm, pt or inch); page sizes; settings of the show |
| `演:主体` (in the slides) | `演:母版集` with the master slides, then `演:幻灯片集` with the slides |

**Slide.** A `演:幻灯片` has `uof:锚点` elements, one for each object. Such an anchor has the attributes `uof:图形引用` (number of the object), `uof:x坐标`, `uof:y坐标`, `uof:宽度` (width), `uof:高度` (height) and `uof:占位符` (its use, such as title). The slide can also have a background `演:背景`, notes `演:幻灯片备注` and movements `演:动画`.

**Picture.** A `uof:其他对象` in the set of objects, with `uof:标识符` as its number and `uof:公共类型` as its type: png, jpg, bmp or gif. The picture is in `uof:数据` in Base64, or `uof:路径` has its address.

**Drawing.** A `图:图形` in the set of objects:

| Part | Contents |
|---|---|
| `图:标识符` | number |
| `图:层次` | order from back to front |
| `图:预定义图形/图:类别` | kind: 3 text box, 4 group, 11 rectangle, 19 oval, 61 line, 64 curve, 65 free form, 66 scribble, 67 small picture of a slide |
| `图:预定义图形/图:关键点坐标` | points of the path, in `图:路径` |
| `图:预定义图形/图:属性` | fill `图:填充` (colour `图:颜色`, gradient `图:渐变`, pattern or picture), line width `图:线粗细`, width, height, turn in degrees `图:旋转角度` |
| `图:文本内容` | text |
| `图:组合列表` | for a group, the numbers of its members. Their places are in `图:组合位置`, counted from the corner of the group |

## Open questions and notes

None recorded yet.

## Sources

- [How LibreOffice turns slides into OpenDocument](https://github.com/LibreOffice/core/blob/1f5b19a71ddd3c79769b3b0e215af775993adde2/filter/source/xslt/import/uof/uof2odf_presentation.xsl)
- [its entry for the format](https://github.com/LibreOffice/core/blob/1f5b19a71ddd3c79769b3b0e215af775993adde2/filter/source/config/fragments/types/Unified_Office_Format_presentation.xcu)
- [Wikipedia: Uniform Office Format](https://en.wikipedia.org/wiki/Uniform_Office_Format)
