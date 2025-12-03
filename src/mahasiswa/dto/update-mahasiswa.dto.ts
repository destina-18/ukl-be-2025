import { PartialType } from "@nestjs/mapped-types";
import { IsNotEmpty, IsString } from "class-validator";
import { CreateMahasiswaDto } from "./create-mahasiswa.dto";

export class UpdateMahasiswaDto extends PartialType(CreateMahasiswaDto){}