---
id: pencil-evolus
name: "Pencil document"
also_known_as: ["Evolus Pencil"]
kinds: ["vector"]
extensions: ["epgz", "epz", "ep"]
mime_types: []
platforms: ["Windows, Linux, macOS"]
developers: ["Evolus"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "second reader"]
---

# Pencil document

Document of Pencil, a free program for sketches of user interfaces and simple diagrams by Evolus. The older `.ep` is one XML file. The newer `.epz` and `.epgz` are packages with several files. In all of them, each page is ordinary SVG with extra marks.

## How to recognise it

- `.ep`: an XML file whose root element is `Document` with the namespace `http://www.evolus.vn/Namespace/Pencil`.
- `.epz`: a ZIP file with an entry `content.xml` that has the same root element.
- `.epgz`: a tar archive packed with gzip, with the same files inside.

## Versions and variants

| Ending | The program's name for it | Now |
|---|---|---|
| `.ep` | Pencil Document (Legacy) | only read |
| `.epz` | Pencil Document (Compressed) | only read |
| `.epgz` | Pencil Document (GZip Compressed) | read and written |

## What opens it

| Program | What it does |
|---|---|
| [Pencil](https://github.com/evolus/pencil) | open source; the original program. It reads all three and writes `.epgz` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EpHandler.js](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/pencil-core/common/EpHandler.js), reads `.ep`.
- [EpzHandler.js](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/pencil-core/common/EpzHandler.js), reads `.epz`. [EpgzHandler.js](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/pencil-core/common/EpgzHandler.js), reads and writes `.epgz`.
- [controller.js](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/pencil-core/common/controller.js), the folders in the package.
- [shapeDef.js](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/pencil-core/definition/shapeDef.js), definitions of the shapes.

## Samples

- [Layout.ep](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/stencils/Android.GUI/Layout.ep), a document that is part of the program's source.

## Original software

Pencil (Evolus).

## Related formats

None recorded yet.

## Technical specification

**`.ep`**

```
<Document xmlns="http://www.evolus.vn/Namespace/Pencil">
  <Properties> <Property name="...">...</Property> </Properties>
  <Pages>
    <Page>
      <Properties> ... </Properties>
      <Content> SVG elements </Content>
    </Page>
  </Pages>
</Document>
```

**`.epz` and `.epgz`**

| Entry | Content |
|---|---|
| `content.xml` | `Document` with the properties and one `Page href="..."` for each page |
| `page_<id>.xml` | one page: `Page` with `Properties` and `Content` |
| `thumbnails/<id>.png` | a small picture of the page |
| `refs/` | pictures that the pages use, each with a made-up unique name |
| `fonts/` | fonts that belong to the document |

**Page properties**

| Name | Meaning |
|---|---|
| `id`, `fid`, `name` | number, short number, title |
| `width`, `height` | size in pixels |
| `backgroundPageId` | another page that shows through as background. In `.ep` files it is called `background` |
| `backgroundColor` | `#RRGGBBAA` |
| `parentPageId` | page above this one in the tree |
| `note` | text of the user |
| `scrollTop`, `scrollLeft`, `zoom` | how the page was last seen |

**Shapes.** Each shape is an SVG `g` element with extra attributes in Pencil's namespace (prefix `p`):

- `p:type`: `Shape` or `Group`.
- `p:def`: which shape of which collection, for example `Evolus.AndroidICSHIFI:dialog`.
- `p:sc`: name of a shortcut, if the shape was made from one.

The first child is `p:metadata`. It holds the values that the user can change, as `p:property` elements with a `name`: a size such as `200,212`, a colour `#RRGGBBAA`, a font such as `Arial|normal|normal|13px|none`, or true and false. After it comes the finished drawing of the shape as SVG. So a program that knows only SVG can draw the page without knowing the collections.

Pictures are written as `data:` addresses in an `.ep` file and as files under `refs/` in a package.

## Open questions and notes

Described from the program's own source. No other reader was looked at.

## Sources

- Date: no source
- [EpHandler.js](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/pencil-core/common/EpHandler.js)
- [EpzHandler.js](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/pencil-core/common/EpzHandler.js)
- [EpgzHandler.js](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/pencil-core/common/EpgzHandler.js)
- [controller.js](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/pencil-core/common/controller.js)
- [shapeDef.js](https://github.com/evolus/pencil/blob/d132b7e50aeff4c6c85f936eb3cf9cc79218fcd7/app/pencil-core/definition/shapeDef.js)
