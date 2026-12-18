# Publishing Engine & Metrics Collector — connects.day V1.4

## สิ่งที่เพิ่ม
- Migration `0008_publishing_and_metrics.sql`: คิวโพสต์, ประวัติแต่ละ attempt และ metric snapshots แบบมี timestamp
- Edge Function `social-publishing`: `capabilities`, `create`, `list`, `publish`, `check_status` (TikTok) และ `metrics`
- หน้า `publishing.html`: สร้างงานโพสต์, ดูสถานะ, สั่ง publish/retry และเก็บ metrics
- ใช้ token ที่เข้ารหัสไว้ใน `social_connections` ฝั่ง server เท่านั้น; browser ไม่ได้รับ access/refresh token
- ใช้ idempotency key ป้องกันการสร้าง job ซ้ำจากการส่งคำขอซ้ำ

## ข้อกำหนดก่อนติดตั้ง
1. ต้องติดตั้ง migrations `0001` ถึง `0007` และตั้งค่า OAuth V1.3 ให้ใช้งานได้ก่อน
2. ห้ามนำ service-role/secret key หรือ provider client secret ไปไว้ใน `public/config.js`
3. ตั้ง Supabase Function secrets: `SITE_ORIGIN=https://connects.day`, `SOCIAL_TOKEN_ENCRYPTION_KEY` (base64 ของ random 32 bytes) และ `META_GRAPH_API_VERSION` (Graph API version ที่เปิดใช้กับ Meta app ของคุณ)
4. Provider OAuth scopes ต้องครอบคลุมการ publish/metrics ที่จะใช้จริง และต้องผ่าน app review/audit ตามข้อกำหนดของแต่ละเจ้า

## Deploy
```bash
# ตรวจสอบ migration history ก่อน ห้ามรันซ้ำ/ข้าม migration ที่ยังไม่ติดตั้ง
supabase db push

supabase functions deploy social-publishing --no-verify-jwt
```

ตรวจว่า `supabase/config.toml` มี `[functions.social-publishing] verify_jwt = false` แล้ว (ฟังก์ชันตรวจ Supabase user JWT ภายในเอง)

## Capability ที่เปิดใน V1.4
| Platform | Publishing | Metrics |
|---|---|---|
| Instagram | Image post ผ่าน public HTTPS media URL และ Instagram Professional account | Media insights ตามสิทธิ์/ชนิดสื่อที่ Meta อนุญาต |
| TikTok | Video Direct Post ผ่าน verified-domain URL; ต้องเลือก privacy ที่ Creator Info คืนมา | Video query หลังมี video ID ที่ใช้ได้ |
| X | Text post | Public metrics ตาม scopes/access tier |
| Facebook | ยัง block ไว้จนกว่าจะมี Page-specific picker/token ที่ถูกต้อง | ยังไม่เปิด |
| YouTube | ยัง block การ upload จนกว่าจะเพิ่ม resumable binary worker | ยังไม่เปิดใน UI/flow นี้ |
| SoundCloud | ยัง block การ upload จนกว่าจะเพิ่ม multipart audio worker และ refresh-token lifecycle | ยังไม่เปิดใน UI/flow นี้ |

งานที่ระบบยังทำไม่ได้จะถูกบันทึกเป็น failed พร้อมเหตุผล ไม่ถูกแสดงเป็น published. TikTok Direct Post อาจถูกจำกัดเป็น private จนกว่าแอปจะผ่าน audit; ต้องใช้ creator privacy options และ status polling ตาม API

## วิธีทดสอบหลัง deploy
1. Sign in ที่ `https://connects.day/social-connections.html` แล้วเชื่อมบัญชีที่ได้รับอนุญาต
2. เปิด `https://connects.day/publishing.html`
3. ทดลองด้วยโพสต์ทดสอบที่ผู้ใช้ยืนยันเองเท่านั้น (การกด Publish จะส่งคำขอไปยังแพลตฟอร์มจริง)
4. ตรวจ `social_publish_jobs`, `social_publish_attempts` และ `social_metrics_snapshots` ใน Supabase
5. ตรวจ provider developer console สำหรับ scopes, app review, quota, webhook/status และข้อผิดพลาด

## ขอบเขตที่ยังไม่ใช่ production-complete
- ยังไม่มี scheduler/cron worker สำหรับปล่อยโพสต์ตามเวลาอัตโนมัติ; ผู้ใช้ต้องกด Publish ในหน้า Publishing Studio เมื่อถึงเวลา
- TikTok status polling เป็น manual ผ่านปุ่ม Check platform status
- ยังไม่มี Facebook Page picker, YouTube resumable uploader, SoundCloud multipart uploader
- ยังไม่มี token refresh/revocation worker, webhook ingestion, retry backoff อัตโนมัติ หรือ metrics schedule
- ยังไม่ได้ map metric snapshots เข้าโมดูล Intelligence / Performance / Reports เดิม; migration แยกเก็บข้อมูลไว้ก่อนเพื่อป้องกันการเขียนทับ schema เดิม
- ยังไม่ได้ deploy migration/function หรือทดสอบ OAuth/publish กับ credentials จริงใน environment ของเจ้าของระบบ


## V1.5: เชื่อม Performance และ Reports ด้วยข้อมูลชุดเดียวกัน

1. ตรวจสอบว่า Migration `0001` ถึง `0008` ถูกใช้งานใน Supabase project นี้แล้ว จากนั้นจึงรัน `supabase/migrations/0009_unified_performance_reporting.sql` เพียงครั้งเดียว
2. Deploy Edge Function `social-publishing` เวอร์ชันใหม่
3. Deploy ไฟล์ใน `public/` รวมหน้า `performance-reports.html`
4. เปิด `https://connects.day/performance-reports.html` หลังเข้าสู่ระบบ

หน้า Performance และรายงานที่บันทึกใช้ server-side aggregation ชุดเดียวกัน โดยอ่าน Publishing Jobs และ Metric Snapshots ล่าสุดจากฐานข้อมูล รายงานที่บันทึกเป็น immutable snapshot ณ เวลาที่สร้าง ไม่ใช่ตัวเลขตัวอย่าง ส่วนโพสต์ที่ยังไม่มี snapshot จะถูกแสดงว่าไม่มีข้อมูล Metrics และไม่นับเป็นข้อมูลที่เก็บจาก Provider

การรวม Views/Plays, Reach และ Engagements เป็นผลรวมเชิงปฏิบัติการเท่านั้น เนื่องจากแต่ละแพลตฟอร์มมีนิยามและสิทธิ์การเข้าถึง Metrics ต่างกัน ห้ามใช้ตัวเลขรวมข้ามแพลตฟอร์มแทนรายงานที่ผ่านการรับรองจากแต่ละ Provider
