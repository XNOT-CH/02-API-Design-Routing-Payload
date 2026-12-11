// ข้อมูลที่ส่งมาตอนแก้ไข (ส่งมาเฉพาะช่องที่จะแก้ก็ได้)
export class UpdateBookingDto {
  room?: string;
  bookedBy?: string;
  date?: string;
  startHour?: number;
  hours?: number;
}
