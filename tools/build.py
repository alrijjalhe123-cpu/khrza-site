#!/usr/bin/env python3
"""يولّد صفحات المنتجات (p/) وصور المشاركة (img/s/) والأيقونات و sitemap.xml من products.json.

شغّليه بعد أي تعديل على products.json أو الصور:
    pip install pillow
    python3 tools/build.py
"""
import json, re
from html import escape
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://alrijjalhe123-cpu.github.io/khrza-site/'
BRAND = 'خرزة وخِيط'
CREAM = (245, 236, 215)

index = (ROOT / 'index.html').read_text(encoding='utf-8')
CATS = dict(re.findall(r"\{k:'(\w+)',n:'([^']+)'", index))
BY = dict(re.findall(r"^ (\w+):'([^']+)'", index[index.index('const BY={'):index.index('function product(')], re.M))
WA = re.search(r"WA='(\d+)'", index)[1]
FREE_SHIP = re.search(r'FREE_SHIP=(\d+)', index)[1]
products = [p for p in json.loads((ROOT / 'products.json').read_text(encoding='utf-8')) if p['cat'] != 'addon']


def money(n):
    return f'{n:,.2f}'.rstrip('0').rstrip('.') + ' ر.س'


def price_html(p):
    if not p['price']:
        return 'السعر حسب الخيار'
    old = f' <s>{money(p["old"])}</s>' if p['old'] else ''
    return ('<small>يبدأ من</small> ' if p['opts'] else '') + money(p['price']) + old


def json_ld(data):
    return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False).replace('<', '\\u003c') + '</script>'


def page(title, desc, url, image, body, extra='', kind='website'):
    t, d = escape(title), escape(desc)
    return f'''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t}</title>
<meta name="description" content="{d}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="{kind}">
<meta property="og:site_name" content="{BRAND}">
<meta property="og:locale" content="ar_SA">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="{image}">
<meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f7f0e0">
<link rel="icon" href="../img/mark.png">
<link rel="apple-touch-icon" href="../img/icon-180.png">
<link rel="manifest" href="../manifest.webmanifest">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=El+Messiri:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../theme.css">
<link rel="stylesheet" href="page.css">
<script>try{{const t=JSON.parse(localStorage.getItem((location.pathname.startsWith('/khrza-site-test/')?'kwt-':'kw-')+'theme'));document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}}catch{{}}</script>
{extra}
</head>
<body>
<div class="notice">الشحن مجاني فوق {FREE_SHIP} ر.س، والتوصيل مجاني لطالبات جامعة الأمير مقرن</div>
<header><div class="wrap hbar"><a class="logo" href="../"><img src="../img/mark.png" alt="" width="48" height="48"><span>{BRAND}</span></a><a class="more all" href="../#shop">تسوّقي</a></div></header>
<main class="wrap">
{body}
</main>
<footer><div class="wrap cp"><a href="../">{BRAND}</a><nav><a href="./">كل القطع</a><a href="../#faq">أسئلة شائعة</a><a href="https://api.whatsapp.com/send?phone={WA}">واتساب</a></nav></div></footer>
</body>
</html>
'''


def card(p):
    return (f'<a class="card" href="{p["id"]}.html"><span class="ph"><img loading="lazy" src="../img/t/{p["id"]:03d}.webp" alt="" width="300" height="375"></span>'
            f'<span class="n">{escape(p["name"])}</span><span class="price">{price_html(p)}</span></a>')


def product_page(p):
    name, cat, url = p['name'], CATS[p['cat']], f'{SITE}p/{p["id"]}.html'
    image = f'{SITE}img/s/{p["id"]:03d}.jpg'
    price = ('يبدأ من ' if p['opts'] else 'السعر ') + money(p['price']) if p['price'] else 'السعر حسب الخيار'
    desc = f'{name} من {BRAND}. {price}. {BY.get(p.get("by"), "متجر سعودي لقطع الخرز والإكسسوارات.")} شحن مجاني للطلبات فوق {FREE_SHIP} ر.س.'
    ld = {'@context': 'https://schema.org', '@type': 'Product', 'name': name, 'image': image, 'description': desc,
          'category': cat, 'url': url, 'brand': {'@type': 'Brand', 'name': BRAND}}
    if p['price']:
        ld['offers'] = {'@type': 'Offer', 'price': f'{p["price"]:.2f}', 'priceCurrency': 'SAR', 'url': url}
    same = [x for x in products if x['cat'] == p['cat']]
    i = same.index(p)
    related = [x for x in (same[i + 1:] + same[:i])[:4]]
    about = f'<p>{BY[p["by"]]}</p>' if p.get('by') else ''
    body = f'''<nav class="crumbs d"><a href="../">الرئيسية</a> / <a href="../#shop-{p["cat"]}">{escape(cat)}</a></nav>
<article class="pp">
<div class="pimg"><img src="../img/l/{p["id"]:03d}.webp" alt="{escape(name)}" width="1120" height="1400"></div>
<div class="pinfo">
<h1>{escape(name)}</h1>
<div class="price">{price_html(p)}</div>
{about}
<a class="btn p" href="../#product-{p["id"]}">اطلبيها من المتجر</a>
<dl class="facts"><div><dt>الشحن</dt><dd>مجاني لكل مناطق المملكة فوق {FREE_SHIP} ر.س</dd></div><div><dt>طالبات جامعة الأمير مقرن</dt><dd>توصيل مجاني داخل الجامعة</dd></div><div><dt>الدفع</dt><dd>تحويل بنكي بعد تأكيد الطلب</dd></div></dl>
</div>
</article>
<h2 class="gt">من نفس القسم</h2>
<div class="grid">{''.join(map(card, related))}</div>'''
    return page(f'{name} | {BRAND}', desc, url, image, body, json_ld(ld), 'product')


def main():
    for d in ('p', 'img/s'):
        (ROOT / d).mkdir(parents=True, exist_ok=True)
    # احذف صفحات وصور المنتجات التي لم تعد موجودة
    ids = {p['id'] for p in products}
    for f in [*(ROOT / 'p').glob('*.html'), *(ROOT / 'img/s').glob('*.jpg')]:
        if f.stem.isdigit() and int(f.stem) not in ids:
            f.unlink()

    for p in products:
        (ROOT / f'p/{p["id"]}.html').write_text(product_page(p), encoding='utf-8')
        with Image.open(ROOT / f'img/l/{p["id"]:03d}.webp') as im:
            ImageOps.fit(im.convert('RGB'), (600, 600), Image.LANCZOS).save(ROOT / f'img/s/{p["id"]:03d}.jpg', quality=80, optimize=True, progressive=True)

    sections = ''.join(f'<h2 class="gt">{escape(n)}</h2><div class="grid">{"".join(card(p) for p in products if p["cat"] == k)}</div>'
                       for k, n in CATS.items() if any(p['cat'] == k for p in products))
    (ROOT / 'p/index.html').write_text(page(f'كل المنتجات | {BRAND}', f'كل قطع {BRAND}: {len(products)} قطعة من سلاسل النظارات والتعليقات والأساور وإكسسوارات الشعر.',
                                            SITE + 'p/', SITE + 'img/og.jpg', f'<div class="pgh"><h1>كل القطع</h1><p>{len(products)} قطعة في صفحة واحدة. اضغطي على القطعة لتفاصيلها وطلبها.</p><div class="ctas"><a class="btn p" href="../#shop">افتحي المتجر</a></div></div>{sections}'), encoding='utf-8')

    urls = [SITE, SITE + 'p/'] + [f'{SITE}p/{p["id"]}.html' for p in products]
    (ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                      + ''.join(f'<url><loc>{u}</loc></url>\n' for u in urls) + '</urlset>\n', encoding='utf-8')

    mark = Image.open(ROOT / 'img/mark.png').convert('RGBA')
    mark.resize((192, 192), Image.LANCZOS).save(ROOT / 'img/icon-192.png', optimize=True)
    # أيقونات بخلفية كاملة: الجوال يقص الأطراف بنفسه، لذلك الشعار داخل المنطقة الآمنة
    for name, size, scale in (('icon-180', 180, 1), ('icon-mask', 512, .84)):
        bg = Image.new('RGB', (size, size), CREAM)
        m = mark.resize((round(size * scale),) * 2, Image.LANCZOS)
        bg.paste(m, ((size - m.width) // 2,) * 2, m)
        bg.save(ROOT / f'img/{name}.png', optimize=True)
    print(f'{len(products)} product pages, {len(urls)} sitemap URLs')


if __name__ == '__main__':
    main()
