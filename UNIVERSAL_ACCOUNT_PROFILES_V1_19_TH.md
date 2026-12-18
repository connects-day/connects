# connects.day — Universal Account + Multiple Profiles (V1.19)

## แนวคิดระบบ
- `login.html` ยังคงเป็นหน้า Authentication เท่านั้น (Sign in / Create account / Social Login)
- หนึ่ง Supabase Auth user = หนึ่ง Account
- หนึ่ง Account สามารถมีหลาย `member_profiles` ได้: `fan`, `artist`, `creator`, `brand_business`
- Brand & Business จะสร้าง Organization และ Organization Owner Membership ประกอบด้วย
- `member-workspace.html` เป็นหน้ารวมโปรไฟล์และสลับ Active Profile
- `onboarding.html` เป็นหน้าเลือกประเภทและสร้าง Profile ครั้งแรก หรือเพิ่ม Profile ภายหลัง
- Discover และ Experiences ยังคงเป็นพื้นที่ใช้งานร่วมกัน ไม่ใช่ Account Type

## ลำดับการทำงาน
1. ผู้ใช้สมัครหรือเข้าสู่ระบบผ่าน `public/login.html`
2. หลังยืนยันตัวตน Supabase จะพาไป `public/member-workspace.html`
3. หากยังไม่มี `member_profiles` ระบบพาไป `public/onboarding.html`
4. เมื่อสร้าง Profile สำเร็จ ระบบบันทึก `preferred_profile_id` และพากลับ Workspace
5. Login ครั้งต่อไปจะกลับ Workspace โดยไม่ต้องสร้าง Profile ซ้ำ
6. เพิ่ม Profile ได้จากปุ่ม `Add profile` ใน Workspace

## วิธีอัปเดต Supabase
1. เปิด Supabase Dashboard > SQL Editor
2. สำหรับฐานข้อมูลที่ติดตั้ง migrations 0001–0009 ของโปรเจกต์นี้แล้ว ให้รันเฉพาะ `supabase/migrations/0010_universal_accounts_profiles.sql`
3. Migration นี้เป็นแบบ additive: เพิ่ม `member_profiles` และ `account_settings` โดยไม่ลบหรือเขียนทับ `public.profiles` เดิม
4. Deploy ไฟล์เว็บไซต์ทั้งหมดจากโฟลเดอร์ `public/` ไปยัง GitHub Pages / hosting เดิม
5. ตรวจสอบ `public/config.js` ว่ามี Supabase Project URL และ Publishable Key ที่ถูกต้อง

> หากโปรเจกต์ Supabase ปัจจุบันยังไม่ได้ติดตั้ง migrations 0001–0009 ห้ามรัน migration 0010 เดี่ยว ๆ เพราะอ้างอิงตาราง `organizations` และ `auth.users` ตามโครงสร้างเดิม ให้ตรวจสอบฐานข้อมูลและติดตั้ง migrations เดิมตามลำดับก่อน

## ขอบเขตที่ทำงานในเวอร์ชันนี้
- Email/password และ OAuth ยังคงใช้ Supabase Auth เดิม
- สร้าง Fan, Artist, Creator และ Brand & Business Profile ได้
- สร้างหลาย Profile ต่อ Account และเลือก Active Profile ได้
- Organization owner ถูกเพิ่มเป็นสมาชิก role `owner`
- RLS จำกัดการสร้าง/แก้ไข/ลบ Profile ให้เจ้าของบัญชี และเปิดอ่านเฉพาะ Profile ที่ public + active
- สถานะ Verification เริ่มต้นเป็น `unverified`; ไม่มีการให้ Verified อัตโนมัติ

## ยังไม่รวม / ต้องพัฒนาต่อ
- หน้าจัดการแก้ไข Profile และลบ/Archive Profile แบบเต็ม
- ระบบ Claim Profile, เอกสาร KYC และ Admin Verification Queue
- การเชิญทีมด้วย Email, การตอบรับคำเชิญ และ granular organization permissions
- การเชื่อม Profile กับ Discover, Follow, Events และ Marketplace ด้วย `member_profiles.id`
- การจัดการสิทธิ์ผู้ใช้หลายคนใน Organization อย่างละเอียด

## หมายเหตุการย้ายข้อมูล
ตาราง `public.profiles` เดิมยังคงอยู่เพื่อไม่ทำให้ฟีเจอร์เก่าที่อ้างอิง `profiles.id` เสียหาย ระบบใหม่ใช้ `member_profiles` เป็นชั้นตัวตนหลายโปรไฟล์แยกต่างหาก จึงไม่ควรลบตารางเดิมหรือเปลี่ยน foreign key เดิมในรอบนี้
