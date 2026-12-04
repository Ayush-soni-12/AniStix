"""Build clean modular Ryomen Sukuna rig layers + Bloody Battle mode layers.

Outputs gitignored PNG layers under prototypes/sukuna-local/rig/:
- Standard stances (aligned 1:1 with blank.png):
  - head-base.png, head-master.png, hair-top.png
  - torso-idle.png, torso-domain.png, hands-domain.png
  - torso-slash.png, arm-right-claw.png
  - torso-throne.png, arm-right-throne.png
  - eyes-{calm,manic,blink}.png, mouth-{smirk,laugh,grit}.png
- Bloody battle demon-cut layers (aligned 1:1 with sukuna-battle.png):
  - battle-body.png, battle-hair.png, battle-arm-claw.png, battle-demon.png
  - battle-eyes-open.png, battle-eyes-blink.png, battle-mouth-grin.png
  - blood-screen-fx.png
- Verification composites:
  - preview-idle.png, preview-domain.png, preview-slash.png, preview-throne.png, preview-battle.png
"""

from collections import deque
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SUKUNA_LOCAL = ROOT / "prototypes" / "sukuna-local"
SOURCES = SUKUNA_LOCAL / "sources"
RIG = SUKUNA_LOCAL / "rig"


def remove_white_bg_floodfill(img: Image.Image, thresh: int = 240) -> Image.Image:
    """Flood-fill outer white studio background to transparent while preserving interior white kimono."""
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
        if min(r, g, b) >= thresh and (max(r, g, b) - min(r, g, b)) <= 22:
            px[cx, cy] = (r, g, b, 0)
            for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in vis:
                    q.append((nx, ny))
    return rgba


def remove_all_pure_white(img: Image.Image, thresh: int = 232) -> Image.Image:
    """Remove all neutral white pixels (ideal for isolated blood-splatter VFX overlays)."""
    rgba = img.convert("RGBA").copy()
    px = rgba.load()
    for y in range(rgba.height):
        for x in range(rgba.width):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            if min(r, g, b) >= thresh and (max(r, g, b) - min(r, g, b)) <= 18:
                px[x, y] = (r, g, b, 0)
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


def key_out_skin(
    crop_img: Image.Image,
    skin_rgb: tuple[int, int, int] = (243, 197, 173),
    low_dist: float = 26.0,
    high_dist: float = 52.0,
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


def place_sprite_scaled(
    sprite: Image.Image,
    canvas_size: tuple[int, int],
    scale: float,
    target_center: tuple[int, int],
) -> Image.Image:
    bbox = sprite.getbbox()
    if not bbox:
        return Image.new("RGBA", canvas_size, (0, 0, 0, 0))
    trimmed = sprite.crop(bbox)
    new_w = max(1, round(trimmed.width * scale))
    new_h = max(1, round(trimmed.height * scale))
    resized = trimmed.resize((new_w, new_h), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
    x = round(target_center[0] - new_w / 2)
    y = round(target_center[1] - new_h / 2)
    canvas.paste(resized, (x, y), resized)
    return canvas


def extract_diff_layer(
    fg: Image.Image,
    bg: Image.Image,
    box: tuple[int, int, int, int],
    diff_thresh: int = 48,
    blur_alpha: float = 0.6,
) -> Image.Image:
    """Extract crisp sprite pixels inside box where fg differs noticeably from blank bg."""
    w, h = fg.size
    mask = Image.new("L", (w, h), 0)
    fp, bp, mp = fg.load(), bg.load(), mask.load()
    x0, y0, x1, y1 = box
    for y in range(y0, y1):
        for x in range(x0, x1):
            d = sum(abs(fp[x, y][c] - bp[x, y][c]) for c in range(3))
            if d > diff_thresh:
                mp[x, y] = 255
    mask = mask.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(blur_alpha))
    return apply_mask(fg, mask)


def main() -> None:
    RIG.mkdir(parents=True, exist_ok=True)
    size = (500, 500)

    def load_clean(name: str) -> Image.Image:
        return remove_white_bg_floodfill(Image.open(SOURCES / name)).resize(
            size, Image.Resampling.LANCZOS
        )

    master = load_clean("master.png")
    blank = load_clean("blank.png")
    domain = load_clean("domain.png")
    slash = load_clean("slash.png")
    throne = load_clean("throne.png")
    battle_full = load_clean("sukuna-battle.png")
    battle_blank = load_clean("sukuna-battle-blank.png")
    sheet = Image.open(SOURCES / "sheet.png").convert("RGBA")

    # ------------------------------------------------------------------
    # 1. STANDARD RIG HEAD + SEPARATE HAIR CROWN (ZERO DOUBLE HAIR!)
    # Pink hair sits above y=48 in center and spikes out at x<196 / x>304 for y=44..72.
    # Clamping head-base inside x=196..304 above y=74 removes all side pink tips cleanly.
    # ------------------------------------------------------------------
    head_vert = make_vertical_mask(size, 44, 186, feather_top=6, feather_bottom=8)
    head_poly = Image.new("L", size, 0)
    ImageDraw.Draw(head_poly).polygon(
        [
            (196, 42),
            (304, 42),
            (304, 72),
            (336, 80),
            (336, 188),
            (164, 188),
            (164, 80),
            (196, 72),
        ],
        fill=255,
    )
    head_mask = Image.composite(
        head_vert, Image.new("L", size, 0), head_poly.filter(ImageFilter.GaussianBlur(1.5))
    )
    apply_mask(blank, head_mask).save(RIG / "head-base.png")
    apply_mask(master, head_mask).save(RIG / "head-master.png")

    # Hair crown owns all pink hair above forehead (and side spikes above y=74 outside temples)
    hair_poly = Image.new("L", size, 0)
    ImageDraw.Draw(hair_poly).polygon(
        [
            (130, 0),
            (370, 0),
            (370, 74),
            (306, 74),
            (300, 46),
            (200, 46),
            (194, 74),
            (130, 74),
        ],
        fill=255,
    )
    # Feather bottom bangs cleanly above forehead tattoo (y=38..48 in center)
    hair_mask = hair_poly.filter(ImageFilter.GaussianBlur(1.8))
    apply_mask(blank, hair_mask).save(RIG / "hair-top.png")

    # ------------------------------------------------------------------
    # 2. STANDARD TORSOS & SEPARATED ANIMATED ARMS / HANDS
    # Backfill center behind animated hands using blank.png kimono chest so motion shows real kimono!
    # ------------------------------------------------------------------
    torso_mask = make_vertical_mask(size, 174, 500, feather_top=6)
    apply_mask(blank, torso_mask).save(RIG / "torso-idle.png")

    # 2A. Domain Seal (hands-domain + torso-domain)
    # Tight polygon strictly around clasped forearms + wrist bands + hands (zero kimono folds!)
    domain_hands_mask = Image.new("L", size, 0)
    ImageDraw.Draw(domain_hands_mask).polygon(
        [
            (236, 238),
            (264, 238),
            (282, 296),
            (314, 336),
            (300, 364),
            (250, 344),
            (200, 364),
            (186, 336),
            (218, 296),
        ],
        fill=255,
    )
    apply_mask(domain, domain_hands_mask.filter(ImageFilter.GaussianBlur(0.8))).save(
        RIG / "hands-domain.png"
    )
    # Restrict blank chest backfill strictly behind clasped center hands so outer sleeves never double!
    center_chest_mask = Image.new("L", size, 0)
    ImageDraw.Draw(center_chest_mask).polygon(
        [(188, 224), (312, 224), (312, 376), (188, 376)], fill=255
    )
    torso_domain_shell = apply_mask(
        domain,
        Image.composite(
            torso_mask,
            Image.new("L", size, 0),
            Image.eval(domain_hands_mask, lambda v: 255 - v).filter(ImageFilter.GaussianBlur(1.2)),
        ),
    )
    torso_domain = apply_mask(blank, Image.composite(torso_mask, Image.new("L", size, 0), center_chest_mask))
    torso_domain.alpha_composite(torso_domain_shell)
    torso_domain.save(RIG / "torso-domain.png")

    # 2B. Claw Slash Pose (arm-right-claw + torso-slash)
    # Cut cleanly inside right kimono sleeve cuff -> forearm -> black wrist bands -> clawed fingers (up to y=168!)
    claw_mask = Image.new("L", size, 0)
    ImageDraw.Draw(claw_mask).polygon(
        [
            (132, 224),
            (142, 174),
            (184, 170),
            (224, 198),
            (226, 246),
            (186, 298),
            (166, 336),
            (146, 344),
            (136, 316),
            (144, 274),
        ],
        fill=255,
    )
    # Key out neutral cream kimono background inside upper-left sleeve pocket behind fingers only
    claw_arm = apply_mask(slash, claw_mask.filter(ImageFilter.GaussianBlur(0.7)))
    ca_px = claw_arm.load()
    for py in range(170, 290):
        for px_i in range(130, 228):
            r, g, b, a = ca_px[px_i, py]
            if a == 0:
                continue
            is_cream_cloth = min(r, g, b) > 175 and (max(r, g, b) - min(r, g, b)) < 26
            if is_cream_cloth and px_i < 175 and py < 238:
                ca_px[px_i, py] = (r, g, b, 0)
    claw_arm.save(RIG / "arm-right-claw.png")

    slash_backfill_mask = Image.new("L", size, 0)
    ImageDraw.Draw(slash_backfill_mask).polygon([(140, 174), (242, 174), (242, 340), (140, 340)], fill=255)
    torso_slash_shell = apply_mask(
        slash,
        Image.composite(
            torso_mask,
            Image.new("L", size, 0),
            Image.eval(claw_mask, lambda v: 255 - v).filter(ImageFilter.GaussianBlur(1.2)),
        ),
    )
    torso_slash = apply_mask(blank, Image.composite(torso_mask, Image.new("L", size, 0), slash_backfill_mask))
    torso_slash.alpha_composite(torso_slash_shell)
    torso_slash.save(RIG / "torso-slash.png")

    # 2C. Throne Chin-Rest Pose (arm-right-throne + torso-throne)
    # Keep full hand knuckles touching chin (down from y=128!) & never show blank's lower wrists
    throne_arm_mask = Image.new("L", size, 0)
    ImageDraw.Draw(throne_arm_mask).polygon(
        [
            (92, 232),
            (116, 152),
            (162, 130),
            (228, 134),
            (228, 194),
            (184, 212),
            (158, 252),
            (132, 316),
            (98, 304),
        ],
        fill=255,
    )
    apply_mask(throne, throne_arm_mask.filter(ImageFilter.GaussianBlur(0.8))).save(
        RIG / "arm-right-throne.png"
    )
    throne_backfill_mask = Image.new("L", size, 0)
    ImageDraw.Draw(throne_backfill_mask).polygon([(130, 174), (240, 174), (240, 316), (130, 316)], fill=255)
    torso_throne_shell = apply_mask(
        throne,
        Image.composite(
            torso_mask,
            Image.new("L", size, 0),
            Image.eval(throne_arm_mask, lambda v: 255 - v).filter(ImageFilter.GaussianBlur(1.2)),
        ),
    )
    torso_throne = apply_mask(blank, Image.composite(torso_mask, Image.new("L", size, 0), throne_backfill_mask))
    torso_throne.alpha_composite(torso_throne_shell)
    torso_throne.save(RIG / "torso-throne.png")

    # ------------------------------------------------------------------
    # 3. EXPRESSION SPRITES FROM SHEET.PNG (PROPORTIONAL SCALING)
    # sheet.png is 1536x1024 on flat skin (243, 197, 173).
    # Keep eyes+brows+cheek-chevrons unified so ZERO double brows occur.
    # ------------------------------------------------------------------
    sw, sh = sheet.size
    eye_cells = {
        "eyes-calm": (0, 0, sw // 3, sh // 2),
        "eyes-manic": (sw // 3, 0, 2 * sw // 3, sh // 2),
        "eyes-blink": (2 * sw // 3, 0, sw, sh // 2),
    }
    eye_scale = 82.0 / 440.0  # matches master.png eye+chevron width (~82px in 500x500)
    eye_layers = {}
    for name, box in eye_cells.items():
        spr = key_out_skin(sheet.crop(box), skin_rgb=(243, 197, 173), low_dist=28, high_dist=54)
        placed = place_sprite_scaled(spr, size, eye_scale, (250, 86))
        placed.save(RIG / f"{name}.png")
        eye_layers[name] = placed

    mouth_cells = {
        "mouth-smirk": ((0, sh // 2, sw // 3, sh), (250, 121)),
        "mouth-laugh": ((sw // 3, sh // 2, 2 * sw // 3, sh), (250, 125)),
        "mouth-grit": ((2 * sw // 3, sh // 2, sw, sh), (250, 122)),
    }
    mouth_scale = 46.0 / 344.0  # keeps smirk ~46px, open laugh ~48x32 proportional
    mouth_layers = {}
    for name, (box, center) in mouth_cells.items():
        spr = key_out_skin(sheet.crop(box), skin_rgb=(243, 197, 173), low_dist=26, high_dist=50)
        placed = place_sprite_scaled(spr, size, mouth_scale, center)
        placed.save(RIG / f"{name}.png")
        mouth_layers[name] = placed

    # ------------------------------------------------------------------
    # 4. BLOODY BATTLE DEMON-SLASH LAYERS (sukuna-battle.png + sukuna-battle-blank.png)
    # ------------------------------------------------------------------
    # 4A. Extract exact battle eyes & bloody grin from pixel diff
    battle_eyes = extract_diff_layer(battle_full, battle_blank, (212, 92, 356, 168), diff_thresh=38)
    battle_eyes.save(RIG / "battle-eyes-open.png")

    battle_mouth = extract_diff_layer(battle_full, battle_blank, (210, 168, 356, 222), diff_thresh=38)
    battle_mouth.save(RIG / "battle-mouth-grin.png")

    # Build rotated blink layer aligned cleanly to tilted battle head (eye diff center ~286, 134)
    blink_crop = eye_layers["eyes-blink"].crop(eye_layers["eyes-blink"].getbbox())
    blink_rot = blink_crop.resize((88, round(88 * blink_crop.height / blink_crop.width)), Image.Resampling.LANCZOS).rotate(
        -9, expand=True, resample=Image.Resampling.BICUBIC
    )
    battle_blink = Image.new("RGBA", size, (0, 0, 0, 0))
    battle_blink.paste(blink_rot, (287 - blink_rot.width // 2, 136 - blink_rot.height // 2), blink_rot)
    battle_blink.save(RIG / "battle-eyes-blink.png")

    # 4B. Separate battle pink hair crown (including side hair tips cleanly down to y=132 outside temples!)
    b_hair_poly = Image.new("L", size, 0)
    ImageDraw.Draw(b_hair_poly).polygon(
        [(160, 0), (416, 0), (416, 134), (350, 132), (326, 86), (242, 84), (216, 126), (160, 126)],
        fill=255,
    )
    apply_mask(battle_blank, b_hair_poly.filter(ImageFilter.GaussianBlur(1.5))).save(RIG / "battle-hair.png")

    # 4C. Separate horned demon silhouette in bottom-right (for shake/slash impact)
    demon_poly = Image.new("L", size, 0)
    ImageDraw.Draw(demon_poly).polygon(
        [(182, 500), (274, 444), (350, 368), (382, 294), (434, 274), (500, 300), (500, 500)],
        fill=255,
    )
    # Exclude any light cream kimono edge inside top-left of demon_poly
    demon_img = apply_mask(battle_blank, demon_poly.filter(ImageFilter.GaussianBlur(1.0)))
    dm_px = demon_img.load()
    for py in range(274, 430):
        for px_i in range(220, 410):
            r, g, b, a = dm_px[px_i, py]
            if a > 0 and min(r, g, b) > 155 and (max(r, g, b) - min(r, g, b)) < 28:
                dm_px[px_i, py] = (r, g, b, 0)
    demon_img.save(RIG / "battle-demon.png")

    # 4D. Battle body keeps Sukuna's torn bloody kimono + outstretched claw arm seamlessly (zero cutout squares!)
    body_erase = Image.new("L", size, 255)
    bd = ImageDraw.Draw(body_erase)
    bd.polygon([(160, 0), (416, 0), (416, 136), (348, 136), (326, 82), (242, 80), (216, 118), (160, 118)], fill=0)
    bd.polygon([(182, 500), (274, 444), (350, 368), (382, 294), (434, 274), (500, 300), (500, 500)], fill=0)
    battle_body = apply_mask(battle_blank, body_erase.filter(ImageFilter.GaussianBlur(1.0)))
    battle_body.save(RIG / "battle-body.png")

    # 4E. Screen Blood Splatter FX overlay (pure transparent PNG ready to splash on top!)
    blood_fx = remove_all_pure_white(
        Image.open(SOURCES / "blood-screen-fx.png"), thresh=232
    ).resize(size, Image.Resampling.LANCZOS)
    blood_fx.save(RIG / "blood-screen-fx.png")

    # ------------------------------------------------------------------
    # 5. PREVIEW COMPOSITES FOR VISUAL INSPECTION
    # ------------------------------------------------------------------
    def render_preview(layers: list[str], out_name: str) -> None:
        comp = Image.new("RGBA", size, (0, 0, 0, 0))
        for lf in layers:
            comp.alpha_composite(Image.open(RIG / lf).convert("RGBA"))
        comp.save(RIG / out_name)

    render_preview(["torso-idle.png", "head-base.png", "eyes-calm.png", "mouth-smirk.png", "hair-top.png"], "preview-idle.png")
    render_preview(["torso-domain.png", "head-base.png", "eyes-manic.png", "mouth-laugh.png", "hair-top.png", "hands-domain.png"], "preview-domain.png")
    render_preview(["torso-slash.png", "head-base.png", "eyes-manic.png", "mouth-grit.png", "hair-top.png", "arm-right-claw.png"], "preview-slash.png")
    render_preview(["torso-throne.png", "head-base.png", "eyes-calm.png", "mouth-smirk.png", "hair-top.png", "arm-right-throne.png"], "preview-throne.png")
    render_preview(
        ["battle-body.png", "battle-hair.png", "battle-eyes-open.png", "battle-mouth-grin.png", "battle-demon.png", "blood-screen-fx.png"],
        "preview-battle.png",
    )

    print("Built Sukuna rig layers cleanly in", RIG)


if __name__ == "__main__":
    main()
