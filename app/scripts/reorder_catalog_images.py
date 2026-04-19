import os
from PIL import Image


def exterior_score(path: str) -> float:
    im = Image.open(path).convert("RGB").resize((96, 96))
    w, h = im.size
    data = list(im.getdata())

    total = len(data)
    top_total = w * (h // 3)

    blue = 0
    green = 0
    warm = 0
    top_blue = 0
    lum_sum = 0.0

    for idx, (r, g, b) in enumerate(data):
        lum_sum += 0.2126 * r + 0.7152 * g + 0.0722 * b
        if b > r + 20 and b > g + 20:
            blue += 1
            if idx < top_total:
                top_blue += 1
        if g > r + 20 and g > b + 20:
            green += 1
        if r > b + 35 and g > b + 15:
            warm += 1

    blue_r = blue / total
    green_r = green / total
    warm_r = warm / total
    lum = (lum_sum / total) / 255.0
    top_blue_r = top_blue / max(1, top_total)

    return (blue_r + green_r) * 1.8 + top_blue_r * 1.2 + lum * 0.9 - warm_r * 0.8


def reorder_dir(dir_path: str) -> bool:
    files = sorted([f for f in os.listdir(dir_path) if f.lower().endswith(".webp")])
    if len(files) <= 1:
        return False

    scored = []
    for f in files:
        p = os.path.join(dir_path, f)
        try:
            s = exterior_score(p)
        except Exception:
            s = -1e9
        scored.append((s, f))

    scored.sort(reverse=True)
    new_order = [f for _, f in scored]
    if new_order == files:
        return False

    tmp_names = []
    for idx, f in enumerate(new_order, start=1):
        src = os.path.join(dir_path, f)
        tmp = os.path.join(dir_path, f"__tmp__{idx:02d}.webp")
        os.rename(src, tmp)
        tmp_names.append(tmp)

    for idx, tmp in enumerate(tmp_names, start=1):
        dst = os.path.join(dir_path, f"{idx:02d}.webp")
        os.rename(tmp, dst)

    return True


def main() -> None:
    root = os.path.join("public", "images", "catalog")
    changed = 0
    for shape in sorted(os.listdir(root)):
        sp = os.path.join(root, shape)
        if not os.path.isdir(sp):
            continue
        for slug in sorted(os.listdir(sp)):
            mp = os.path.join(sp, slug)
            if not os.path.isdir(mp):
                continue
            if reorder_dir(mp):
                changed += 1

    print(f"reordered_folders={changed}")


if __name__ == "__main__":
    main()

