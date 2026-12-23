#!/usr/bin/env node
/**
 * Build the social preview cards.
 *
 * Writes 1200 x 630 PNGs into public/brand/og/:
 *
 *   fefe-og.png          the site-wide card, used by every page
 *   subject-<id>.png     one per subject, in that subject's accent colour
 *
 * Drawn with Pillow rather than a headless browser: the cards are type on
 * a navy field, so a couple of rectangles and three lines of text is the
 * whole design, and Pillow does it in a second with no browser installed.
 *
 *   node scripts/build-og-images.mjs
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const OUT = join(ROOT, "public/brand/og");
const SUBJECTS = JSON.parse(readFileSync(join(ROOT, "src/data/subjects.json"), "utf8")).subjects;

mkdirSync(OUT, { recursive: true });

const PY = `
import json, sys
from PIL import Image, ImageDraw, ImageFont

OUT = sys.argv[1]
SUBJECTS = json.loads(sys.argv[2])

NAVY = (1, 30, 99)
BLUE, GREEN, YELLOW, PINK = (0, 154, 254), (48, 249, 116), (254, 196, 2), (251, 55, 165)
WHITE, SOFT = (255, 255, 255), (168, 190, 230)
ACCENT = {"blue": BLUE, "green": GREEN, "yellow": YELLOW, "pink": PINK}

BOLD = "/usr/share/fonts/truetype/clear-sans/ClearSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/clear-sans/ClearSans-Regular.ttf"
WORD = "/usr/share/fonts/truetype/comfortaa/Comfortaa-Bold.ttf"

W, H = 1200, 630

def wrap(draw, text, font, width):
    """Split text into lines that fit width, breaking on spaces."""
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=font) <= width or not cur:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def card(name, accent, eyebrow, headline, sub):
    """One 1200 x 630 card: a coloured rail, the wordmark, and two lines."""
    im = Image.new("RGB", (W, H), NAVY)
    d = ImageDraw.Draw(im)

    # a soft rule across the top in the accent colour, and a block at the
    # left edge: the same idea as the accent rail on the site's tiles
    d.rectangle([0, 0, W, 10], fill=accent)
    d.rectangle([0, 0, 16, H], fill=accent)

    # the FEFE wordmark, four letters in four colours
    f_word = ImageFont.truetype(WORD, 92)
    x = 88
    for ch, col in zip("FEFE", (BLUE, GREEN, YELLOW, PINK)):
        d.text((x, 64), ch, font=f_word, fill=col)
        x += d.textlength(ch, font=f_word) + 6
    d.text((x + 10, 104), "Academy", font=ImageFont.truetype(REG, 40), fill=SOFT)

    # eyebrow: which subject and level this card is for
    f_eye = ImageFont.truetype(BOLD, 30)
    d.text((88, 232), eyebrow.upper(), font=f_eye, fill=accent)

    # headline
    f_h = ImageFont.truetype(BOLD, 62)
    y = 286
    for line in wrap(d, headline, f_h, W - 176)[:3]:
        d.text((88, y), line, font=f_h, fill=WHITE)
        y += 74

    # footer: the sub line (wrapped, at most two lines) and the tagline
    f_s = ImageFont.truetype(REG, 32)
    sub_lines = wrap(d, sub, f_s, W - 176)[:2]
    y = H - 58 - 44 * (len(sub_lines) + 1)
    for line in sub_lines:
        d.text((88, y), line, font=f_s, fill=SOFT)
        y += 44
    d.text((88, H - 58), "Big ideas. Clear explanations.", font=f_s, fill=SOFT)

    im.save(f"{OUT}/{name}", "PNG", optimize=True)
    print("wrote", name, im.size)

# the site-wide card
card(
    "fefe-og.png", BLUE,
    "Free Education For Everyone",
    "Science, explained so it makes sense.",
    "Five subjects. Five levels. Every lesson free.",
)

# one per subject, in that subject's accent
for s in SUBJECTS:
    # The card holds two lines. A blurb that is longer loses the list after
    # its colon, so the card still shows a whole sentence.
    blurb = s["blurb"].split(". ")[0].rstrip(".")
    if len(blurb) > 96:
        blurb = blurb.split(": ")[0]
    card(
        f"subject-{s['id']}.png",
        ACCENT.get(s.get("accent", "blue"), BLUE),
        "FEFE Academy",
        s["name"],
        blurb + ".",
    )
`;

execFileSync("python3", ["-c", PY, OUT, JSON.stringify(SUBJECTS)], { stdio: "inherit" });
