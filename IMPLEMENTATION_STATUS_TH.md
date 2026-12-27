# V1.41 — My Workspace visual refinement
- Updated My Workspace layout to follow the supplied editorial mobile references while retaining connects.day monochrome CI.
- Added active-profile avatar to the top shortcut and horizontal media shelves using live Supabase content.
- No database or authentication changes.

# CONNECTS.DAY — Functional core repair status

วันที่ตรวจและปรับปรุง: 20 December 2026  
ฐานไฟล์: `CONNECTS_DAY_FUNCTIONAL_CORE_REPAIR.zip` ที่ผู้ใช้อัปโหลดในบทสนทนานี้

## ปรับปรุงในรุ่นนี้

### Artist Studio — เปลี่ยนจาก workspace record ทั่วไปเป็นระบบศิลปินจริง
- สร้าง/แก้ไข Artist Profile แยกจาก workspace ทั่วไป โดยใช้ `talent_profiles` และผูกกับบัญชีสมาชิกที่ล็อกอินอยู่
- กำหนด headline, biography, country, professions, skills และสถานะ private/public
- บันทึกเป็น draft และสั่ง publish โปรไฟล์เพื่อให้แสดงใน public discovery ได้
- จัดการ Music Releases ผ่าน `music_releases`
- จัดการ Portfolio / Showreel / Press Kit / External links ผ่าน `talent_portfolio_items`
- จัดการผลงานและเครดิตอาชีพผ่าน `entertainment_credits`
- เรียกดู open opportunities และส่งใบสมัครผ่าน `talent_opportunity_applications`
- โหลดข้อมูลกลับจาก Supabase จริง พร้อมลบรายการของตนเองตาม RLS

### Functional core ที่มีอยู่ในฐานไฟล์
- Global Discovery: รวม public posts, marketplace listings, published events และ open talent opportunities
- Fan Space: ค้นหาสมาชิก ติดตาม และเลิกติดตาม โดยใช้ profiles/follows
- Network Hub: สร้างและจัดการโพสต์ของตนเอง
- Listing Manager: ส่งรายการเข้าคิวตรวจสอบ และแสดงสถานะของรายการตนเอง
- Live Experiences: แสดงเฉพาะ event ที่ publish แล้ว
- Commerce & IP Market: แสดงเฉพาะ listing ที่ publish แล้ว
- Platform Control: ตรวจสิทธิ์ผ่าน `is_platform_developer()` โดยไม่เพิ่มสิทธิ์ให้ผู้ใช้
- Owner Console recovery: โหมด recovery ต้องแสดงขั้นตอนตั้งรหัสผ่านใหม่ ไม่ควรเปิด console จากการตรวจ session ก่อนเวลา

## การตรวจสอบ
- `node --check public/app.js` ผ่าน
- `npm run check` ผ่าน: ตรวจ JavaScript inline 46 บล็อกใน 20 HTML pages
- Artist Studio ใช้ schema ที่มีอยู่ใน migration `0006_global_entertainment_foundation.sql`; รุ่นนี้ไม่ได้เพิ่ม migration ใหม่

## ก่อน deploy
1. ตรวจว่า Supabase project ใช้ migrations 0001–0011 ตามลำดับที่เกี่ยวข้องแล้ว โดยเฉพาะ 0002, 0003, 0006 และ 0011
2. ตรวจ `public/config.js` ให้เป็น Project URL และ publishable/anon key ของโปรเจกต์ production เท่านั้น ห้ามใส่ service-role key
3. Deploy repository ทั้งชุด โดยคงโครงสร้าง `public/`, `supabase/`, `.github/` และ root files
4. ทดสอบด้วยบัญชีสมาชิกจริง: สร้าง Artist Profile, เพิ่ม release/portfolio/credit, publish profile และสมัคร opportunity
5. ทดสอบ Owner recovery ด้วยลิงก์ใหม่หนึ่งครั้ง และตรวจว่า Site URL / Redirect URLs ใน Supabase ตรงกับ `https://connects.day`

## ขอบเขตที่ยังไม่ควรเรียกว่า production-complete
- Payment checkout, recurring billing, payment webhooks, refunds, payouts และ commission settlement ยังไม่ใช่ระบบการเงินจริง
- Social OAuth และ publishing ต้องใช้ provider credentials, approved apps, deployed Edge Functions, callback URLs และสิทธิ์ API จากแต่ละแพลตฟอร์ม
- Analytics ใช้เฉพาะข้อมูลที่ provider ส่งกลับจริง ไม่มีการสร้างตัวเลขจำลอง
- Moderation, messaging, ticketing, booking settlement, team permissions และ CRM automation ยังต้องพัฒนาต่อ
- Legal pages เป็นเนื้อหาร่าง ต้องผ่านการตรวจทางกฎหมายก่อนเปิดให้บริการเชิงพาณิชย์

ระบบนี้จึงเป็น functional core ที่เชื่อมฐานข้อมูลจริงในส่วนที่ระบุ ไม่ใช่การรับรองว่าทุก integration ภายนอกพร้อมใช้งานโดยไม่ตั้งค่าเพิ่มเติม


## V1.16 — Unified experience and owner operations
- Unified cross-module member navigation and refreshed workspace UI.
- Member and Owner password recovery flows added/refined.
- Owner Console requires explicit sign-in after load and after password reset.
- Owner-only cross-module overview requires migration 0012.
