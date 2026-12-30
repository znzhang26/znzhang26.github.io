"""Render a new public/cv.pdf with PyMuPDF. The generated pages ship with the site."""
from hashlib import sha256
from pathlib import Path
import json
import pymupdf

site = Path(__file__).resolve().parents[1]
source = site / "public/cv.pdf"
out = site / "public/media/cv"
out.mkdir(exist_ok=True)
doc = pymupdf.open(source)
pages = []
for page in doc:
    width, height = page.rect.width, page.rect.height
    name = f"page-{page.number + 1}.svg"
    (out / name).write_text(page.get_svg_image(text_as_path=True), encoding="utf-8")
    # Keep text selectable without relying on a particular set of installed fonts.
    lines = []
    for block in page.get_text("dict")["blocks"]:
        for line in block.get("lines", []):
            for span in line["spans"]:
                if "FontAwesome" in span["font"] or not span["text"].strip():
                    continue
                x, y = span["origin"]
                lines.append(dict(x=round(x, 2), y=round(y, 2), size=round(span["size"], 2),
                                  length=round(span["bbox"][2]-x, 2), text=span["text"]))
    links = []
    words = page.get_text("words")
    for item in page.get_links():
        rect = item["from"]
        uri = item.get("uri", "")
        if item.get("page", -1) >= 0:
            uri = "#cv-" + item.get("nameddest", "page-" + str(item["page"] + 1))
        elif not uri.startswith(("https://", "http://", "mailto:")):
            continue
        label = " ".join(w[4] for w in words if
                         pymupdf.Point((w[0]+w[2])/2, (w[1]+w[3])/2) in rect)
        if item.get("nameddest"):
            label = "Go to " + item["nameddest"].split(":")[-1]
        label = "".join(ch for ch in label if not 0xe000 <= ord(ch) <= 0xf8ff).strip()
        links.append(dict(href=uri, label=label or uri, x=round(rect.x0,2), y=round(rect.y0,2),
                          w=round(rect.width,2), h=round(rect.height,2)))
    pages.append(dict(file=f"/media/cv/{name}", width=width, height=height,
                      lines=lines, links=links, anchors=[]))
for key, dest in doc.resolve_names().items():
    if dest.get("page", -1) >= 0 and "to" in dest:
        target = pages[dest["page"]]
        target["anchors"].append(dict(id="cv-" + key, y=round(target["height"]-dest["to"][1],2)))
for file in out.glob("page-*.svg"):
    if file.stem[5:].isdigit() and int(file.stem[5:]) > len(pages):
        file.unlink()
data = dict(digest=sha256(source.read_bytes()).hexdigest(), pages=pages)
(site / "src/data/cv.json").write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n", encoding="utf-8")
