# CONNECTS.DAY V1.44 — Detailed Runtime & Workspace Repair

วันที่: 27 ธันวาคม 2026  
ฐาน: CONNECTS.DAY V1.43 Runtime Reliability

## เป้าหมายของรอบนี้
แก้ปัญหาความทนทานของ Runtime และความขัดแย้งของ Layout ที่ทำให้หน้า Workspace แสดงผลหรือเชื่อมต่อบริการไม่สม่ำเสมอ โดยคงไฟล์และโครงสร้างระบบเดิมไว้

## การแก้ไขในโค้ด

### 1. Supabase SDK loading สำหรับหน้า Standalone
- เพิ่ม `public/supabase-loader.js`
- โหลด Supabase UMD SDK จาก jsDelivr และ fallback ไปยัง unpkg
- จำกัดเวลาการโหลดแต่ละแหล่งและล้าง timer เมื่อสำเร็จ/ล้มเหลว
- ส่งสถานะผ่าน `window.CONNECTS_SUPABASE_READY` และ `connects:supabase-unavailable`
- เชื่อมใช้กับ Login, Onboarding, Member Workspace, Developer Console, Publishing, Performance Reports และ Social Connections
- ไม่ฝังคีย์ลับใน Loader; ใช้เฉพาะ public publishable/anon key จาก `config.js`

### 2. Member Workspace layout isolation
- เพิ่ม CSS เฉพาะหน้าใน `member-workspace.html` เพื่อไม่ให้ selector ของ Global Navigation เปลี่ยน Sidebar เป็นแผงเต็มหน้าจอ
- Desktop: Sidebar ซ้ายแบบคงที่, เนื้อหาหลักและ Footer เว้นพื้นที่ตามความกว้าง Sidebar
- Mobile: Navigation เป็นแถบล่างเลื่อนแนวนอนได้ พร้อม safe-area padding
- จำกัดกฎไว้ภายใต้ `body.cd-workspace-ui` และโครงสร้างหน้า Member Workspace เท่านั้น

### 3. Member Workspace runtime
- เพิ่ม timeout สำหรับการตรวจ Session, โหลด Member Profiles และอ่าน Account Settings
- เพิ่ม Retry action เมื่อโหลด Workspace ไม่สำเร็จ
- รอการบันทึกการเปลี่ยน Active Profile ให้เสร็จก่อนโหลดข้อมูลใหม่
- เพิ่ม timeout และข้อความผิดพลาดสำหรับ Sign out

### 4. Login reliability
- รอ SDK loader ก่อนสร้าง Supabase client
- เพิ่ม try/catch/finally สำหรับ Sign in, Sign up, Password Reset และ OAuth
- ป้องกันการกด Submit ซ้ำระหว่างคำขอ
- คืนสถานะปุ่มเมื่อเกิดข้อผิดพลาดเครือข่าย

### 5. Cache consistency & QA
- อัปเดต cache references ของ app, config, loader, workspace CSS และ failsafe เป็น V1.44
- เพิ่ม `scripts/check-integrity.mjs` ตรวจ duplicate static IDs, local script/style assets, internal routes และ public-key hygiene
- เพิ่ม Syntax check สำหรับ Supabase loader

## ขอบเขตที่ตั้งใจไม่เปลี่ยน
- ไม่แก้หรือลบข้อมูลใน Supabase
- ไม่เพิ่ม Migration ใหม่ และไม่เปลี่ยน Schema/RLS ในรอบนี้
- ไม่เปลี่ยน provider credentials, OAuth scopes หรือ production secrets
- ไม่แทนที่ Workflow ที่ยังไม่มี Backend ด้วยข้อมูลจำลอง

## ข้อจำกัดการรับรอง
Static QA ผ่าน ไม่ได้แปลว่า Production E2E ผ่าน ต้องทดสอบบน Staging/Production ที่ได้รับอนุญาต โดยเฉพาะ Authentication, RLS, Storage, OAuth, Edge Functions และ Provider API
