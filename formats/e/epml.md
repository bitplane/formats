---
id: epml
name: "EPC Markup Language (EPML)"
also_known_as: ["EPML"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["epml", "epc"]
mime_types: []
platforms: ["any"]
developers: ["Jan Mendling", "Markus Nüttgens"]
first_released: "<=2006"
date_basis: "sourced limit: [page of EPC Tools](https://web.archive.org/web/20070217055948/http://wwwcs.uni-paderborn.de/cs/kindler/research/EPCTools/), version 2 of January 2006, which keeps its diagrams in EPML"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# EPC Markup Language (EPML)

Event-driven process chains: flow charts of the work in a firm, made of events, functions and connectors. EPML is an XML format to carry them from one program to another. EPC Tools, an add-on for Eclipse from the University of Paderborn, keeps its diagrams in it.

## How to recognise it

XML with the root element `epml` and the namespace `http://www.epml.de`.

## Versions and variants

- The schema that was opened is of version 2.0.
- `.epc` is given for diagrams of EPC Tools in lists of file endings. The program's manual says that its files must end in `.epml`.

## What opens it

| Program | What it does |
|---|---|
| [EPC Tools](https://web.archive.org/web/20070217055948/http://wwwcs.uni-paderborn.de/cs/kindler/research/EPCTools/) (GPL), for Eclipse | draws, runs and checks the diagrams |
| Oryx (open source) | style sheets to [EPML from RDF](https://github.com/tiku01/oryx-editor/blob/73f0080cb90798fdba35ab3768ef3303123a4fdd/editor/client/xslt/RDF2EPML.xslt) and [from EPML to AML](https://github.com/tiku01/oryx-editor/blob/73f0080cb90798fdba35ab3768ef3303123a4fdd/editor/client/xslt/EPML2AML_2.xslt) |

## Documentation

- [`EPML_2.0.xsd`](https://github.com/road-framework/ROADFactory/blob/79aca859b60b98a7dc7fc4a180cdfb54460e3dc3/schemas/EPML_2.0.xsd): the schema
- [Manual of EPC Tools](https://web.archive.org/web/20070217055948/http://wwwcs.uni-paderborn.de/cs/kindler/research/EPCTools/manual/gettingstarted/index.html): the editor and the ending

## Samples

None recorded yet.

## Original software

- [EPC Tools 2.0.3 and older versions](https://web.archive.org/web/20070217055948/http://wwwcs.uni-paderborn.de/cs/kindler/research/EPCTools/download.html), with source code. None of them was opened for this page.

## Related formats

None known.

## Technical specification

The root holds `coordinates` (which way x and y grow), and may hold `graphicsDefault` (fill, line and font), `definitions` and `attributeTypes`. Then come one or more `directory` elements with the charts, `epc`. Each part of a chart has a number, and may have a name, a description and `graphics` that says how it is drawn.

## Open questions and notes

None recorded yet.

## Sources

- [`EPML_2.0.xsd`](https://github.com/road-framework/ROADFactory/blob/79aca859b60b98a7dc7fc4a180cdfb54460e3dc3/schemas/EPML_2.0.xsd)
- [Manual of EPC Tools](https://web.archive.org/web/20070217055948/http://wwwcs.uni-paderborn.de/cs/kindler/research/EPCTools/manual/gettingstarted/index.html)
