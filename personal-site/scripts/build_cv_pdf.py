from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "cv" / "kangsan-keum-cv.pdf"


PAGE_W, PAGE_H = A4
LEFT_MARGIN = 22 * mm
RIGHT_MARGIN = 22 * mm
TOP_MARGIN = 24 * mm
BOTTOM_MARGIN = 18 * mm
CONTENT_W = PAGE_W - LEFT_MARGIN - RIGHT_MARGIN
LABEL_W = 42 * mm
GAP_W = 8 * mm
BODY_W = CONTENT_W - LABEL_W - GAP_W


class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        page_count = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self._draw_page_number(page_count)
            super().showPage()
        super().save()

    def _draw_page_number(self, page_count):
        self.setFont("Times-Roman", 8.5)
        self.setFillColor(colors.black)
        self.drawRightString(PAGE_W - RIGHT_MARGIN, 10 * mm, f"Page {self._pageNumber} of {page_count}")


def make_styles():
    base = getSampleStyleSheet()
    return {
        "name": ParagraphStyle(
            "name",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=22,
            leading=24,
            textColor=colors.black,
            spaceAfter=0,
        ),
        "contact": ParagraphStyle(
            "contact",
            parent=base["Normal"],
            fontName="Times-Roman",
            fontSize=10.2,
            leading=12,
            alignment=TA_RIGHT,
            textColor=colors.black,
        ),
        "section": ParagraphStyle(
            "section",
            parent=base["Normal"],
            fontName="Helvetica-Bold",
            fontSize=10.8,
            leading=11.2,
            textTransform="uppercase",
            textColor=colors.black,
        ),
        "body": ParagraphStyle(
            "body",
            parent=base["Normal"],
            fontName="Times-Roman",
            fontSize=10.1,
            leading=12.3,
            textColor=colors.black,
            spaceAfter=2,
        ),
        "small": ParagraphStyle(
            "small",
            parent=base["Normal"],
            fontName="Times-Roman",
            fontSize=9.3,
            leading=11.4,
            textColor=colors.black,
            spaceAfter=2,
        ),
        "small_italic": ParagraphStyle(
            "small_italic",
            parent=base["Normal"],
            fontName="Times-Italic",
            fontSize=9.4,
            leading=11.4,
            textColor=colors.black,
            spaceAfter=3,
        ),
        "entry": ParagraphStyle(
            "entry",
            parent=base["Normal"],
            fontName="Times-Roman",
            fontSize=10.4,
            leading=12.4,
            textColor=colors.black,
        ),
        "date": ParagraphStyle(
            "date",
            parent=base["Normal"],
            fontName="Times-Roman",
            fontSize=9.6,
            leading=11.2,
            alignment=TA_RIGHT,
            textColor=colors.black,
        ),
        "role": ParagraphStyle(
            "role",
            parent=base["Normal"],
            fontName="Times-Italic",
            fontSize=9.7,
            leading=11.4,
            textColor=colors.black,
            spaceAfter=2,
        ),
        "bullet": ParagraphStyle(
            "bullet",
            parent=base["Normal"],
            fontName="Times-Roman",
            fontSize=9.7,
            leading=11.6,
            leftIndent=13,
            firstLineIndent=-8,
            bulletIndent=0,
            textColor=colors.black,
            spaceAfter=1.8,
        ),
    }


S = make_styles()


def P(text, style="body"):
    return Paragraph(text, S[style])


def safe(text):
    return escape(text)


def linked(text, href):
    t = safe(text)
    h = safe(href)
    return f'<link href="{h}"><font color="black">{t}</font></link>'


def bullet(text):
    return Paragraph(f"<bullet>&bull;</bullet>{text}", S["bullet"])


def entry(title_html, date, role=None, bullets=None, after=7, role_lab=None):
    left_w = BODY_W - 33 * mm
    date_w = 33 * mm
    title_row = Table(
        [[Paragraph(title_html, S["entry"]), Paragraph(safe(date), S["date"])]],
        colWidths=[left_w, date_w],
        hAlign="LEFT",
    )
    title_row.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    flow = [title_row]
    if role:
        role_html = safe(role).replace("\n", "<br/>")
        if role_lab:
            label, url = role_lab
            role_html = role_html.replace(safe(label), linked(label, url))
        flow.append(P(role_html, "role"))
    for item in bullets or []:
        flow.append(bullet(item))
    flow.append(Spacer(1, after))
    return flow


def section(label, flowables):
    content = []
    for item in flowables:
        if isinstance(item, list):
            content.extend(item)
        else:
            content.append(item)
    label_html = safe(label.upper()).replace("\n", "<br/>")
    tbl = Table(
        [[P(label_html, "section"), content]],
        colWidths=[LABEL_W, BODY_W],
        hAlign="LEFT",
    )
    tbl.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    return tbl


def header():
    contact = "<br/>".join(
        [
            linked("juniorgold9@gmail.com", "mailto:juniorgold9@gmail.com"),
            linked("linkedin.com/in/kangsan-keum-6b4560302", "https://www.linkedin.com/in/kangsan-keum-6b4560302/"),
            linked("github.com/goldkangsan", "https://github.com/goldkangsan"),
        ]
    )
    tbl = Table(
        [[P("KANGSAN KEUM", "name"), Paragraph(contact, S["contact"])]],
        colWidths=[CONTENT_W * 0.55, CONTENT_W * 0.45],
        hAlign="LEFT",
    )
    tbl.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    return [tbl, Spacer(1, 15)]


def build_story():
    import json
    links = json.loads((ROOT / "src" / "links.json").read_text())
    labs = links["labs"]
    scholarships = json.loads((ROOT / "src" / "scholarships.json").read_text(encoding="utf-8"))
    story = []
    story.extend(header())

    story.append(
        section(
            "Education",
            [
                entry(
                    "<b>Seoul National University</b>, Seoul, Korea",
                    "Sep 2026 - Present",
                    "M.S. student in Industrial Engineering, LET Lab",
                    ["Focus: automotive HCI, human factors, vehicle UX/HMI, motion sickness, comfort, and multimodal cues."],
                    role_lab=("LET Lab", labs["let"]),
                    after=6,
                ),
                entry(
                    "<b>Korea University</b>, Seoul, Korea",
                    "Mar 2020 - Aug 2026",
                    "B.S. in Industrial & Management Engineering\nGraduated with Great Honors",
                    [],
                    after=6,
                ),
                entry(
                    "<b>California State University, Los Angeles</b>, Los Angeles, CA",
                    "Aug 2024 - May 2025",
                    "Exchange student, Industrial Technology",
                    [],
                    after=2,
                ),
            ],
        )
    )
    story.append(Spacer(1, 10))

    story.append(
        section(
            "Research Interests",
            [
                P(
                    "Automotive HCI, passenger comfort and motion sickness, driver behavior, "
                    "non-driving tasks, visual and auditory motion cues, "
                    "driving simulator experiments; telemetry and eye-tracking analysis.",
                    "body",
                )
            ],
        )
    )
    story.append(Spacer(1, 10))

    repos = links["study"]
    projects = [
        ("CARLA driving scenarios", repos[0], "Four driving routes, recorded pilot and event-level measurement protocol."),
        ("University library reservation interface", repos[4], "Figma prototypes and paired usability evaluation with 30 students."),
        ("Healthcare referral prototype", repos[6], "Team prototype for tracking referrals through the first appointment."),
        ("Generative AI in student report writing", repos[7], "Three interviews, 58 survey responses and a 14-step user journey map."),
    ]
    portfolio = []
    for title, link, description in projects:
        portfolio.extend([
            P(f'<b>{linked(title,link)}</b>', "body"),
            P(safe(description), "small_italic"),
            Spacer(1, 2),
        ])
    story.append(section("Project\nLinks", portfolio))
    story.append(Spacer(1, 9))

    talk = json.loads((ROOT / "src" / "conference.json").read_text(encoding="utf-8"))
    story.append(section("Presentations", [
        P(f"<b>Kangsan Keum</b> and {safe(talk['coauthor'])}. {safe(talk['title'])}.", "body"),
        P(linked("ESK Fall Conference", talk["url"]) + f" · Oral session {talk['session']} · {talk['city']}, {talk['country']} · Nov 20, 2026", "small_italic"),
        Spacer(1, 5),
        P("<b>Team FoDrive.</b> " + linked("Recommending in-car feature bundles by driver preference", "https://goldkangsan.github.io/project/fodrive/") + ".", "body"),
        P(linked("Team poster", "https://goldkangsan.github.io/work/fodrive.pdf") + " · BK21 Creative Day · Seoul National University · Nov 6, 2026", "small_italic"),
    ]))
    story.append(Spacer(1, 10))

    ucd_url = "https://goldkangsan.github.io/project/ucd/"
    story.append(
        section(
            "Selected Research & Projects",
            [
                entry(
                    f"<b>{linked('Can Users Explain What Their Agent Built?', ucd_url)}<br/>"
                    f"{linked('Code Understanding and User Agency Across Subagent Delegation Settings', ucd_url)}</b>",
                    "Fall 2026",
                    "User-Centered Design, Seoul National University · Team pilot",
                    [
                        "Piloted a VS Code workspace with Claude Code, tested both subagent settings and traced coding decisions across five sessions.",
                    ],
                    after=7,
                ),
                entry(
                    "<b>UI/UX Development for Motion Sickness Reduction</b>",
                    "2026 - Present",
                    "SNU LET Lab · Hyundai Mobis and Hyundai Motor Company",
                    [
                        "Helped prepare the research proposal and design a study of in-car screen use.",
                        "Compared visual and auditory cues and selected measures of discomfort.",
                    ],
                    role_lab=("LET Lab", labs["let"]),
                    after=8,
                ),
                entry(
                    f"<b>Korea University · {linked('IDSQ Lab', labs['idsq'])}</b>, Seoul, Korea",
                    "Jan 2024 - Jul 2024",
                    "Undergraduate research intern; Advisor: Prof. Sangwon Lee",
                    [
                        "Studied how driving skill, speed and vehicle height relate to motion sickness using a driving simulator and symptom questionnaires.",
                        "Supported smart TV usability tests and interviews for Samsung Electronics. Organized task observations and preprocessed eye-tracking data.",
                        "Examined how chatbots use conversation history to personalize replies across sessions.",
                    ],
                    after=2,
                ),
            ],
        )
    )

    story.append(PageBreak())

    story.append(
        section(
            "Selected Research & Projects",
            [
                entry(
                    f"<b>KAIST {linked('Interactive Computing Laboratory (ICLab)', labs['ic'])}</b>, Daejeon,&#160;Korea",
                    "Jul 2025 - Feb 2026",
                    "Undergraduate research intern; Advisor: Prof. Uichin Lee",
                    [
                        linked("Built four CARLA scenarios", "https://goldkangsan.github.io/project/carla/") + " for a pilot study of alcohol-impaired driving.",
                        "Defined measures of lane deviation, braking response time and turn signal timing.",
                        "Prototyped a tablet interface that prompts drivers at specific points on a route and lets an experimenter select a follow-up based on each reply.",
                    ],
                    after=8,
                ),
                entry(
                    f"<b>Cal State LA · {linked('Experience Lab', labs['experience'])}</b>, Los Angeles, CA",
                    "Aug 2024 - May 2025",
                    "Undergraduate research intern; Advisor: Prof. David Krum",
                    [
                        linked("Studied how virtual locomotion relates to motion sickness in a headset-based Mars exploration simulation.", "https://goldkangsan.github.io/project/mars/"),
                        "Met with faculty and students every other week in the " + linked("HCI Journal Club", labs["journalClub"]) + " to discuss CHI Best Papers and studies of motion sickness in VR.",
                    ],
                    after=3,
                ),
            ],
        )
    )
    story.append(Spacer(1, 13))

    story.append(
        section(
            "Work Experience",
            [
                entry(
                    f"<b>{linked('Sopoong Connect', links['sopoongUrl'])}</b>, ValueUP Team, Seoul, Korea",
                    "Mar 2026 - Jun 2026",
                    "Project Manager Intern",
                    [
                        "Scouted teams for <b>KAIST’s 2026 K-Robotics Startup Cup</b> by mapping robotics and physical AI technologies to search terms.",
                        "Helped evaluate applications and pitches in a field of 69 teams and organize the kickoff for the 10 finalists.",
                        "Consolidated 1,300+ company records across the ValueUP team and automated industry classification with the Gemini API.",
                    ],
                    after=4,
                )
            ],
        )
    )
    story.append(Spacer(1, 13))

    story.append(
        section(
            "Leadership & Activities",
            [
                entry(
                    "<b>KUBIG</b>, Korea University Data Science &amp; AI Society",
                    "Jul 2025 - Jun 2026",
                    "22nd term member",
                    [
                        "Helped organize academic exchange activities and structured data-collection/preprocessing criteria for AI-agent project work.",
                    ],
                    after=6,
                ),
                entry(
                    "<b>InsightGraphy</b>, SKY Inter-University Presentation Society",
                    "Sep 2023 - Jul 2024",
                    "President, 24th term",
                    [
                        "Led annual operations and delivered 50+ presentations while coordinating user-research-based UI improvement projects.",
                    ],
                    after=6,
                ),
                entry(
                    "<b>Wrtn Technologies</b>, Seoul, Korea",
                    "Mar 2024 - Jul 2024",
                    "Generative AI Campus Leader; Outstanding Campus Leader",
                    [
                        "Conducted interviews and surveys on GenAI use cases and presented real-world application scenarios as the only student speaker at a 200+ user conference.",
                    ],
                    after=2,
                ),
            ],
        )
    )
    story.append(Spacer(1, 13))

    story.append(
        section(
            "Awards & Scholarships",
            [
                entry(
                    f"<b>{linked('FIELD CAMP', 'https://goldkangsan.github.io/project/field/')} · Team Excellence Award</b>",
                    "Aug 2023",
                    "Crude oil inventory management under supply delays",
                    after=4,
                ),
            ] + [
                entry(
                    f"<b>{safe(award['title'])}</b>",
                    str(award["year"]),
                    role=" · ".join(filter(None, [award["issuer"], award.get("program")])),
                    after=4,
                )
                for award in scholarships
            ],
        )
    )
    story.append(Spacer(1, 12))

    story.append(
        section(
            "Skills",
            [
                P(
                    "<b>Methods:</b> driving simulator studies, task-based UX evaluation, semi-structured interviews, usability testing, eye tracking, telemetry parsing, motion-sickness and workload measures, within-subject experiment design.",
                    "body",
                ),
                P(
                    "<b>Tools:</b> Python, R, SQL, JavaScript/React, CARLA, Figma, ProtoPie, Tableau, SPSS, SAS, Gemini API.",
                    "body",
                ),
                P("<b>Languages:</b> Korean (native), English (OPIc AL).", "body"),
            ],
        )
    )

    return story


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUT),
        pagesize=A4,
        rightMargin=RIGHT_MARGIN,
        leftMargin=LEFT_MARGIN,
        topMargin=TOP_MARGIN,
        bottomMargin=BOTTOM_MARGIN,
        title="Kangsan Keum CV",
        author="Kangsan Keum",
    )
    doc.build(build_story(), canvasmaker=NumberedCanvas)
    print(OUT)


if __name__ == "__main__":
    main()
