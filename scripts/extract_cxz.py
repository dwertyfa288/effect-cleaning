import concurrent.futures
import hashlib
import html
import json
import os
import re
import urllib.parse
import urllib.request

BASE_URL = "https://cxz.ru"
ASSETS_IMG_DIR = os.path.join("assets", "images")
ASSETS_FONT_DIR = os.path.join("assets", "fonts")
DATA_DIR = "data"

os.makedirs(ASSETS_IMG_DIR, exist_ok=True)
os.makedirs(ASSETS_FONT_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)

downloaded_urls = {}


def clean_text(raw: str) -> str:
    if not raw:
        return ""
    s = re.sub(r"<br\s*/?>", "\n", raw, flags=re.I)
    s = re.sub(r"</p>", "\n", s, flags=re.I)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    s = s.replace("\xa0", " ")
    lines = [re.sub(r"[ \t]+", " ", line).strip() for line in s.splitlines()]
    lines = [line for line in lines if line]
    return "\n".join(lines)


def clean_inline(raw: str) -> str:
    return re.sub(r"\s+", " ", clean_text(raw)).strip()


def register_image(url: str) -> str:
    if not url:
        return ""
    url = url.strip()
    if url.startswith("//"):
        full_url = "https:" + url
    elif url.startswith("/"):
        full_url = BASE_URL + url
    elif url.startswith("http"):
        full_url = url
    else:
        full_url = BASE_URL + "/" + url

    parsed = urllib.parse.urlparse(full_url)
    ext = os.path.splitext(parsed.path)[1].lower()
    if ext not in [".jpg", ".jpeg", ".png", ".webp", ".svg", ".gif"]:
        ext = ".jpg"
    stem = os.path.splitext(os.path.basename(parsed.path))[0]
    stem = re.sub(r"[^a-zA-Z0-9_-]", "_", stem)[:40]
    h = hashlib.md5(full_url.encode("utf-8")).hexdigest()[:8]
    filename = f"{stem}_{h}{ext}"
    downloaded_urls[full_url] = filename
    return f"/assets/images/{filename}"


def slice_between(text: str, start_marker: str, end_marker: str = None) -> str:
    i = text.find(start_marker)
    if i == -1:
        return ""
    if end_marker:
        j = text.find(end_marker, i + len(start_marker))
        if j != -1:
            return text[i:j]
    return text[i:]


def extract_all():
    raw_html = open("cxz_utf8.html", encoding="utf-8").read()

    # 1. Hero & Header
    header_html = slice_between(raw_html, '<div id="clean-header"', '<div id="solutions"')
    h1_m = re.search(r"<h1[^>]*>(.*?)</h1>", header_html, re.S | re.I)
    p_m = re.search(r"<p[^>]*>(.*?)</p>", header_html, re.S | re.I)
    nav_items = []
    for m in re.finditer(r'<a[^>]*href="#([^"]+)"[^>]*>(.*?)</a>', header_html, re.S | re.I):
        nav_items.append({"href": f"#{m.group(1)}", "label": clean_inline(m.group(2))})

    hero = {
        "title": clean_inline(h1_m.group(1)) if h1_m else "Профессиональная химия Effect",
        "subtitle": clean_text(p_m.group(1)) if p_m else "Комплексные решения для клининга и HoReCa",
        "image": register_image("/local/templates/cxz/images/cleaning/cleaning-opening.jpg"),
        "badge": "ТМ Effect — Завод «Ступинский химический завод»",
        "phone": "+7 (495) 642-13-76",
        "email": "info@cxz.ru",
        "nav": nav_items,
    }

    # Check actual hero bg image from CSS or HTML
    hero_bg_check = re.search(r"clean-header[^}]*url\(([^)]+)\)", raw_html, re.I)
    if hero_bg_check:
        hero["image"] = register_image(hero_bg_check.group(1).strip("'\""))

    # 2. Support ("Поддержка клиентов на всех этапах работы")
    sol_html = slice_between(raw_html, '<div id="solutions"', '<div id="eff-advant"')
    sol_h2 = re.search(r"<h2[^>]*>(.*?)</h2>", sol_html, re.S | re.I)
    sol_lead = re.search(r"</h2>\s*<p[^>]*>(.*?)</p>", sol_html, re.S | re.I)
    sol_img_m = re.search(r'<img[^>]+src="([^"]*pic-solutions[^"]*)"', sol_html, re.I)
    support_items = []
    for m in re.finditer(r'<img[^>]+src="([^"]*icon-sol[^"]*)"[^>]*>.*?<p[^>]*>(.*?)</p>', sol_html, re.S | re.I):
        b_m = re.search(r"<b[^>]*>(.*?)</b>", m.group(2), re.S | re.I)
        title = clean_inline(b_m.group(1)) if b_m else ""
        desc = clean_inline(re.sub(r"<b[^>]*>.*?</b>", "", m.group(2), count=1, flags=re.S | re.I))
        support_items.append({
            "id": f"sup-{len(support_items)+1}",
            "icon": register_image(m.group(1)),
            "title": title,
            "description": desc,
        })
    support = {
        "title": clean_inline(sol_h2.group(1)) if sol_h2 else "Поддержка клиентов на всех этапах работы",
        "subtitle": clean_inline(sol_lead.group(1)) if sol_lead else "",
        "image": register_image(sol_img_m.group(1)) if sol_img_m else register_image("/local/templates/cxz/images/cleaning/pic-solutions.jpg"),
        "items": support_items,
    }

    # 3. Advantages ("Почему выбирают Effect?") + Testimonial
    adv_html = slice_between(raw_html, '<div id="eff-advant"', '<div id="eff-custom"')
    adv_h2 = re.search(r"<h2[^>]*>(.*?)</h2>", adv_html, re.S | re.I)
    adv_lead = re.search(r"</h2>\s*<p[^>]*>(.*?)</p>", adv_html, re.S | re.I)
    adv_center_m = re.search(r'<img[^>]+src="([^"]*big-laundry[^"]*|[^"]*canister[^"]*)"', adv_html, re.I)
    adv_items = []
    for m in re.finditer(r'<img[^>]+src="([^"]*icon-eff[^"]*)"[^>]*>.*?<p[^>]*>(.*?)</p>', adv_html, re.S | re.I):
        b_m = re.search(r"<b[^>]*>(.*?)</b>", m.group(2), re.S | re.I)
        title = clean_inline(b_m.group(1)) if b_m else ""
        desc = clean_inline(re.sub(r"<b[^>]*>.*?</b>", "", m.group(2), count=1, flags=re.S | re.I))
        adv_items.append({
            "id": f"adv-{len(adv_items)+1}",
            "icon": register_image(m.group(1)),
            "title": title,
            "description": desc,
        })

    lady_img_m = re.search(r'<img[^>]+src="([^"]*cl-lady[^"]*)"', adv_html, re.I)
    shadow_m = re.search(r'<div class="shadow">(.*?)</div>\s*</div>\s*</div>', adv_html, re.S | re.I)
    quote_text = ""
    quote_author = ""
    quote_role = ""
    if shadow_m:
        ps = re.findall(r"<p[^>]*>(.*?)</p>", shadow_m.group(1), re.S | re.I)
        if ps:
            quote_text = clean_inline(ps[0])
        if len(ps) > 1:
            author_lines = clean_text(ps[1]).splitlines()
            quote_author = author_lines[0].lstrip("—–- ").strip() if author_lines else ""
            quote_role = " ".join(author_lines[1:]).strip() if len(author_lines) > 1 else ""
        else:
            all_lines = clean_text(shadow_m.group(1)).splitlines()
            if all_lines:
                quote_text = all_lines[0]
            if len(all_lines) > 1:
                quote_author = all_lines[1].lstrip("—–- ").strip()
            if len(all_lines) > 2:
                quote_role = " ".join(all_lines[2:])

    advantages = {
        "title": clean_inline(adv_h2.group(1)) if adv_h2 else "Почему выбирают Effect?",
        "subtitle": clean_inline(adv_lead.group(1)) if adv_lead else "",
        "centerImage": register_image(adv_center_m.group(1)) if adv_center_m else register_image("/local/templates/cxz/images/products/big-laundry11.png"),
        "items": adv_items,
        "testimonial": {
            "quote": quote_text,
            "author": quote_author,
            "role": quote_role,
            "image": register_image(lady_img_m.group(1)) if lady_img_m else register_image("/local/templates/cxz/images/cleaning/cl-lady.png"),
        },
    }

    # 4. Business Solutions ("Готовые решения для бизнеса")
    cust_html = slice_between(raw_html, '<div id="eff-custom"', '<div id="eff-catalog"')
    cust_h2 = re.search(r"<h2[^>]*>(.*?)</h2>", cust_html, re.S | re.I)
    cust_lead = re.search(r"</h2>\s*<p[^>]*>(.*?)</p>", cust_html, re.S | re.I)

    tab_meta = {}
    for m in re.finditer(r'class="places-item[^"]*"\s+data-id="(\d+)"\s+data-src="([^"]+)"[^>]*>\s*<span>(.*?)</span>', cust_html, re.S | re.I):
        tab_meta[m.group(1)] = {
            "id": m.group(1),
            "name": clean_inline(m.group(3)),
            "image": register_image(m.group(2)),
        }

    solutions_list = []
    desc_blocks = list(re.finditer(r'<div[^>]*class="places-description"[^>]*data-id="(\d+)"[^>]*>', cust_html, re.I))
    for idx, bm in enumerate(desc_blocks):
        sid = bm.group(1)
        start = bm.end()
        end = desc_blocks[idx + 1].start() if idx + 1 < len(desc_blocks) else len(cust_html)
        block = cust_html[start:end]

        info_m = re.search(r'<div class="info-block">(.*?)</div>', block, re.S | re.I)
        desc_text = clean_inline(info_m.group(1)) if info_m else ""

        pic_m = re.search(r'<div class="left-pic[^"]*">\s*<img[^>]+src="([^"]+)"', block, re.S | re.I)
        meta = tab_meta.get(sid, {"id": sid, "name": f"Решение {sid}", "image": ""})
        img = meta["image"] or (register_image(pic_m.group(1)) if pic_m else "")

        sol_products = []
        for pm in re.finditer(r'<div class="pop-product">\s*<img[^>]+src="([^"]+)"[^>]*>\s*<a[^>]*data-product-id="(\d+)"[^>]*>(.*?)</a>', block, re.S | re.I):
            sol_products.append({
                "productId": pm.group(2),
                "image": register_image(pm.group(1)),
                "name": clean_inline(pm.group(3)),
            })

        solutions_list.append({
            "id": sid,
            "name": meta["name"],
            "description": desc_text,
            "image": img,
            "products": sol_products,
        })

    solutions = {
        "title": clean_inline(cust_h2.group(1)) if cust_h2 else "Готовые решения для бизнеса",
        "subtitle": clean_inline(cust_lead.group(1)) if cust_lead else "",
        "items": solutions_list,
    }

    # 5. Catalog & Filters
    cat_html = slice_between(raw_html, '<div id="eff-catalog"', '<div id="clean-save"')
    cat_h2 = re.search(r"<h2[^>]*>(.*?)</h2>", cat_html, re.S | re.I)
    cat_lead = re.search(r"</h2>\s*<p[^>]*>(.*?)</p>", cat_html, re.S | re.I)

    def extract_select_options(select_id: str):
        m = re.search(rf'<select[^>]*id="{select_id}"[^>]*>(.*?)</select>', cat_html, re.S | re.I)
        if not m:
            return []
        opts = []
        for om in re.finditer(r'<option[^>]*value="([^"]*)"[^>]*>(.*?)</option>', m.group(1), re.S | re.I):
            val = om.group(1).strip()
            lbl = clean_inline(om.group(2))
            if val:
                opts.append({"id": val, "label": lbl})
        return opts

    dirt_types = extract_select_options("eff-place")
    surfaces = extract_select_options("eff-surf")
    ph_levels = extract_select_options("eff-cl-props")

    lines = []
    for lm in re.finditer(r'<li[^>]*id="(\d+)"[^>]*>(.*?)</li>', cat_html, re.S | re.I):
        lines.append({"id": lm.group(1), "label": clean_inline(lm.group(2))})
    if not lines:
        for lm in re.finditer(r'<div[^>]*class="[^"]*line[^"]*"[^>]*id="(\d+)"[^>]*>(.*?)</div>|<span[^>]*id="(\d+)"[^>]*>(.*?)</span>|<p[^>]*id="(\d+)"[^>]*>(.*?)</p>', cat_html, re.S | re.I):
            lid = lm.group(1) or lm.group(3) or lm.group(5)
            lbl = clean_inline(lm.group(2) or lm.group(4) or lm.group(6))
            if lid and lbl and lbl.upper() in ["ALFA", "DELTA", "OMEGA", "GAMMA", "VITA", "SIGMA", "INTENSIVE"]:
                lines.append({"id": lid, "label": lbl})

    line_map = {item["id"]: item["label"] for item in lines}
    dirt_map = {item["id"]: item["label"] for item in dirt_types}
    surf_map = {item["id"]: item["label"] for item in surfaces}
    ph_map = {item["id"]: item["label"] for item in ph_levels}

    products = []
    prod_matches = list(re.finditer(r'<div\s+data-filter="([^"]*)"[^>]*id="bx_1373509569_(\d+)"[^>]*>', cat_html, re.I))
    for idx, pm in enumerate(prod_matches):
        filter_str = pm.group(1)
        pid = pm.group(2)
        start = pm.end()
        end = prod_matches[idx + 1].start() if idx + 1 < len(prod_matches) else len(cat_html)
        block = cat_html[start:end]

        title_m = re.search(r"<h6[^>]*>(.*?)</h6>", block, re.S | re.I)
        name = clean_inline(title_m.group(1)) if title_m else f"Effect {pid}"

        img_m = re.search(r'<img[^>]+class="ei-img"[^>]+src="([^"]+)"|<img[^>]+src="([^"]+)"[^>]+class="ei-img"', block, re.I)
        card_img = register_image(img_m.group(1) or img_m.group(2)) if img_m else ""

        shadow_part = block.split('class="hidden product-detail"')[0]
        short_p = re.search(r"<p[^>]*>(.*?)</p>", shadow_part, re.S | re.I)
        short_desc = clean_inline(short_p.group(1)) if short_p else ""

        detail_part = block.split('class="hidden product-detail"')[1] if 'class="hidden product-detail"' in block else ""
        detail_img_m = re.search(r'<img[^>]+src="([^"]+)"', detail_part, re.I)
        detail_img = register_image(detail_img_m.group(1)) if detail_img_m else card_img

        prod_info_m = re.search(r'<div class="prod-info[^"]*">(.*?)</div>\s*</div>', detail_part, re.S | re.I)
        full_raw = prod_info_m.group(1) if prod_info_m else ""
        full_text = clean_text(full_raw)

        # Parse structured sections from full_text if present
        composition = ""
        concentration = ""
        packaging = ""
        description_lines = []
        mode = "desc"
        for line in full_text.splitlines():
            low = line.lower()
            if low.startswith("состав:"):
                mode = "comp"
                rest = line.split(":", 1)[1].strip()
                if rest:
                    composition += rest + "\n"
            elif "концентрация" in low and ":" in line:
                mode = "conc"
                rest = line.split(":", 1)[1].strip()
                if rest:
                    concentration += rest + "\n"
            elif low.startswith("фасовка:") or low.startswith("объем:") or low.startswith("объём:"):
                mode = "pack"
                rest = line.split(":", 1)[1].strip()
                if rest:
                    packaging += rest + "\n"
            else:
                if mode == "desc":
                    description_lines.append(line)
                elif mode == "comp":
                    composition += line + "\n"
                elif mode == "conc":
                    concentration += line + "\n"
                elif mode == "pack":
                    packaging += line + "\n"

        filter_ids = [x for x in filter_str.split("-") if x and x != "0"]
        p_line = ""
        for fid in filter_ids:
            if fid in line_map:
                p_line = line_map[fid]
                break
        if not p_line:
            for candidate in ["ALFA", "DELTA", "OMEGA", "GAMMA", "VITA", "SIGMA", "INTENSIVE"]:
                if candidate in name.upper():
                    p_line = candidate
                    break

        p_dirts = [fid for fid in filter_ids if fid in dirt_map]
        p_surfs = [fid for fid in filter_ids if fid in surf_map]
        p_ph = [fid for fid in filter_ids if fid in ph_map]

        products.append({
            "id": pid,
            "name": name,
            "line": p_line or "ALFA",
            "shortDescription": short_desc,
            "fullDescription": "\n".join(description_lines).strip() or short_desc,
            "composition": composition.strip(),
            "concentration": concentration.strip(),
            "packaging": packaging.strip(),
            "image": card_img,
            "detailImage": detail_img,
            "dirtTypeIds": p_dirts,
            "surfaceIds": p_surfs,
            "phIds": p_ph,
        })

    catalog = {
        "title": clean_inline(cat_h2.group(1)) if cat_h2 else "Каталог средств «Effect»",
        "subtitle": clean_inline(cat_lead.group(1)) if cat_lead else "",
        "filters": {
            "dirtTypes": dirt_types,
            "surfaces": surfaces,
            "phLevels": ph_levels,
            "lines": lines if lines else [
                {"id": "54", "label": "ALFA"},
                {"id": "55", "label": "DELTA"},
                {"id": "56", "label": "OMEGA"},
                {"id": "57", "label": "GAMMA"},
                {"id": "58", "label": "VITA"},
                {"id": "59", "label": "SIGMA"},
                {"id": "60", "label": "INTENSIVE"},
            ],
        },
        "products": products,
    }

    # 6. Savings ("Узнайте, как сэкономить")
    save_html = slice_between(raw_html, '<div id="clean-save"', '<div id="mix-sys"')
    save_h2 = re.search(r"<h2[^>]*>(.*?)</h2>", save_html, re.S | re.I)
    save_lead = re.search(r"</h2>\s*<p[^>]*>(.*?)</p>", save_html, re.S | re.I)
    save_items = []
    for m in re.finditer(r'<img[^>]+src="([^"]*icon-save[^"]*)"[^>]*>.*?<p[^>]*>(.*?)</p>', save_html, re.S | re.I):
        b_m = re.search(r"<b[^>]*>(.*?)</b>", m.group(2), re.S | re.I)
        title = clean_inline(b_m.group(1)) if b_m else ""
        desc = clean_inline(re.sub(r"<b[^>]*>.*?</b>", "", m.group(2), count=1, flags=re.S | re.I))
        save_items.append({
            "id": f"save-{len(save_items)+1}",
            "icon": register_image(m.group(1)),
            "title": title,
            "description": desc,
        })
    savings = {
        "title": clean_inline(save_h2.group(1)) if save_h2 else "Узнайте, как сэкономить",
        "subtitle": clean_inline(save_lead.group(1)) if save_lead else "",
        "items": save_items,
    }

    # 7. Dosing systems ("Системы дозации и смешивания")
    mix_html = slice_between(raw_html, '<div id="mix-sys"', '<div id="prof-edu"')
    mix_h2 = re.search(r"<h2[^>]*>(.*?)</h2>", mix_html, re.S | re.I)
    mix_lead = re.search(r"</h2>\s*<p[^>]*>(.*?)</p>", mix_html, re.S | re.I)
    mix_img1 = re.search(r'<img[^>]+src="([^"]*dozation-system[^"]*)"', mix_html, re.I)
    mix_img2 = re.search(r'<img[^>]+src="([^"]*pic-mix-sys[^"]*)"', mix_html, re.I)
    mix_items = []
    for m in re.finditer(r'<img[^>]+src="([^"]*icon-mix[^"]*)"[^>]*>.*?<p[^>]*>(.*?)</p>', mix_html, re.S | re.I):
        b_m = re.search(r"<b[^>]*>(.*?)</b>", m.group(2), re.S | re.I)
        title = clean_inline(b_m.group(1)) if b_m else ""
        desc = clean_inline(re.sub(r"<b[^>]*>.*?</b>", "", m.group(2), count=1, flags=re.S | re.I))
        mix_items.append({
            "id": f"mix-{len(mix_items)+1}",
            "icon": register_image(m.group(1)),
            "title": title,
            "description": desc,
        })
    dosing = {
        "title": clean_inline(mix_h2.group(1)) if mix_h2 else "Системы дозации и смешивания",
        "subtitle": clean_inline(mix_lead.group(1)) if mix_lead else "",
        "mainImage": register_image(mix_img1.group(1)) if mix_img1 else register_image("/local/templates/cxz/images/cleaning/dozation-system.jpg"),
        "secondaryImage": register_image(mix_img2.group(1)) if mix_img2 else register_image("/local/templates/cxz/images/cleaning/pic-mix-sys.jpg"),
        "items": mix_items,
    }

    # 8. Training ("Обучение ваших сотрудников")
    edu_html = slice_between(raw_html, '<div id="prof-edu"', '<div id="clean-cases"')
    edu_h2 = re.search(r"<h2[^>]*>(.*?)</h2>", edu_html, re.S | re.I)
    edu_ps = [clean_inline(p) for p in re.findall(r"<p[^>]*>(.*?)</p>", edu_html, re.S | re.I) if clean_inline(p)]
    edu_lis = [clean_inline(li) for li in re.findall(r"<li[^>]*>(.*?)</li>", edu_html, re.S | re.I) if clean_inline(li)]
    edu_img = re.search(r'<img[^>]+src="([^"]*pic-prof-edu[^"]*)"', edu_html, re.I)
    edu_icon = re.search(r'<img[^>]+src="([^"]*icon-edu[^"]*)"', edu_html, re.I)
    training = {
        "title": clean_inline(edu_h2.group(1)) if edu_h2 else "Обучение ваших сотрудников",
        "paragraphs": edu_ps,
        "points": edu_lis,
        "image": register_image(edu_img.group(1)) if edu_img else register_image("/local/templates/cxz/images/cleaning/pic-prof-edu-2.jpg"),
        "icon": register_image(edu_icon.group(1)) if edu_icon else "",
    }

    # 9. Experience / Cases ("Опыт сотрудничества")
    cases_html = slice_between(raw_html, '<div id="clean-cases"', '<div id="clean-mngr"')
    cases_h2 = re.search(r"<h2[^>]*>(.*?)</h2>", cases_html, re.S | re.I)
    cases_lead = re.search(r"</h2>\s*<p[^>]*>(.*?)</p>", cases_html, re.S | re.I)
    case_items = []
    cs_matches = list(re.finditer(r'<div class="cs-item"[^>]*id="bx_\d+_(\d+)"[^>]*>', cases_html, re.I))
    for idx, bm in enumerate(cs_matches):
        cid = bm.group(1)
        start = bm.end()
        end = cs_matches[idx + 1].start() if idx + 1 < len(cs_matches) else len(cases_html)
        block = cases_html[start:end]
        c_img = re.search(r'<img[^>]+src="([^"]+)"', block, re.I)
        c_h = re.search(r"<h6[^>]*>(.*?)</h6>", block, re.S | re.I)
        right_m = re.search(r'<div class="right">(.*)', block, re.S | re.I)
        right_html = right_m.group(1) if right_m else block
        table_m = re.search(r"<table[^>]*>(.*?)</table>", right_html, re.S | re.I)
        meta_place = ""
        meta_surface = ""
        meta_products = ""
        if table_m:
            t_text = clean_text(table_m.group(1))
            for line in t_text.splitlines():
                if line.lower().startswith("место:"):
                    meta_place = line.split(":", 1)[1].strip()
                elif line.lower().startswith("поверхност"):
                    meta_surface = line.split(":", 1)[1].strip()
                elif line.lower().startswith("продукт"):
                    meta_products = line.split(":", 1)[1].strip()
        after_table = right_html[table_m.end():] if table_m else right_html
        c_ps = [clean_inline(p) for p in re.findall(r"<p[^>]*>(.*?)</p>", after_table, re.S | re.I) if clean_inline(p)]
        case_items.append({
            "id": cid,
            "title": clean_inline(c_h.group(1)) if c_h else "",
            "place": meta_place,
            "surface": meta_surface,
            "products": meta_products,
            "text": "\n".join(c_ps),
            "image": register_image(c_img.group(1)) if c_img else "",
        })

    cases = {
        "title": clean_inline(cases_h2.group(1)) if cases_h2 else "Опыт сотрудничества",
        "subtitle": clean_inline(cases_lead.group(1)) if cases_lead else "",
        "items": case_items,
    }

    # 10. Managers ("Свяжитесь с нами")
    mngr_html = slice_between(raw_html, '<div id="clean-mngr"', "<footer")
    mngr_h2 = re.search(r"<h2[^>]*>(.*?)</h2>", mngr_html, re.S | re.I)
    mngr_lead = re.search(r"</h2>\s*<p[^>]*>(.*?)</p>", mngr_html, re.S | re.I)
    managers_list = []
    mngr_blocks = list(re.finditer(r'<div class="mngr-item[^"]*"\s+id="bx_\d+_(\d+)"[^>]*>', mngr_html, re.I))
    for idx, bm in enumerate(mngr_blocks):
        mid = bm.group(1)
        start = bm.end()
        end = mngr_blocks[idx + 1].start() if idx + 1 < len(mngr_blocks) else len(mngr_html)
        block = mngr_html[start:end]

        img_m = re.search(r'<img[^>]+src="([^"]+)"', block, re.I)
        name_m = re.search(r"<h6[^>]*>(.*?)</h6>", block, re.S | re.I)
        phone_m = re.search(r'<p class="phone"[^>]*>(.*?)</p>', block, re.S | re.I)
        email_m = re.search(r'mailto:([^"\']+)', block, re.I)
        role_m = re.search(r"</h6>\s*<p[^>]*>(.*?)</p>", block, re.S | re.I)

        role_title = ""
        region = ""
        if role_m:
            b_m = re.search(r"<b[^>]*>(.*?)</b>", role_m.group(1), re.S | re.I)
            role_title = clean_inline(b_m.group(1)) if b_m else ""
            region = clean_inline(re.sub(r"<b[^>]*>.*?</b>", "", role_m.group(1), count=1, flags=re.S | re.I))

        phone = clean_inline(phone_m.group(1)).replace("Телефон:", "").strip() if phone_m else ""
        managers_list.append({
            "id": mid,
            "name": clean_inline(name_m.group(1)) if name_m else "",
            "role": role_title,
            "region": region,
            "phone": phone,
            "email": email_m.group(1).strip() if email_m else "",
            "photo": register_image(img_m.group(1)) if img_m else "",
        })

    managers = {
        "title": clean_inline(mngr_h2.group(1)) if mngr_h2 else "Свяжитесь с нами",
        "subtitle": clean_inline(mngr_lead.group(1)) if mngr_lead else "",
        "items": managers_list,
    }

    # 11. Footer
    footer = {
        "company": "АО «Ступинский химический завод»",
        "brand": "ТМ Effect",
        "phone": "+7 (495) 642-13-76",
        "email": "info@cxz.ru",
        "address": "142800, Московская область, г. Ступино, ул. Фрунзе, вл. 9/14",
        "copyright": "© АО «Ступинский химический завод» — Профессиональная химия Effect",
        "logo": register_image("/local/templates/cxz/images/logo.png"),
    }

    content = {
        "hero": hero,
        "support": support,
        "advantages": advantages,
        "solutions": solutions,
        "catalog": catalog,
        "savings": savings,
        "dosing": dosing,
        "training": training,
        "cases": cases,
        "managers": managers,
        "footer": footer,
    }

    with open(os.path.join(DATA_DIR, "content.json"), "w", encoding="utf-8") as f:
        json.dump(content, f, ensure_ascii=False, indent=2)

    print(f"Extracted: {len(products)} products, {len(solutions_list)} solutions, {len(managers_list)} managers, {len(adv_items)} advantages, {len(support_items)} support, {len(save_items)} savings, {len(mix_items)} dosing, {len(case_items)} cases.")
    print(f"Total unique images to download: {len(downloaded_urls)}")

    # Download images in parallel
    def dl_file(args):
        url, target_path = args
        if os.path.exists(target_path) and os.path.getsize(target_path) > 0:
            return True, url
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            data = urllib.request.urlopen(req, timeout=20).read()
            with open(target_path, "wb") as out:
                out.write(data)
            return True, url
        except Exception as exc:
            return False, f"{url} -> {exc}"

    tasks = [(url, os.path.join(ASSETS_IMG_DIR, fname)) for url, fname in downloaded_urls.items()]

    # Also download Gotham Pro & Raleway fonts
    font_files = [
        "GothamPro-Light.woff",
        "GothamPro.woff",
        "GothamPro-Medium.woff",
        "GothamPro-Bold.woff",
        "GothamPro-Black.woff",
        "Raleway-Regular.woff",
        "Raleway-Medium.woff",
    ]
    for ff in font_files:
        tasks.append((f"{BASE_URL}/local/templates/cxz/css/fonts/GothamPro/{ff}", os.path.join(ASSETS_FONT_DIR, ff)))

    ok = 0
    failed = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as ex:
        for success, info in ex.map(dl_file, tasks):
            if success:
                ok += 1
            else:
                failed.append(info)

    print(f"Downloaded {ok}/{len(tasks)} assets.")
    if failed:
        print("Failed downloads:")
        for item in failed[:15]:
            print(" ", item)


if __name__ == "__main__":
    extract_all()
