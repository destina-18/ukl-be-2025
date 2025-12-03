import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
    UseGuards,
} from '@nestjs/common';
import { MahasiswaService } from './mahasiswa.service';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';
import { JwtAuthGuard } from '../auth/jwt-auth-guard';
import { RolesGuard } from '../auth/roles-guard';
import { Roles } from '../auth/roles.decorator';
import { PilihMatakuliahDto } from 'src/krs/dto/pilih-matakuliah.dto';

@Controller('mahasiswa')
@UseGuards(JwtAuthGuard)

export class MahasiswaController {
    constructor(private readonly mahasiswaService: MahasiswaService) { }

    @Post()
    create(@Body() dto: CreateMahasiswaDto) {
        return this.mahasiswaService.create(dto);
    }

    @Get()
    findAll() {
        return this.mahasiswaService.findAll();
    }

    @Put(':nim')
    update(@Param('nim') nim: string, 
    @Body() dto: UpdateMahasiswaDto) {
        return this.mahasiswaService.update(nim, dto);
    }

    @Delete(':nim')
    remove(@Param('nim') nim: string) {
        return this.mahasiswaService.remove(nim);
    }

    @Post('pilih-matakuliah')
    pilihMatkul(@Body() dto: PilihMatakuliahDto) {
        return this.mahasiswaService.pilihMatakuliah(dto);
    }

    @Post('jadwal')
    lihatJadwal(@Body('Mahasiswa_id') mahasiswa_id: number) {
        return this.mahasiswaService.lihatJadwal(mahasiswa_id);
    }
}
