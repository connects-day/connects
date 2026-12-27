# CONNECTS.DAY — Full System Audit & Structural Repair V1.42

วันที่ตรวจ: 27 ธันวาคม 2026  
ฐานที่ตรวจ: `CONNECTS_DAY_WORKSPACE_EXPERIENCE_V1_41.zip`

## ขอบเขตที่ตรวจ
- โครงสร้าง repository และไฟล์ public ทั้งหมด
- HTML entry points, local links, asset references และ clean routes
- JavaScript module `public/app.js`, workspace failsafe และ inline scripts
- CSS workspace หลายรุ่นที่ถูก append สะสม
- Supabase migrations 0001–0015 และชื่อ table / view / RPC ที่ frontend เรียกใช้
- Social OAuth / Publishing / Performance function foundations และข้อจำกัดที่ระบุในเอกสารเดิม

## สิ่งที่แก้ใน V1.42
1. เพิ่ม CSS guardrail ท้ายไฟล์ `workspace-experience.css` ให้ `.header` ของหน้า Member Workspace ถูกจำกัดความกว้าง Sidebar บน desktop อย่างชัดเจน และใช้ bottom navigation บนมือถือ โดยไม่ปล่อยให้กฎเก่าขยาย header เต็มหน้าจอ
2. บังคับให้ nav, header actions, main content และ profile cards ของหน้า `/member-workspace` ใช้ sizing ที่ไม่ล้นหรือจัดกลางผิดตำแหน่ง
3. เพิ่ม reduced-motion handling ในชั้น workspace
4. เพิ่มการตรวจ error จาก Supabase session ในหน้า Member Workspace และไม่ redirect ไปหน้า login หาก session request ล้มเหลว
5. เพิ่มสถานะผิดพลาดที่ชัดเจนเมื่อ Sign out ไม่สำเร็จ แทนการ redirect โดยไม่ตรวจผล
6. ป้องกัน formatter ราคาจากล้มเหลวเมื่อ currency หรือค่าราคาในฐานข้อมูลไม่ถูกต้อง
7. เพิ่ม migration `0016_workspace_integrity_and_privacy.sql` เพื่อปิดช่องโหว่ระดับข้อมูลตามรายละเอียดด้านล่าง
8. เพิ่ม cache version เป็น V1.42 สำหรับ app, workspace CSS และ failsafe ที่ใช้งานใน HTML pages

## ผลตรวจพบที่ต้องแก้ระดับฐานข้อมูล

### A. Marketplace moderation
ก่อนหน้านี้ policy ของเจ้าของ listing อนุญาตให้อัปเดตแถวของตนเองโดยไม่จำกัดคอลัมน์ จึงมีความเสี่ยงที่เจ้าของจะเปลี่ยนสถานะเป็น `published` เองได้ Migration 0016 เพิ่ม guard ให้เจ้าของส่งกลับเป็น `pending_review` หรือยกเลิกการเผยแพร่ได้ แต่การ publish ต้องผ่าน moderator ที่ได้รับอนุญาต

### B. Member profile integrity
เจ้าของ member profile มี policy update ของตนเอง จึงต้องป้องกันการแก้ `verification_status`, `profile_type`, `user_id` และ `organization_id` โดยตรง Migration 0016 เพิ่ม trigger ป้องกันการเปลี่ยนข้อมูลเหล่านี้โดยผู้ใช้ทั่วไป

### C. Active profile ownership
`account_settings.preferred_profile_id` เป็น foreign key ไปยัง member_profiles แต่ foreign key อย่างเดียวไม่ได้ยืนยันว่า profile นั้นเป็นของบัญชีเดียวกัน Migration 0016 เพิ่ม trigger ตรวจเจ้าของ profile ก่อนเปลี่ยน active profile

### D. Booking permissions
policy เดิมอนุญาตให้ผู้เข้าร่วมแก้ไข booking ได้กว้างเกินไป Migration 0016 ทำให้ participant IDs และ post ID เปลี่ยนไม่ได้ และจำกัด transition ของสถานะตามบทบาท requester / host

### E. Poll vote privacy and integrity
policy เดิมเปิดให้ public อ่านแถว vote ซึ่งมี `voter_id` และ insert policy ไม่ตรวจว่า option อยู่ใน poll เดียวกัน Migration 0016 ปิด public row-level read, ตรวจความสัมพันธ์ option/post และให้ผลโหวตผ่าน RPC แบบ aggregate ที่ไม่คืน voter identity

## สิ่งที่ยืนยันได้จาก static audit
- ZIP ต้นฉบับมีไฟล์ 116 รายการ
- `npm run check` ผ่าน: ตรวจ inline JavaScript 62 blocks ใน 21 HTML pages
- `node --check` สำหรับ `public/app.js` ผ่าน
- `node --check` สำหรับ `public/workspace-failsafe.js` ผ่าน
- Frontend table / RPC references ตรวจเทียบกับ migration catalog แล้ว ไม่พบชื่อ table หรือ RPC ที่อ้างถึงแต่ไม่มี migration/function รองรับ (bucket และ view ถูกแยกตรวจตามประเภท)
- Clean URL redirects มี route สำหรับหน้า HTML หลักที่ตรวจพบ

## ข้อจำกัดและงานที่ยังต้องทดสอบบน Supabase จริง
Static audit ไม่สามารถยืนยัน login จริง, RLS runtime, OAuth provider approval, scheduled publishing, provider metric ingestion, email delivery, หรือการทำงานของ Edge Functions บน project ที่ deploy อยู่ได้

เอกสารเดิมของ repository ระบุไว้แล้วว่า payment checkout, webhook entitlement activation, scheduled publishing automation และ provider execution ยังขึ้นกับ credentials, scopes, app review และ server-side workers ที่ต้อง deploy แยกต่างหาก จึงไม่ควรโฆษณาว่าฟังก์ชันเหล่านี้ live แล้วจากการมี UI หรือ migration เพียงอย่างเดียว

## ขั้นตอน Deploy ที่จำเป็น
1. สำรองฐานข้อมูลก่อนเปลี่ยนแปลง
2. ตรวจสอบว่า migrations 0001–0015 ถูก apply แล้ว
3. Apply `supabase/migrations/0016_workspace_integrity_and_privacy.sql` ใน Supabase SQL Editor
4. Deploy ไฟล์ `public/` ทั้งชุดจาก ZIP นี้ ไม่ใช่อัปโหลดเฉพาะ CSS
5. ทดสอบ login, profile switch, sign out, Discover, Community post/like/delete, Listing submission/moderation, poll vote, booking update, Social OAuth และ Performance Reports ด้วยบัญชีทดสอบที่มีสิทธิ์ต่างกัน

**สำคัญ:** Migration 0016 เป็น additive migration ไม่ได้ลบข้อมูลเดิม แต่ต้องทดสอบกับ staging ก่อน production โดยเฉพาะ booking status transitions และ moderator permissions
