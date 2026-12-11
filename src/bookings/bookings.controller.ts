import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

const MAX_LIMIT = 50;

// ตรวจว่า date เป็นรูปแบบ YYYY-MM-DD ไหม (ตัวเลข 4 หลัก - 2 หลัก - 2 หลัก)
function checkDate(date: unknown) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
  }
}

// ตรวจว่า startHour เป็นจำนวนเต็มตั้งแต่ 8 ถึง 18 ไหม
function checkStartHour(startHour: unknown) {
  if (!Number.isInteger(startHour) || (startHour as number) < 8 || (startHour as number) > 18) {
    throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
  }
}

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // GET /v1/bookings?room=&date=&page=&limit=
  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    // date ที่ส่งมาต้องเป็นรูปแบบ YYYY-MM-DD ไม่งั้นตอบ 400
    if (date !== undefined) {
      checkDate(date);
    }

    // แปลง page และ limit เป็นตัวเลข แล้วตรวจขอบเขต
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    return this.bookingsService.findAll(room, date, pageNumber, limitNumber);
  }

  // GET /v1/bookings/search?q=   (ต้องอยู่ก่อน :id เสมอ)
  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  // GET /v1/bookings/3
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  // POST /v1/bookings  ได้ 201
  @Post()
  create(@Body() dto: CreateBookingDto) {
    // ตอนสร้าง ต้องตรวจ date และ startHour เสมอ
    checkDate(dto.date);
    checkStartHour(dto.startHour);
    return this.bookingsService.create(dto);
  }

  // PATCH /v1/bookings/3  ได้ 200
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookingDto) {
    // ตอนแก้ไข ตรวจเฉพาะช่องที่ส่งมา
    if (dto.date !== undefined) {
      checkDate(dto.date);
    }
    if (dto.startHour !== undefined) {
      checkStartHour(dto.startHour);
    }
    return this.bookingsService.update(id, dto);
  }

  // DELETE /v1/bookings/3  ได้ 204 ไม่มี body
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}
