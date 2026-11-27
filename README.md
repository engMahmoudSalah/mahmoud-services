# محمود صلاح · صفحة الخدمات (mahmoud-services)

صفحة خدمات عربية (RTL) لاستقبال طلبات المشاريع، شغالة على Cloudflare Workers بدون أي اعتماد على Durable Objects.

**Live:** https://services.mahmodsalah.workers.dev

## الفكرة

الزائر بيعرف الخدمات، وبعدين يبعت طلب من 4 خانات: الاسم، وسيلة التواصل، وصف المشروع، الميزانية.
الطلب بيتخزن على السيرفر، ومحمود بيشوفه من لوحة تحكم محمية بمفتاح.

## الصفحات والمسارات

| Route | إيه هي |
| --- | --- |
| `/` | الصفحة الرئيسية + فورم الطلب |
| `/by-mahmoud` | كل مشاريع محمود بوصف قصير ولينك |
| `/admin` | لوحة الطلبات (مفتاح إدارة) |
| `POST /api/request` | استقبال الطلب (JSON) |
| `POST /api/admin` | `list` / `update` / `delete` بترويسة `x-admin-key` |
| `/health` | فحص سريع |
| `/robots.txt`, `/sitemap.xml` | SEO |

## التخزين

الكود بيشتغل على وضعين:

1. **D1** لو فيه binding اسمه `DB` (المستحسن: 100 ألف كتابة في اليوم على الخطة المجانية).
2. **KV** لو فيه binding اسمه `REQUESTS` (1000 كتابة في اليوم لكل الحساب، وبتتشارك مع باقي المواقع).

التبديل تلقائي: أول ما `DB` يتربط، الطلبات الجديدة تروح عليه. الجداول المطلوبة:

```sql
CREATE TABLE requests (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, contact TEXT NOT NULL, project TEXT NOT NULL,
  budget TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new', at TEXT NOT NULL,
  ip TEXT, country TEXT, ua TEXT, ref TEXT, updated TEXT
);
CREATE INDEX idx_requests_at ON requests(at DESC);
CREATE TABLE rate (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL);
```

لو التخزين وقع (زي ما بيحصل لما حصة الكتابة تخلص)، الفورم بيقول للزائر يبعت على الإيميل بدل ما الطلب يضيع.

## متغيرات البيئة

| Name | إيه هي |
| --- | --- |
| `ADMIN_KEY` | مفتاح لوحة التحكم (secret) |
| `NOTIFY_WEBHOOK` | اختياري: لو مضبوط، كل طلب جديد بيتبعت له كـ JSON فيه `text` (بيشتغل مع بوت تليجرام أو أي ويبهوك) |

## الحماية

- حد أقصى 3 طلبات في الساعة من نفس الجهاز، و60 للصفحة كلها.
- خانة مخفية (honeypot) وشرط إن الزائر قعد في الصفحة 4 ثواني على الأقل.
- تحقق من طول ومحتوى كل خانة، والميزانية لازم تكون من القيم المسموحة.
- لوحة التحكم: مقارنة مفتاح ثابتة الوقت وحد للمحاولات.
- Security headers: CSP, X-Frame-Options, nosniff, referrer-policy.

## التشغيل محلياً

```bash
npx wrangler dev
```

## النشر

```bash
npx wrangler deploy
```

أو عن طريق API:

```bash
curl -X PUT "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/workers/scripts/services" \
  -H "Authorization: Bearer $CF_TOKEN" \
  -F 'metadata=@metadata.json;type=application/json' \
  -F 'worker.js=@worker.js;type=application/javascript+module'
```

## الشكل

ورق دافي، خطوط عربية (Baloo Bhaijaan 2 و IBM Plex Sans Arabic)، شخصية كرتونية SVG مرسومة بالإيد، أيقونات خطية، بدون إيموجي وبدون أي مكتبة UI خارجية.
