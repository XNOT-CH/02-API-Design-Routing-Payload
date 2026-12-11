// ข้อมูลที่ต้องส่งมาตอนสร้างการจองใหม่ (ต้องครบทุกช่อง ไม่มี id)
export class CreateBookingDto {
  room: string;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}
