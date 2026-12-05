"""Assemble clean Option B rig layers for Goku (Base + Super Saiyan, Idle + Power-Up).

Fixes:
- Removes mismatched Kamehameha arms; keeps only proportional Idle & Power-Up stances.
- Removes upper hair spikes from head-base/head-base-ssj so swaying hair-top/hair-ssj never shows double hair behind it.
"""

from collections import deque
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
GOKU_DIR = ROOT / "prototypes" / "goku-local"
SOURCES_DIR = GOKU_DIR / "sources"
RIG_DIR = GOKU_DIR / "rig"


def remove_outer_sticker_bg(
    img: Image.Image, neutral_min: int = 204, max_chroma: int = 24
) -> Image.Image:
    rgba = img.convert("RGBA").copy()
    w, h = rgba.size
    px = rgba.load()
    visited = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()

    def is_bg(r: int, g: int, b: int, a: int) -> bool:
        if a < 30:
            return True
        chroma = max(r, g, b) - min(r, g, b)
        return min(r, g, b) >= neutral_min and chroma <= max_chroma

    for x in range(w):
        for y in (0, h - 1):
            r, g, b, a = px[x, y]
            if is_bg(r, g, b, a):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, a = px[x, y]
            if is_bg(r, g, b, a):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))

    while q:
        x, y = q.popleft()
        px[x, y] = (0, 0, 0, 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not visited[idx]:
                    r, g, b, a = px[nx, ny]
                    if is_bg(r, g, b, a):
                        visited[idx] = 1
                        q.append((nx, ny))

    alpha = rgba.split()[3]
    eroded = alpha.filter(ImageFilter.MinFilter(3))
    e_px = eroded.load()
    for y in range(h):
        for x in range(w):
            if e_px[x, y] == 0 and px[x, y][3] > 0:
                r, g, b, _ = px[x, y]
                chroma = max(r, g, b) - min(r, g, b)
                if min(r, g, b) > 155 and chroma < 30:
                    px[x, y] = (0, 0, 0, 0)
    return rgba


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


def key_out_all_skin(crop_img: Image.Image) -> Image.Image:
    out = crop_img.convert("RGBA").copy()
    px = out.load()
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            chroma = max(r, g, b) - min(r, g, b)
            if max(r, g, b) < 92:
                continue
            if min(r, g, b) > 196 and chroma < 34:
                continue
            if r > 110 and g < 105 and b < 105 and (r - g) > 35:
                continue
            if r > 130 and r > g >= b - 10 and (r - b) > 22:
                px[x, y] = (r, g, b, 0)
            elif r > 155 and chroma > 18 and g > 115:
                px[x, y] = (r, g, b, int(a * 0.25))
    return out


def make_ssj_eyes(base_eyes: Image.Image) -> Image.Image:
    out = base_eyes.convert("RGBA").copy()
    px = out.load()
    centers = [(232, 208), (268, 208)]
    for cx, cy in centers:
        for y in range(cy - 6, cy + 7):
            for x in range(cx - 6, cx + 7):
                d2 = (x - cx) ** 2 + (y - cy) ** 2
                if 3 <= d2 <= 30:
                    r, g, b, a = px[x, y]
                    if a > 180 and max(r, g, b) < 90:
                        px[x, y] = (16, 185, 168, a)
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


def main() -> None:
    RIG_DIR.mkdir(parents=True, exist_ok=True)
    size = (500, 500)

    master_1024 = remove_outer_sticker_bg(Image.open(SOURCES_DIR / "master.png"))
    blank_1024 = remove_outer_sticker_bg(Image.open(SOURCES_DIR / "blank.png"))
    blank_ssj_1024 = remove_outer_sticker_bg(Image.open(SOURCES_DIR / "blank-ssj.png"))
    powerup_1024 = remove_outer_sticker_bg(Image.open(SOURCES_DIR / "powerup.png"))
    sheet_1024 = Image.open(SOURCES_DIR / "sheet.png").convert("RGBA")

    master = master_1024.resize(size, Image.Resampling.LANCZOS)
    blank = blank_1024.resize(size, Image.Resampling.LANCZOS)
    blank_ssj = blank_ssj_1024.resize(size, Image.Resampling.LANCZOS)
    powerup = powerup_1024.resize(size, Image.Resampling.LANCZOS)
    sheet = sheet_1024.resize(size, Image.Resampling.LANCZOS)

    # 1. Head-base starts at y=154 (face, ears, neck ONLY — upper spikes belong strictly to hair-top/hair-ssj)
    # Clamp neck bottom tightly (x=185..315 below y=235) so neck skin doesn't smudge across orange shoulders.
    head_mask_base = make_vertical_mask(size, 154, 268, feather_top=8, feather_bottom=6)
    head_poly = Image.new("L", size, 0)
    ImageDraw.Draw(head_poly).polygon(
        [(150, 154), (350, 154), (350, 232), (315, 248), (315, 272), (185, 272), (185, 248), (150, 232)],
        fill=255,
    )
    head_mask_base = Image.composite(
        head_mask_base, Image.new("L", size, 0), head_poly.filter(ImageFilter.GaussianBlur(2.0))
    )
    apply_mask(blank, head_mask_base).save(RIG_DIR / "head-base.png")
    apply_mask(master, head_mask_base).save(RIG_DIR / "head-master.png")
    apply_mask(blank_ssj, head_mask_base).save(RIG_DIR / "head-base-ssj.png")

    # Hair-top owns y=0..186 (overlaps head-base cleanly at y=154..186)
    hair_mask = make_vertical_mask(size, 0, 186, feather_bottom=14)
    apply_mask(blank, hair_mask).save(RIG_DIR / "hair-top.png")

    # SSJ hair owns y=0..224 with forehead skin keyed out so eyes show cleanly
    ssj_hair_mask = make_vertical_mask(size, 0, 224, feather_bottom=6)
    ssj_hair_raw = apply_mask(blank_ssj, ssj_hair_mask)
    ssj_px = ssj_hair_raw.load()
    for y in range(165, 226):
        for x in range(175, 325):
            r, g, b, a = ssj_px[x, y]
            if a == 0:
                continue
            is_golden_hair = r > 165 and g > 125 and (g - b) > 45
            is_dark_ink = max(r, g, b) < 88
            is_skin = r > 160 and (r - g) > 28 and (g - b) < 55
            if is_skin and not is_golden_hair and not is_dark_ink:
                ssj_px[x, y] = (r, g, b, 0)
    ssj_hair_raw.save(RIG_DIR / "hair-ssj.png")

    # 2. Torso Idle (unified chest + resting arms)
    torso_mask = make_vertical_mask(size, 254, 500, feather_top=8)
    apply_mask(blank, torso_mask).save(RIG_DIR / "torso-idle.png")

    # 3. Wide Power-Up Torso & Separated Power-Up Arms (zero double shoulders, zero fists on torso)
    pu_shifted = Image.new("RGBA", size, (0, 0, 0, 0))
    pu_shifted.paste(powerup, (0, 5))
    pu_torso_poly = [
        (114, 248),
        (386, 248),
        (380, 280),
        (356, 355),
        (338, 415),
        (334, 498),
        (166, 498),
        (162, 415),
        (144, 355),
        (120, 280),
    ]
    pu_torso_mask = Image.new("L", size, 0)
    ImageDraw.Draw(pu_torso_mask).polygon(pu_torso_poly, fill=255)
    pu_torso_mask = Image.composite(
        pu_torso_mask.filter(ImageFilter.GaussianBlur(1.0)),
        Image.new("L", size, 0),
        make_vertical_mask(size, 250, 500, feather_top=6),
    )
    apply_mask(pu_shifted, pu_torso_mask).save(RIG_DIR / "torso-powerup.png")

    pu_arm_r_mask = Image.new("L", size, 0)
    ImageDraw.Draw(pu_arm_r_mask).polygon(
        [(0, 250), (124, 250), (146, 355), (166, 415), (168, 500), (0, 500)],
        fill=255,
    )
    apply_mask(pu_shifted, pu_arm_r_mask.filter(ImageFilter.GaussianBlur(0.8))).save(
        RIG_DIR / "arm-right-powerup.png"
    )

    pu_arm_l_mask = Image.new("L", size, 0)
    ImageDraw.Draw(pu_arm_l_mask).polygon(
        [(376, 250), (500, 250), (500, 500), (332, 500), (334, 415), (354, 355)],
        fill=255,
    )
    apply_mask(pu_shifted, pu_arm_l_mask.filter(ImageFilter.GaussianBlur(0.8))).save(
        RIG_DIR / "arm-left-powerup.png"
    )

    # 4. Expression sprites
    eye_boxes = {
        "eyes-calm": ((8, 42, 174, 146), 108, (249, 200)),
        "eyes-glare": ((176, 42, 326, 146), 106, (249, 202)),
        "eyes-closed": ((328, 42, 492, 146), 106, (249, 198)),
        "eyes-angry": ((18, 355, 240, 475), 110, (249, 202)),
        "eyes-wide": ((265, 355, 480, 475), 106, (249, 200)),
    }
    for name, (box, tw, center) in eye_boxes.items():
        raw_e = remove_outer_sticker_bg(sheet.crop(box), neutral_min=228, max_chroma=20)
        spr = key_out_all_skin(raw_e)
        placed = place_sprite_centered(spr, size, center, target_width=tw)
        placed.save(RIG_DIR / f"{name}.png")

    make_ssj_eyes(Image.open(RIG_DIR / "eyes-angry.png")).save(RIG_DIR / "eyes-ssj.png")

    mouth_boxes = {
        "mouth-grin": ((14, 196, 172, 342), 62, (250, 232)),
        "mouth-grit": ((178, 196, 325, 342), 64, (250, 233)),
        "mouth-smirk": ((334, 196, 486, 342), 46, (250, 230)),
    }
    for name, (box, tw, center) in mouth_boxes.items():
        raw_m = remove_outer_sticker_bg(sheet.crop(box), neutral_min=228, max_chroma=20)
        trim_h = round(raw_m.height * 0.78)
        spr = key_out_all_skin(raw_m.crop((0, 0, raw_m.width, trim_h)))
        placed = place_sprite_centered(spr, size, center, target_width=tw)
        placed.save(RIG_DIR / f"{name}.png")

    comp_ssj = Image.new("RGBA", size, (0, 0, 0, 0))
    for layer in [
        "torso-powerup.png",
        "arm-right-powerup.png",
        "arm-left-powerup.png",
        "head-base-ssj.png",
        "eyes-ssj.png",
        "mouth-grit.png",
        "hair-ssj.png",
    ]:
        comp_ssj.alpha_composite(Image.open(RIG_DIR / layer).convert("RGBA"))
    comp_ssj.save(RIG_DIR / "preview-ssj-powerup.png")

    print("Cleaned Goku rig layers in", RIG_DIR)


if __name__ == "__main__":
    main()
