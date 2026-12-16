#!/usr/bin/env python3
"""Ridimensiona automaticamente le foto reali (progetti, studio, portfolio)
inserite in img/ per mantenerle leggere e veloci sul web.

Uso:
  python3 scripts/ottimizza_foto.py
  python3 scripts/ottimizza_foto.py --dry-run

Le immagini vengono sovrascritte in img/: fai una copia prima di lanciare lo script.
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "img"
RASTER_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
MAX_WIDTH = 1600

try:
    from PIL import Image, ImageOps  # type: ignore

    HAS_PIL = True
except ImportError:
    HAS_PIL = False

HAS_SIPS = shutil.which("sips") is not None


def optimize_image(path: Path) -> bool:
    """Ridimensiona la foto. Restituisce False se non e' stato possibile."""
    if HAS_PIL:
        with Image.open(path) as img:
            img = ImageOps.exif_transpose(img)
            w, h = img.size
            if w > MAX_WIDTH:
                new_h = max(1, round(h * (MAX_WIDTH / w)))
                img = img.resize((MAX_WIDTH, new_h), Image.Resampling.LANCZOS)
            save_kwargs = {"optimize": True}
            if path.suffix.lower() in {".jpg", ".jpeg"}:
                if img.mode in ("RGBA", "P"):
                    img = img.convert("RGB")
                save_kwargs["quality"] = 84
            img.save(path, **save_kwargs)
        return True

    if HAS_SIPS:
        esito = subprocess.run(
            ["sips", "--resampleWidth", str(MAX_WIDTH), str(path)],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            check=False,
        )
        return esito.returncode == 0

    return False


def main() -> int:
    parser = argparse.ArgumentParser(description="Ottimizza le foto raster in img/")
    parser.add_argument("--dry-run", action="store_true", help="Mostra i file trovati senza modificarli")
    args = parser.parse_args()

    if not IMG_DIR.exists():
        print("Cartella img/ non trovata.")
        return 0

    files = sorted(
        p for p in IMG_DIR.rglob("*") if p.is_file() and p.suffix.lower() in RASTER_EXTS and not p.name.startswith(".")
    )
    if not files:
        print("Nessuna foto raster (.jpg, .png, .webp) trovata in img/.")
        return 0

    backend = "Pillow" if HAS_PIL else ("sips (macOS)" if HAS_SIPS else "nessun ridimensionamento disponibile (installa Pillow)")
    print(f"Modalità immagini: {backend}")
    if not HAS_PIL and not HAS_SIPS:
        print("Attenzione: nessuna foto verra' ridimensionata, quindi nessuna sara' piu' leggera. Installa Pillow.")

    for f in files:
        rel = f.relative_to(ROOT)
        if args.dry_run:
            print(f"[dry-run] {rel}")
        else:
            if optimize_image(f):
                print(f"Ottimizzata: {rel}")
            else:
                print(f"Non modificata, nessun ridimensionamento disponibile: {rel}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
