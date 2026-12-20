"""Crop, grade, and debrand AI IP camera product photos for the portfolio.

Writes only to lowercase web filenames. Never overwrites source-* originals.
"""

from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "images" / "projects" / "ai-ip-camera"


def load_bgr(path: Path) -> np.ndarray:
    image = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if image is None:
        raise FileNotFoundError(path)
    return image


def ensure_source_exterior() -> Path:
    """Preserve the original phone photo under a safe name."""
    safe = SRC / "source-exterior.jpg"
    opt = SRC / "OPT1.jpg"
    if safe.exists() and safe.stat().st_size > 1_000_000:
        return safe
    if not opt.exists():
        raise FileNotFoundError("OPT1.jpg missing; cannot rebuild exterior source")
    bgr = load_bgr(opt)
    cv2.imwrite(str(safe), bgr, [int(cv2.IMWRITE_JPEG_QUALITY), 95])
    return safe


def subject_box_exterior(bgr: np.ndarray) -> tuple[int, int, int, int]:
    h, w = bgr.shape[:2]
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    edges = cv2.Canny(gray, 35, 110)
    edges[int(h * 0.70) :, :] = 0
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (27, 27))
    mask = cv2.dilate(edges, kernel, iterations=2)
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel, iterations=3)
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return 0, 0, w, int(h * 0.55)
    x, y, bw, bh = cv2.boundingRect(max(contours, key=cv2.contourArea))
    pad = 48
    x0 = max(0, x - pad)
    y0 = max(0, y - pad)
    x1 = min(w, x + bw + pad + 60)
    y1 = min(h, y + bh + pad)
    return x0, y0, x1, y1


def crop_to_aspect(
    bgr: np.ndarray,
    box: tuple[int, int, int, int],
    aspect: float,
) -> np.ndarray:
    x0, y0, x1, y1 = box
    h, w = bgr.shape[:2]
    box_w = x1 - x0
    box_h = y1 - y0
    cx = (x0 + x1) / 2
    cy = (y0 + y1) / 2

    # Fit a window of the requested aspect that fully covers the subject box.
    if box_w / max(box_h, 1) > aspect:
        win_w = box_w
        win_h = win_w / aspect
    else:
        win_h = box_h
        win_w = win_h * aspect

    # Bias slightly upward so dome tops are not clipped.
    cy = cy - win_h * 0.04

    nx0 = int(round(cx - win_w / 2))
    ny0 = int(round(cy - win_h / 2))
    nx1 = int(round(cx + win_w / 2))
    ny1 = int(round(cy + win_h / 2))

    if nx0 < 0:
        nx1 -= nx0
        nx0 = 0
    if ny0 < 0:
        ny1 -= ny0
        ny0 = 0
    if nx1 > w:
        nx0 -= nx1 - w
        nx1 = w
    if ny1 > h:
        ny0 -= ny1 - h
        ny1 = h

    nx0 = max(0, nx0)
    ny0 = max(0, ny0)
    return bgr[ny0:ny1, nx0:nx1]


def neutralize_branding(bgr: np.ndarray) -> tuple[np.ndarray, list[str]]:
    notes: list[str] = []
    out = bgr.copy()
    h, w = out.shape[:2]
    hsv = cv2.cvtColor(out, cv2.COLOR_BGR2HSV)

    red1 = cv2.inRange(hsv, (0, 90, 70), (12, 255, 255))
    red2 = cv2.inRange(hsv, (165, 90, 70), (180, 255, 255))
    red = cv2.bitwise_or(red1, red2)
    red = cv2.morphologyEx(
        red,
        cv2.MORPH_CLOSE,
        cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)),
        iterations=2,
    )
    contours, _ = cv2.findContours(red, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    for contour in contours:
        area = cv2.contourArea(contour)
        if area < 140 or area > h * w * 0.08:
            continue
        x, y, bw, bh = cv2.boundingRect(contour)
        if bw / max(bh, 1) < 1.15 and area < 900:
            continue
        pad = 8
        x0, y0 = max(0, x - pad), max(0, y - pad)
        x1, y1 = min(w, x + bw + pad), min(h, y + bh + pad)
        roi = out[y0:y1, x0:x1]
        blurred = cv2.GaussianBlur(roi, (0, 0), 14)
        out[y0:y1, x0:x1] = (blurred.astype(np.float32) * 0.5).astype(np.uint8)
        notes.append(f"neutralized red badge-like region ({x0},{y0})-({x1},{y1})")

    # Soften printed cable text that can include OEM marks.
    gray = cv2.cvtColor(out, cv2.COLOR_BGR2GRAY)
    # Cable is usually bright white rubber with dark print.
    whiteish = cv2.inRange(
        hsv,
        (0, 0, 180),
        (180, 60, 255),
    )
    dark_print = cv2.inRange(gray, 0, 120)
    cable_text = cv2.bitwise_and(whiteish, dark_print)
    cable_text = cv2.morphologyEx(
        cable_text,
        cv2.MORPH_CLOSE,
        cv2.getStructuringElement(cv2.MORPH_RECT, (11, 3)),
        iterations=1,
    )
    contours, _ = cv2.findContours(cable_text, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    for contour in contours:
        x, y, bw, bh = cv2.boundingRect(contour)
        if bw < 35 or bh > 40 or bw * bh < 250:
            continue
        # Prefer right side where the cable exits in these photos.
        if x < int(w * 0.45):
            continue
        roi = out[y : y + bh, x : x + bw]
        mean = roi.mean(axis=(0, 1))
        out[y : y + bh, x : x + bw] = mean.astype(np.uint8)
        notes.append(f"cleared cable print at ({x},{y})")

    return out, notes


def grade_for_site(bgr: np.ndarray) -> np.ndarray:
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    pil = Image.fromarray(rgb)
    pil = ImageEnhance.Contrast(pil).enhance(1.2)
    pil = ImageEnhance.Color(pil).enhance(1.1)
    pil = ImageEnhance.Sharpness(pil).enhance(1.3)
    pil = ImageEnhance.Brightness(pil).enhance(0.97)
    pil = pil.filter(ImageFilter.UnsharpMask(radius=1.5, percent=125, threshold=2))

    arr = np.asarray(pil).astype(np.float32)
    arr[:, :, 0] *= 0.93
    arr[:, :, 1] *= 0.98
    arr[:, :, 2] *= 1.07
    arr = np.clip(arr, 0, 255)

    h, w = arr.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    cy, cx = (h - 1) / 2.0, (w - 1) / 2.0
    norm = np.sqrt(((yy - cy) / cy) ** 2 + ((xx - cx) / cx) ** 2)
    vignette = 1 - np.clip((norm - 0.5) / 1.0, 0, 1) * 0.26
    arr *= vignette[..., None]
    out = np.clip(arr, 0, 255).astype(np.uint8)
    return cv2.cvtColor(out, cv2.COLOR_RGB2BGR)


def resize_max(bgr: np.ndarray, max_side: int = 1800) -> np.ndarray:
    h, w = bgr.shape[:2]
    scale = max_side / max(h, w)
    if scale >= 1:
        return bgr
    return cv2.resize(
        bgr,
        (int(w * scale), int(h * scale)),
        interpolation=cv2.INTER_AREA,
    )


def save_jpeg(bgr: np.ndarray, path: Path, quality: int = 88) -> None:
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    Image.fromarray(rgb).save(path, format="JPEG", quality=quality, optimize=True)


def export(bgr: np.ndarray, name: str, notes: list[str]) -> None:
    graded = grade_for_site(bgr)
    graded = resize_max(graded, 1800)
    dest = SRC / name
    save_jpeg(graded, dest)
    print(f"-> {name} {graded.shape[1]}x{graded.shape[0]}")
    if notes:
        for note in notes:
            print(f"   {note}")
    else:
        print("   no Honeywell-like regions flagged")


def main() -> None:
    source = ensure_source_exterior()
    exterior = load_bgr(source)
    box = subject_box_exterior(exterior)
    print("subject box", box)

    hero = crop_to_aspect(exterior, box, aspect=16 / 10)
    hero, notes = neutralize_branding(hero)
    export(hero, "hero.jpg", notes)

    # Secondary tighter crop around the lens face.
    x0, y0, x1, y1 = box
    cx = (x0 + x1) // 2
    cy = (y0 + y1) // 2 - int((y1 - y0) * 0.05)
    side = int(min(x1 - x0, y1 - y0) * 0.72)
    dx0 = max(0, cx - side // 2)
    dy0 = max(0, cy - side // 2)
    detail = exterior[dy0 : dy0 + side, dx0 : dx0 + side]
    detail, detail_notes = neutralize_branding(detail)
    export(detail, "detail-1.jpg", detail_notes)

    # Leave a placeholder note if internals source is missing.
    internals = SRC / "source-internals.jpg"
    if not internals.exists():
        print(
            "NOTE: source-internals.jpg missing. "
            "Re-upload the board/open-unit photo as source-internals.jpg "
            "(avoid Hero.jpg casing collision on Windows)."
        )


if __name__ == "__main__":
    main()
