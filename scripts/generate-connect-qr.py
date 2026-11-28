"""Régénère les fichiers QR imprimables : pip install 'qrcode[pil]'."""

from pathlib import Path
from xml.sax.saxutils import escape

import qrcode
from qrcode.constants import ERROR_CORRECT_H

URL = "https://www.achrafparfum.ma/connect"
OUT = Path(__file__).resolve().parents[1] / "public" / "qr"
OUT.mkdir(parents=True, exist_ok=True)

qr = qrcode.QRCode(
    version=None,
    error_correction=ERROR_CORRECT_H,
    box_size=64,
    border=4,
)
qr.add_data(URL)
qr.make(fit=True)

# Fond blanc et vert très sombre pour un contraste élevé sur papier.
png = qr.make_image(fill_color="#0b2e23", back_color="#ffffff").convert("RGB")
png.save(OUT / "achraf-parfum-connect.png", dpi=(300, 300), optimize=True)

matrix = qr.get_matrix()
size = len(matrix)
modules = "".join(
    f"M{x} {y}h1v1h-1z"
    for y, row in enumerate(matrix)
    for x, dark in enumerate(row)
    if dark
)
svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="100mm" '
    f'viewBox="0 0 {size} {size}" shape-rendering="crispEdges">\n'
    f'  <title>QR code Achraf Parfum Connect</title>\n'
    f'  <desc>{escape(URL)}</desc>\n'
    f'  <rect width="{size}" height="{size}" fill="#ffffff"/>\n'
    f'  <path fill="#0b2e23" d="{modules}"/>\n'
    f'</svg>\n'
)
(OUT / "achraf-parfum-connect.svg").write_text(svg, encoding="utf-8")

print(f"Generated {size * 64}×{size * 64} PNG and 100 mm SVG for {URL}")
