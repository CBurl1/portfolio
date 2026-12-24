#!/usr/bin/env python3
"""Generate the one-page software engineering resume used by the site."""

import argparse
import json
from html import escape
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    KeepTogether,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)


OUTPUT = (
    Path(__file__).resolve().parent.parent
    / "src/Assets/Collin_Burleigh_Software_Engineer_Resume.pdf"
)
INK = colors.HexColor("#142331")
MUTED = colors.HexColor("#526372")
ACCENT = colors.HexColor("#2458b8")
LINE = colors.HexColor("#dce4e4")


def style(name, size, leading=None, bold=False, color=INK, space_after=0):
    return ParagraphStyle(
        name,
        fontName="Helvetica-Bold" if bold else "Helvetica",
        fontSize=size,
        leading=leading or size * 1.3,
        textColor=color,
        spaceAfter=space_after,
        alignment=TA_LEFT,
    )


NAME = ParagraphStyle(
    "name",
    fontName="Helvetica-Bold",
    fontSize=25,
    leading=28,
    textColor=INK,
    alignment=TA_LEFT,
)
HEADLINE = ParagraphStyle(
    "headline",
    fontName="Helvetica-Bold",
    fontSize=10,
    leading=13,
    textColor=ACCENT,
    alignment=TA_LEFT,
)
CONTACT = ParagraphStyle(
    "contact",
    fontName="Helvetica",
    fontSize=8,
    leading=11,
    textColor=MUTED,
    alignment=TA_LEFT,
)
BODY = style("body", 10, 13.7)
SMALL = style("small", 9.65, 13)
SECTION = style("section", 10.5, 13.6, bold=True, color=ACCENT)
ITEM = style("item", 10.1, 13.2, bold=True)
DETAIL = style("detail", 9.2, 12.1, color=MUTED)


def section(title):
    line = Table([[Paragraph(title.upper(), SECTION)]], colWidths=[7.35 * inch])
    line.setStyle(
        TableStyle(
            [
                ("LINEBELOW", (0, 0), (-1, -1), 0.6, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
            ]
        )
    )
    return [Spacer(1, 4), line, Spacer(1, 4)]


def entry(title, detail, bullets):
    rows = [Paragraph(title, ITEM), Paragraph(detail, DETAIL)]
    rows += [Paragraph("- " + bullet, SMALL) for bullet in bullets]
    rows.append(Spacer(1, 6))
    return KeepTogether(rows)


def freelance_project(name, detail, bullets):
    rows = [Paragraph(f"<b>{name}</b> | {detail}", DETAIL)]
    rows += [Paragraph("- " + bullet, SMALL) for bullet in bullets]
    rows.append(Spacer(1, 3))
    return KeepTogether(rows)


def draw_page(canvas, doc):
    canvas.saveState()
    canvas.setTitle("Collin Burleigh - Software Engineer Resume")
    canvas.setAuthor("Collin Burleigh")
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.6)
    canvas.line(38, letter[1] - 23, letter[0] - 38, letter[1] - 23)
    canvas.setStrokeColor(ACCENT)
    canvas.setLineWidth(2.2)
    canvas.line(38, letter[1] - 23, 92, letter[1] - 23)
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.5)
    canvas.line(38, 35, letter[0] - 38, 35)
    canvas.restoreState()


def main(output=OUTPUT):
    output = Path(output)
    output.parent.mkdir(parents=True, exist_ok=True)
    doc = BaseDocTemplate(
        str(output),
        pagesize=letter,
        leftMargin=38,
        rightMargin=38,
        topMargin=35,
        bottomMargin=40,
        title="Collin Burleigh - Software Engineer Resume",
        author="Collin Burleigh",
    )
    frame = Frame(38, 40, letter[0] - 76, letter[1] - 75, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    doc.addPageTemplates(PageTemplate(id="resume", frames=[frame], onPage=draw_page))

    story = [
        Paragraph("Collin Burleigh", NAME),
        Paragraph("SOFTWARE ENGINEER  |  PYTHON BACKEND", HEADLINE),
        Spacer(1, 3),
        Paragraph(
            "New Hampshire, USA  |  "
            "<link href='mailto:me@collinburleigh.com'>me@collinburleigh.com</link>"
            "<br/><link href='https://collinburleigh.com'>collinburleigh.com</link>  |  "
            "<link href='https://www.linkedin.com/in/burleighcollin'>linkedin.com/in/burleighcollin</link>  |  "
            "<link href='https://github.com/CBurl1'>github.com/CBurl1</link>",
            CONTACT,
        ),
    ]
    story += section("Technical skills")
    source = Path(__file__).resolve().parents[1] / "src/components/Resume/experience.json"
    experience = json.loads(source.read_text(encoding="utf-8"))
    for label, value in experience["skills"].items():
        story.append(Paragraph(f"<b>{escape(label)}:</b> {escape(value)}", SMALL))
    story += section("Engineering experience")
    story.append(Paragraph("Independent Software Developer  |  Jun 2023 - Present", ITEM))
    story.append(Paragraph("Selected freelance and independent projects", DETAIL))
    story.append(Spacer(1, 3))
    for project in experience["projects"]:
        link = f"<link href='{escape(project['href'])}'>{escape(project['title'])}</link>"
        story.append(freelance_project(link, escape(project["detail"]), list(map(escape, project["bullets"]))))
    for role in experience["roles"]:
        story.append(entry(escape(role["title"]), escape(role["detail"]), list(map(escape, role["bullets"]))))
    story += section("Education")
    story.append(Paragraph("<b>Flatiron School</b>  |  Software Engineering Bootcamp, 2023", BODY))
    story.append(
        Paragraph(
            "<b>Certifications</b><br/>"
            "<link href='https://www.hackerrank.com/certificates/C0769D498A02'>HackerRank SQL (Intermediate)</link>, 2026<br/>"
            "Registered Scrum Master (RSM), 2023 (expired 2024)",
            SMALL,
        )
    )
    story += section("Additional experience")
    story.append(Paragraph("<b>US Foods</b>  |  Order Selector  |  Aug 2026 - Present", SMALL))
    doc.build(story)
    print(output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=OUTPUT)
    main(parser.parse_args().output)
