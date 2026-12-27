# CONNECTS.DAY V1.43 — Runtime Reliability Patch

วันที่: 27 ธันวาคม 2026
ฐาน: CONNECTS_DAY_FULL_SYSTEM_AUDIT_V1_42.zip

## สิ่งที่แก้ไข

1. ปรับ timeout helper สำหรับการโหลด Supabase JS SDK ให้ clear timer เมื่อสำเร็จ/ล้มเหลว ลด timer ค้างหลังโหลดเสร็จ
2. ปรับการตรวจ session ให้ timeout แบบชัดเจนและไม่แปลง network error เป็น session ว่างโดยไม่ตั้งใจ
3. รวมการออกจากระบบผ่าน helper เดียว รองรับทั้ง navigation logout และ header logout, ป้องกันการกดซ้ำ, จัดการ timeout/error และ redirect หลัง Supabase ยืนยันผลเท่านั้น
4. อัปเดต cache-busting references เป็น V1.43
5. เพิ่ม runtime static checks สำหรับ ES module syntax, failsafe script syntax และ cache version consistency

## ผลทดสอบที่ทำในเครื่อง

- Inline JavaScript syntax checks
- `public/app.js` ES module syntax check
- `public/workspace-failsafe.js` syntax check
- Cache version references across HTML pages
- ZIP integrity

## ข้อจำกัด

นี่เป็น reliability patch และ static QA ไม่ใช่การรับรอง Production. ยังต้องทดสอบ Supabase RLS/runtime, OAuth, uploads/storage, Edge Functions, provider APIs และ workflows ด้วยบัญชี staging/production ที่ได้รับอนุญาตก่อนเปิดใช้จริง.
