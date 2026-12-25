"""Turn the small Markdown subset used in this course into Arabic (RTL) PDFs with Edge.

Usage: python course/_tools/build_pdf.py course/Session-01
"""
import html, pathlib, re, subprocess, sys, tempfile

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
CSS = """
@page { size: A4; margin: 16mm 14mm; }
body { font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 13.5pt; line-height: 1.75; color: #16202e; }
h1 { font-size: 21pt; border-bottom: 3px solid #166534; padding-bottom: 4px; }
h2 { font-size: 16pt; color: #166534; margin-top: 22px; }
h3 { font-size: 14pt; }
h1, h2, h3 { break-after: avoid; }
pre { direction: ltr; text-align: left; background: #f3f5f7; border: 1px solid #d5dae1; border-radius: 6px;
      padding: 10px 12px; font: 11pt Consolas, monospace; white-space: pre-wrap; break-inside: avoid; }
code { font-family: Consolas, monospace; font-size: .92em; background: #f3f5f7; direction: ltr; unicode-bidi: isolate; }
pre code { background: none; font-size: inherit; }
table { width: 100%; border-collapse: collapse; margin: 10px 0; }
th, td { border: 1px solid #cbd2da; padding: 5px 9px; text-align: right; vertical-align: top; }
th { background: #e8f2ec; }
tr { break-inside: avoid; }
a { color: #175cd3; }
"""

def inline(text):
    codes = []
    def keep(match):
        codes.append(html.escape(match.group(1)))
        return f"\x00{len(codes) - 1}\x00"
    text = re.sub(r"`([^`]+)`", keep, text)
    text = html.escape(text, quote=False)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2"><bdi>\1</bdi></a>', text)
    return re.sub(r"\x00(\d+)\x00", lambda m: f"<code>{codes[int(m.group(1))]}</code>", text)

def english(text):
    """English questions need left-to-right, or the "?" lands on the wrong side."""
    return ("?" in text or " vs " in text) and not re.search(r"[\u0600-\u06FF]", text)

def convert(markdown):
    lines, out, i = markdown.splitlines(), [], 0
    while i < len(lines):
        line = lines[i]
        if line.startswith("```"):
            block = []
            i += 1
            while i < len(lines) and not lines[i].startswith("```"):
                block.append(lines[i])
                i += 1
            out.append("<pre><code>" + html.escape("\n".join(block)) + "</code></pre>")
        elif line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                if not re.fullmatch(r"[|\-: ]+", lines[i]):
                    rows.append([c.strip() for c in lines[i].strip("|").split("|")])
                i += 1
            head = "".join(f"<th>{inline(c)}</th>" for c in rows[0])
            body = "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows[1:])
            out.append(f"<table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table>")
            continue
        elif re.match(r"(- |\d+\. )", line):
            tag = "ul" if line.startswith("- ") else "ol"
            start = "" if tag == "ul" else f' start="{line.split(".")[0]}"'
            items = []
            while i < len(lines) and re.match(r"(- |\d+\. )", lines[i]):
                items.append("<li>" + inline(re.sub(r"^(- |\d+\. )", "", lines[i])) + "</li>")
                i += 1
            if all(english(re.sub("<[^>]+>", "", item)) for item in items):
                start += ' dir="ltr"'
            out.append(f"<{tag}{start}>{''.join(items)}</{tag}>")
            continue
        elif line.startswith("#"):
            level = len(line) - len(line.lstrip("#"))
            title = line[level:].strip()
            ltr = ' dir="ltr"' if english(title) else ""
            out.append(f"<h{level}{ltr}>{inline(title)}</h{level}>")
        elif line.strip():
            out.append(f"<p>{inline(line)}</p>")
        i += 1
    return "\n".join(out)

def build(source, target):
    page = (f'<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>{source.stem}</title>'
            f"<style>{CSS}</style></head><body>{convert(source.read_text(encoding='utf-8'))}</body></html>")
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        html_file = pathlib.Path(tmp) / f"{source.stem}.html"
        html_file.write_text(page, encoding="utf-8")
        target.unlink(missing_ok=True)
        subprocess.run([EDGE, "--headless", "--disable-gpu", f"--user-data-dir={tmp}/profile",
                        "--no-pdf-header-footer", f"--print-to-pdf={target}", html_file.as_uri()],
                       check=True, capture_output=True, timeout=90)
    if not target.exists():
        sys.exit(f"Edge did not create {target}")
    print(target, target.stat().st_size, "bytes")

session = pathlib.Path(sys.argv[1]).resolve()
for name, folder in [("guide", "Instructor"), ("student-notes", "."), ("homework", ".")]:
    src = session / ("Instructor" if name == "guide" else "source") / f"{name}.md"
    build(src, session / folder / f"{name}.pdf")
