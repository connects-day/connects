# ตั้งค่า Developer / Owner Login สำหรับ CONNECTCS

ระบบนี้ใช้บัญชี Supabase Auth เดียวกับหน้า Login ปกติ แต่สิทธิ์ Developer/Owner จะถูกกำหนดแยกในตาราง `platform_developers` และตรวจสอบผ่านฟังก์ชันฝั่งฐานข้อมูล `is_platform_developer()` เท่านั้น ผู้สมัครสมาชิกทั่วไปไม่สามารถกำหนดสิทธิ์นี้เองได้

## ขั้นตอนเปิดใช้ครั้งแรก
1. ตั้งค่า `SUPABASE_URL` และ `SUPABASE_PUBLISHABLE_KEY` (หรือ legacy anon key) ใน `public/config.js` ห้ามใส่ service_role key หรือ database password ในไฟล์หน้าเว็บ
2. ใน Supabase SQL Editor ให้รัน migration ตามลำดับที่ยังไม่ได้รัน โดย migration ใหม่นี้คือ `supabase/migrations/0011_platform_developer_access.sql`.
3. สร้างบัญชีผ่าน `/login.html` ด้วยอีเมลที่คุณเป็นเจ้าของ และยืนยันอีเมลให้เรียบร้อย
4. กลับไปที่ Supabase SQL Editor แล้วรันคำสั่งด้านล่าง โดยแทนที่อีเมลด้วยอีเมลบัญชีที่เพิ่งสมัคร:

```sql
insert into public.platform_developers (user_id, access_level)
select id, 'owner' from auth.users where lower(email) = lower('YOUR_OWNER_EMAIL')
on conflict (user_id) do update set access_level = excluded.access_level;
```

5. เข้าหน้า `/developer-console.html` แล้ว Sign in ด้วยอีเมล/รหัสผ่านบัญชีเดิม

## ข้อควรทราบ
- ZIP นี้ไม่มีและไม่ควรมีรหัสผ่าน Owner ที่ฝังไว้ในโค้ด
- ก่อนตั้งค่า Supabase และ bootstrap อีเมล Owner หน้า Developer Console จะแสดงสถานะยังไม่ได้ตั้งค่า/ยังไม่มีสิทธิ์ ไม่ได้เปิดให้ทุกคนเข้าได้
- การให้สิทธิ์ Owner ต้องทำจาก Supabase SQL Editor โดยผู้มีสิทธิ์เข้าถึงโปรเจกต์เท่านั้น
- Developer Console เป็นจุดเริ่มต้นสำหรับทดสอบสถานะบัญชีและทางลัดไปยัง workspace/pages ที่มีอยู่ ไม่ได้ทำให้ API integrations, publishing automation, payments หรือ analytics pipelines ที่ยังไม่เชื่อมต่อกลายเป็นระบบ production โดยอัตโนมัติ


## เมนูทดสอบใน Owner Console
หลังเข้าสู่ระบบที่ `/developer-console.html` จะพบทางลัดไปยังพื้นที่หลัก:
- Discover: `/global-discovery.html`
- Fan: `/fan-economy.html`
- Artist: `/onboarding.html` (ทดสอบขั้นตอนเลือกบทบาทและสร้างโปรไฟล์)
- Creator: `/creator-studio.html`
- Experiences: `/live-experiences.html`
- Brand & Business: `/listing-manager.html`

และเมนูระบบประกอบด้วย Network Workspace, Global Entertainment, Commerce & IP Market, Social Connections, Publishing Studio, Performance & Reports และ Platform Control

หมายเหตุ: Owner Console เป็นศูนย์รวมทางเข้าและตรวจสอบสิทธิ์ ไม่ได้ทำให้ฟังก์ชันที่ยังต้องพึ่ง API ภายนอกหรือการตั้งค่า Supabase/Provider ทำงานจริงโดยอัตโนมัติ
