#!/usr/bin/env python3
"""Stamp the licence notice onto each page of the exercise-sheet PDFs.

The exercise sheets were generated before the licence existed, so they
carry only "FEFE — Free Education For Everyone" in the footer. A PDF
leaves the site on its own, so the notice has to be on the page.

The stamp goes in the bottom-left corner, opposite the existing
right-aligned footer line, in the same small grey type.

    python3 scripts/stamp_exercise_sheets.py            # dry run: report only
    python3 scripts/stamp_exercise_sheets.py --apply    # rewrite the PDFs

Idempotent: a sheet that already carries the notice is skipped.
"""
from __future__ import annotations

import io
import sys
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parent.parent
SHEETS = ROOT / "public" / "exercises"
NOTICE = "© FEFE Academy  ·  All rights reserved  ·  fefe.academy/license"
MARK = "All rights reserved"
FONT = "Helvetica"
SIZE = 8.0
GREY = (0.353, 0.353, 0.353)  # the sheet's own footer ink
X = 62.7
Y = 28.3  # the sheet's own footer baseline


def stamp_page(writer: PdfWriter, page, width: float, height: float) -> None:
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=(width, height))
    c.setFillColorRGB(*GREY)
    c.setFont(FONT, SIZE)
    c.drawString(X, Y, NOTICE)
    c.save()
    buf.seek(0)
    over = PdfReader(buf).pages[0]
    page.merge_page(over)


def main() -> int:
    apply = "--apply" in sys.argv
    sheets = sorted(SHEETS.glob("*.pdf"))
    if not sheets:
        print(f"no sheets in {SHEETS}")
        return 1
    stamped = skipped = 0
    for sheet in sheets:
        reader = PdfReader(str(sheet))
        head = reader.pages[0].extract_text() or ""
        if MARK in head:
            skipped += 1
            print(f"  skip   {sheet.name} (already stamped)")
            continue
        first = reader.pages[0].mediabox
        w, h = float(first.width), float(first.height)
        writer = PdfWriter()
        for page in reader.pages:
            box = page.mediabox
            stamp_page(writer, page, float(box.width), float(box.height))
            writer.add_page(page)
        out = io.BytesIO()
        writer.write(out)
        data = out.getvalue()
        if apply:
            sheet.write_bytes(data)
        # verify: the notice reads back out of every page
        check = PdfReader(io.BytesIO(data))
        missing = [i for i, p in enumerate(check.pages) if MARK not in (p.extract_text() or "")]
        if missing:
            print(f"  FAIL   {sheet.name}: notice missing on pages {missing}")
            return 1
        stamped += 1
        print(f"  {'stamp' if apply else 'would'}  {sheet.name} ({len(check.pages)} pages)")
    print(f"sheets: {stamped} stamped, {skipped} already stamped, of {len(sheets)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
