# CONNECTS.DAY V1.25 — Mobile spacing & layout refinement

ปรับจาก source V1.24 (ซึ่งต่อยอดจาก V1.23) โดยเน้นระยะห่างและจังหวะการอ่านบนมือถือทุกหน้าที่ใช้ `public/styles.css` กลาง

## รายการปรับ
- ปรับขอบซ้าย/ขวาและความกว้างคอนเทนต์ให้สัมพันธ์กับจอมือถือ
- ปรับขนาดหัวข้อ H1–H3 ด้วย responsive clamp และ line-height
- เพิ่ม line-height ของข้อความเพื่อให้อ่านง่ายขึ้น
- ปรับระยะ Hero, Section และหัวข้อ Section ให้มี rhythm สม่ำเสมอ
- จัดกลุ่ม CTA ให้ wrap ได้ ไม่ดันหน้าจอล้น
- ปรับ Grid การ์ดหลักให้เรียงหนึ่งคอลัมน์บนมือถือ พร้อม gap ที่สม่ำเสมอ
- ป้องกัน media, form controls และ footer ล้น viewport
- เพิ่ม breakpoint สำหรับจอแคบไม่เกิน 390px
- อัปเดต deployment-version เป็น V1.25

## Validation
- `node scripts/check-inline-scripts.mjs` ผ่าน: 45 inline JavaScript blocks / 19 HTML pages
- ตรวจสอบ ZIP หลังสร้าง
- ยังไม่ได้ทำ visual regression test บนอุปกรณ์จริงหรือ browser emulator
