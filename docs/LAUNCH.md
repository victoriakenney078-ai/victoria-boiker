# Запуск: unicquartprivate.com

Порядок: **домен и переменные в Cloudflare** → **Search Console** → **sitemap / robots** → **PageSpeed** → **проверка Open Graph**.

- **Домен:** `unicquartprivate.com`
- **Канонический URL (рекомендуется):** `https://www.unicquartprivate.com`
- **Проект Pages:** `victoria-boiker`

## 1. Домен в Cloudflare

### 1.1 Зона DNS

1. [Cloudflare Dashboard](https://dash.cloudflare.com) → **Add a site** → `unicquartprivate.com`.
2. План **Free** достаточно.
3. У регистратора смените **nameservers** на Cloudflare.
4. Дождитесь статуса **Active**.

### 1.2 Custom domain на Pages

1. **Workers & Pages** → **victoria-boiker** → **Custom domains**.
2. Добавьте:
   - `www.unicquartprivate.com`
   - `unicquartprivate.com` (apex)
3. Cloudflare пропишет CNAME на Pages; на своих NS apex обычно идёт через CNAME flattening.
4. **SSL/TLS** → **Always Use HTTPS**.

### 1.3 Редирект apex → www

Один канонический хост — `www`:

**Rules** → **Redirect Rules** → Create rule:

- If: Hostname equals `unicquartprivate.com`
- Then: Dynamic redirect → `https://www.unicquartprivate.com/${uri.path}` (301)

В `NEXT_PUBLIC_SITE_URL` ниже — тот же хост: `https://www.unicquartprivate.com`.

## 2. Переменные окружения (Cloudflare)

**Workers & Pages** → **victoria-boiker** → **Settings** → **Variables** (Production):

| Переменная | Значение |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | из `.env.local` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | из `.env.local` |
| **`NEXT_PUBLIC_SITE_URL`** | **`https://www.unicquartprivate.com`** |
| `GOOGLE_SITE_VERIFICATION` | после Search Console (только `content` тега) |
| `NEXT_PUBLIC_META_PIXEL_ID` | по желанию |
| `XAI_API_KEY` / `OPENAI_API_KEY` | по желанию, **Encrypted** |

После смены `NEXT_PUBLIC_*` — **Retry deployment** или push в git.

Локально в `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://www.unicquartprivate.com
```

### Supabase Auth

```powershell
$env:SITE_URL = "https://www.unicquartprivate.com"
$env:EXTRA_REDIRECT_URLS = "https://www.unicquartprivate.com/**,https://unicquartprivate.com/**"
powershell -File scripts/update-supabase-auth-urls.ps1
```

В Dashboard: **Site URL** = `https://www.unicquartprivate.com`, redirect URLs как выше + `http://localhost:3000/**` для разработки.

## 3. Google Search Console

1. Ресурс: **Префикс URL** → `https://www.unicquartprivate.com/`
2. Верификация: **HTML-тег** → `GOOGLE_SITE_VERIFICATION` в Cloudflare → пересборка → **Проверить**.
3. Sitemap: `https://www.unicquartprivate.com/sitemap.xml`

Также добавьте ресурс для apex `https://unicquartprivate.com/` или убедитесь, что редирект на www настроен до индексации.

## 4. PageSpeed Insights

- Главная: https://pagespeed.web.dev/?url=https%3A%2F%2Fwww.unicquartprivate.com%2F
- Работа: https://pagespeed.web.dev/?url=https%3A%2F%2Fwww.unicquartprivate.com%2Fworks%2Fgolden-descent

## 5. Проверка Open Graph

```powershell
powershell -File scripts/check-seo.ps1 -BaseUrl "https://www.unicquartprivate.com"
```

Ссылки для отладки шеринга:

- https://www.unicquartprivate.com/
- https://www.unicquartprivate.com/works/golden-descent

Инструменты: [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/), [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

Полезные URL после деплоя:

- https://www.unicquartprivate.com/robots.txt
- https://www.unicquartprivate.com/sitemap.xml

## Чеклист

- [ ] `unicquartprivate.com` Active в Cloudflare DNS
- [ ] Custom domains `www` + apex на `victoria-boiker`, HTTPS
- [ ] Редирект `unicquartprivate.com` → `www.unicquartprivate.com` (301)
- [ ] `NEXT_PUBLIC_SITE_URL=https://www.unicquartprivate.com` + успешная сборка
- [ ] Supabase Site URL / Redirect URLs
- [ ] Search Console + sitemap
- [ ] `check-seo.ps1` без ошибок
- [ ] PageSpeed и OG Debugger