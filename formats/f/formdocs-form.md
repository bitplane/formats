---
id: formdocs-form
name: "FormDocs form (FDD)"
also_known_as: []
kinds: ["vector", "document, catalogue or container"]
extensions: ["fdd"]
mime_types: []
platforms: ["Windows"]
developers: ["FormDocs LLC"]
first_released: "<=2006"
date_basis: "sourced limit: the date of [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fdd-formdocs.trid.xml)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions", "samples", "specification"]
---

# FormDocs form (FDD)

Forms on a page, with the records that were filled in, from the form program FormDocs.

## How to recognise it

Bytes 6 to 9 are `00 00 00 04`, and the names of the record fields stand in the file as text, such as `RECORD CREATION DATE` and `NATURAL ORDER UNIQUE ID`. Both come from [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fdd-formdocs.trid.xml), which was made from only four files.

A file ending in `.fdn` beside the form is plain text and holds the next serial number for the form.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FormDocs (closed) | the original program; FormDocs Designer makes the form templates and FormDocs Filler fills them in |

## Documentation

- [Frequent questions](https://www.formdocs.com/support_faq.htm), from the makers of FormDocs

## Samples

None recorded yet.

## Original software

- [FormDocs for Windows](https://archive.org/details/tucows_273012_FormDOCS_for_Windows), 2003
- [FormDocs today](https://www.formdocs.com/forms-software-download.htm): the free trial needs a form with an email address

## Related formats

None known.

## Technical specification

No description was found.

## Open questions and notes

None recorded yet.

## Sources

- [Frequent questions](https://www.formdocs.com/support_faq.htm)
