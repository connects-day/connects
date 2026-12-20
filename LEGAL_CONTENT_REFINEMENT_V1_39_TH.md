# LEGAL CONTENT REFINEMENT — V1.39

ปรับปรุงหน้าเอกสารกฎหมายของ connects.day จำนวน 2 หน้า

- `public/terms-of-use.html` — Terms of Use ฉบับเต็ม ครอบคลุมการใช้แพลตฟอร์ม บัญชีผู้ใช้ เนื้อหาของผู้ใช้ ทรัพย์สินทางปัญญา การเชื่อมต่อ/ธุรกรรม ค่าบริการ การระงับบัญชี ข้อจำกัดความรับผิด การระงับข้อพิพาท และช่องทางติดต่อ
- `public/privacy-center.html` — Privacy Notice ครอบคลุมประเภทข้อมูล แหล่งที่มา วัตถุประสงค์และฐานกฎหมาย การเปิดเผยข้อมูล การโอนข้อมูลระหว่างประเทศ ระยะเวลาเก็บรักษา Cookies ความปลอดภัย สิทธิของเจ้าของข้อมูล และช่องทางติดต่อ
- ปรับโครงสร้างการอ่านบน Desktop/Mobile พร้อมสารบัญลิงก์ไปยังแต่ละหัวข้อ และปรับ metadata ของหน้า

**ข้อควรตรวจสอบก่อนเผยแพร่จริง:** เนื้อหาเป็นร่างเชิงปฏิบัติการที่จัดทำจากข้อมูลและโครงสร้างที่มีในโปรเจกต์ ไม่ใช่คำปรึกษากฎหมาย ควรให้ที่ปรึกษากฎหมายตรวจสอบกับการทำงานจริงของระบบ โดยเฉพาะผู้ให้บริการโฮสต์/ยืนยันตัวตน/ชำระเงิน/วิเคราะห์ข้อมูล, cookie และ consent ที่ใช้งานจริง, ระยะเวลาเก็บข้อมูล, ช่องทางรับคำขอ PDPA และเงื่อนไขการสมัครสมาชิกหรือชำระเงิน ทั้งนี้ควรยืนยันว่าข้อจำกัดความรับผิดและข้อกำหนดผู้เยาว์สอดคล้องกับกฎหมายที่ใช้บังคับก่อนเผยแพร่


## Legal page separation and cleanup
- Keep Terms of Use at `/terms-of-use.html` and Privacy Notice at `/privacy-center.html` as separate standalone pages.
- Removed the displayed “Last updated: 20 December 2026” line from both pages.
- Removed the unavailable `tpopconnects.com` contact-channel reference; no replacement email or contact URL was invented.
- Retained cross-navigation between the two legal pages and the existing responsive layouts.
