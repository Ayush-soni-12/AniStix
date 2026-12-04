"""Assemble clean Light Kira rig-v2 layers from local PNG/JPG sources.

Outputs gitignored PNG layers under prototypes/light-local/rig-v2/:
- torso-idle.png, torso-writing.png
- head-base.png, head-master.png, hair-top.png
- arm-right-pen.png, arm-left-book.png
- eyes-{calm,angry,shock,blink}.png
- mouth-{smirk,tense,laugh}.png
- preview-composite.png, preview-writing.png (visual verification checks)
"""

from collections import deque
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
LIGHT_LOCAL = ROOT / "prototypes" / "light-local"
RIG_V2 = LIGHT_LOCAL / "rig-v2"
SOURCES_DIR = LIGHT_LOCAL / "sources"


def make_vertical_mask(
    size: tuple[int, int],
    y_start: int,
    y_end: int,
    feather_top: int = 0,
    feather_bottom: int = 0,
) -> Image.Image:
    w, h = size
    mask = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask)
    draw.rectangle([0, y_start, w, y_end], fill=255)
    for i in range(feather_top):
        y = y_start + i
        if 0 <= y < h:
            draw.line([0, y, w, y], fill=int(255 * (i + 1) / (feather_top + 1)))
    for i in range(feather_bottom):
        y = y_end - i
        if 0 <= y < h:
            draw.line([0, y, w, y], fill=int(255 * (i + 1) / (feather_bottom + 1)))
    return mask


def apply_mask(img: Image.Image, mask: Image.Image) -> Image.Image:
    r, g, b, a = img.split()
    new_a = Image.composite(a, Image.new("L", img.size, 0), mask)
    return Image.merge("RGBA", (r, g, b, new_a))


def extract_connected_component(
    img: Image.Image, seed: tuple[int, int], alpha_threshold: int = 10
) -> Image.Image:
    """Flood-fill connected non-transparent pixels from seed point."""
    w, h = img.size
    a = img.split()[3].load()
    visited = Image.new("L", (w, h), 0)
    v_px = visited.load()

    if a[seed[0], seed[1]] <= alpha_threshold:
        raise ValueError(f"Seed {seed} is transparent")

    q = deque([seed])
    v_px[seed[0], seed[1]] = 255
    while q:
        x, y = q.popleft()
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h and v_px[nx, ny] == 0:
                if a[nx, ny] > alpha_threshold:
                    v_px[nx, ny] = 255
                    q.append((nx, ny))
    return apply_mask(img, visited)


def key_out_skin(
    crop_img: Image.Image,
    skin_rgb: tuple[int, int, int] = (243, 204, 171),
    low_dist: float = 22.0,
    high_dist: float = 48.0,
) -> Image.Image:
    out = crop_img.convert("RGBA").copy()
    px = out.load()
    sr, sg, sb = skin_rgb
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            dist = math.sqrt((r - sr) ** 2 + (g - sg) ** 2 + (b - sb) ** 2)
            if dist <= low_dist:
                px[x, y] = (r, g, b, 0)
            elif dist < high_dist:
                t = (dist - low_dist) / (high_dist - low_dist)
                px[x, y] = (r, g, b, int(a * t))
    return out


def place_sprite_centered(
    sprite: Image.Image,
    canvas_size: tuple[int, int],
    target_center: tuple[int, int],
    target_width: int,
) -> Image.Image:
    bbox = sprite.getbbox()
    if not bbox:
        return Image.new("RGBA", canvas_size, (0, 0, 0, 0))
    trimmed = sprite.crop(bbox)
    scale = target_width / trimmed.width
    new_w = max(1, round(trimmed.width * scale))
    new_h = max(1, round(trimmed.height * scale))
    resized = trimmed.resize((new_w, new_h), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
    x = round(target_center[0] - new_w / 2)
    y = round(target_center[1] - new_h / 2)
    canvas.paste(resized, (x, y), resized)
    return canvas


def remove_black_bg(img: Image.Image, thresh: int = 24) -> Image.Image:
    """Border flood-fill pure black studio background without eating dark notebook/hair interior."""
    rgba = img.convert("RGBA").copy()
    w, h = rgba.size
    px = rgba.load()
    vis = set()
    q: deque[tuple[int, int]] = deque()
    for x in range(w):
        q.append((x, 0))
        q.append((x, h - 1))
    for y in range(h):
        q.append((0, y))
        q.append((w - 1, y))
    while q:
        cx, cy = q.popleft()
        if (cx, cy) in vis:
            continue
        vis.add((cx, cy))
        r, g, b, _ = px[cx, cy]
        if max(r, g, b) <= thresh:
            px[cx, cy] = (r, g, b, 0)
            for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in vis:
                    q.append((nx, ny))
    return rgba


def main() -> None:
    RIG_V2.mkdir(parents=True, exist_ok=True)
    for obsolete in ("brows-calm.png", "brows-angry.png", "torso-armless.png"):
        p = RIG_V2 / obsolete
        if p.exists():
            p.unlink()

    master = Image.open(SOURCES_DIR / "master.png").convert("RGBA")
    blank = Image.open(SOURCES_DIR / "blank.png").convert("RGBA")
    sheet = Image.open(SOURCES_DIR / "sheet.png").convert("RGBA")
    writing_raw = remove_black_bg(Image.open(SOURCES_DIR / "writing-raw.jpg"), thresh=24)
    size = blank.size

    # Align writing-raw cleanly to blank.png torso (width 265, collar red_top y=226, center x=250)
    writing_aligned = Image.new("RGBA", size, (0, 0, 0, 0))
    writing_aligned.paste(writing_raw.resize((490, 490), Image.Resampling.LANCZOS), (12, 20))

    # 1. Head layers: head-base starts at y=108 so hair-top crown NEVER shows double in background!
    head_mask = make_vertical_mask(size, 108, 224, feather_top=8, feather_bottom=8)
    head_base = apply_mask(blank, head_mask)
    head_base.save(RIG_V2 / "head-base.png")
    apply_mask(master, head_mask).save(RIG_V2 / "head-master.png")

    hair_mask = make_vertical_mask(size, 0, 128, feather_bottom=12)
    apply_mask(blank, hair_mask).save(RIG_V2 / "hair-top.png")

    # 2. Torso idle (full resting suit + arms)
    torso_mask = make_vertical_mask(size, 198, 500, feather_top=6)
    torso_idle = apply_mask(blank, torso_mask)
    torso_idle.save(RIG_V2 / "torso-idle.png")

    # 3. Torso writing + matched forearm/book layers built directly from writing-raw.jpg
    keep_torso_mask = Image.new("L", size, 0)
    ImageDraw.Draw(keep_torso_mask).polygon(
        [
            (104, 204),
            (396, 204),
            (396, 496),
            (164, 496),
            (164, 342),
            (104, 330),
        ],
        fill=255,
    )

    # Tight pen-arm polygon (viewer left elbow -> forearm -> cuff -> hand -> narrow 9px diagonal pen barrel)
    pen_poly = [
        (84, 306),
        (166, 326),
        (196, 336),
        (214, 314),
        (218, 285),
        (226, 281),
        (246, 300),
        (274, 328),
        (283, 340),
        (275, 348),
        (262, 344),
        (222, 356),
        (196, 396),
        (164, 434),
        (84, 434),
    ]

    # Tight Death Note + holding hand + white cuff polygon (keeps right blazer sleeve intact on torso-writing)
    book_poly = [
        (226, 358),
        (282, 342),
        (328, 332),
        (328, 412),
        (310, 442),
        (272, 452),
        (216, 444),
        (202, 424),
        (202, 400),
        (218, 386),
    ]

    # Build torso-writing.png purely from writing_aligned (zero color mismatch from blank.png!)
    # Replace pixels hidden behind the moving pen-hand & notebook using clean chest strip cloned from y=268..278 above
    # and clean waist/tie strip from y=462..474 below, keeping writing_aligned blazer/lapels 100% seamless.
    torso_w = apply_mask(writing_aligned, keep_torso_mask)
    tw_px = torso_w.load()
    wa_px = writing_aligned.load()

    # Mask of center zone covered by pen hand / pen / notebook on torso-writing (strictly inset slightly inside silhouettes)
    erase_mask = Image.new("L", size, 0)
    ed = ImageDraw.Draw(erase_mask)
    ed.polygon(
        [(182, 342), (206, 310), (218, 284), (242, 296), (282, 336), (274, 354), (218, 358), (186, 428), (166, 428)],
        fill=255,
    )
    ed.polygon(
        [(224, 358), (324, 334), (324, 410), (306, 440), (272, 456), (212, 442), (200, 422), (200, 400), (218, 386)],
        fill=255,
    )
    em_px = erase_mask.load()
    for py in range(282, 460):
        src_y = 272 if py < 365 else 468
        for px_i in range(165, 330):
            if em_px[px_i, py] > 128:
                sr, sg, sb, sa = wa_px[px_i, src_y]
                if sa > 20:
                    tw_px[px_i, py] = (sr, sg, sb, sa)
                else:
                    tw_px[px_i, py] = (116, 82, 58, 255)
    torso_w = apply_mask(torso_w, make_vertical_mask(size, 204, 500, feather_top=6))
    torso_w.save(RIG_V2 / "torso-writing.png")

    # Separate pen arm + key out tiny white shirt / red tie wedge right next to diagonal pen (x=220..290, y=278..346)
    pen_arm_mask = Image.new("L", size, 0)
    ImageDraw.Draw(pen_arm_mask).polygon(pen_poly, fill=255)
    pen_arm = apply_mask(writing_aligned, pen_arm_mask.filter(ImageFilter.GaussianBlur(0.8)))
    pen_px = pen_arm.load()
    for py in range(278, 346):
        for px_i in range(220, 290):
            r, g, b, a = pen_px[px_i, py]
            if a == 0:
                continue
            is_white_shirt = min(r, g, b) > 155 and (max(r, g, b) - min(r, g, b)) < 26
            is_red_tie = (r - g) > 30 and (r - b) > 30 and g < 96
            if is_white_shirt or is_red_tie:
                pen_px[px_i, py] = (r, g, b, 0)
    pen_arm.save(RIG_V2 / "arm-right-pen.png")

    # Separate clean Death Note + holding hand + white cuff
    book_arm_mask = Image.new("L", size, 0)
    ImageDraw.Draw(book_arm_mask).polygon(book_poly, fill=255)
    book_arm = apply_mask(writing_aligned, book_arm_mask.filter(ImageFilter.GaussianBlur(0.8)))
    book_arm.save(RIG_V2 / "arm-left-book.png")

    # 4. Mutually exclusive Eye sets (no separate brows overlay that causes double brows!)
    eye_boxes = {
        "eyes-calm": ((4, 52, 172, 118), 102, (250, 130)),
        "eyes-shock": ((172, 52, 328, 118), 102, (250, 130)),
        "eyes-blink": ((328, 52, 496, 118), 102, (250, 130)),
        "eyes-angry": ((268, 380, 476, 460), 104, (250, 128)),
    }
    for name, (box, target_w, center) in eye_boxes.items():
        spr = key_out_skin(sheet.crop(box), low_dist=28, high_dist=54)
        placed = place_sprite_centered(spr, size, center, target_width=target_w)
        placed.save(RIG_V2 / f"{name}.png")

    mouth_boxes = {
        "mouth-smirk": (14, 195, 164, 328),
        "mouth-tense": (174, 195, 325, 328),
        "mouth-laugh": (335, 190, 487, 332),
    }
    for name, box in mouth_boxes.items():
        raw_m = sheet.crop(box)
        trim_h = round(raw_m.height * 0.76)
        spr = key_out_skin(raw_m.crop((0, 0, raw_m.width, trim_h)), low_dist=22, high_dist=46)
        placed = place_sprite_centered(spr, size, (251, 163), target_width=72)
        placed.save(RIG_V2 / f"{name}.png")

    # 5. Composite verification (both Idle and Writing)
    comp_idle = Image.new("RGBA", size, (0, 0, 0, 0))
    for layer_file in [
        "torso-idle.png",
        "head-base.png",
        "eyes-calm.png",
        "mouth-smirk.png",
        "hair-top.png",
    ]:
        comp_idle.alpha_composite(Image.open(RIG_V2 / layer_file).convert("RGBA"))
    comp_idle.save(RIG_V2 / "preview-composite.png")

    comp_writing = Image.new("RGBA", size, (0, 0, 0, 0))
    for layer_file in [
        "torso-writing.png",
        "head-base.png",
        "eyes-calm.png",
        "mouth-smirk.png",
        "hair-top.png",
        "arm-left-book.png",
        "arm-right-pen.png",
    ]:
        comp_writing.alpha_composite(Image.open(RIG_V2 / layer_file).convert("RGBA"))
    comp_writing.save(RIG_V2 / "preview-writing.png")

    print("Rebuilt rig-v2 layers cleanly in", RIG_V2)


if __name__ == "__main__":
    main()
