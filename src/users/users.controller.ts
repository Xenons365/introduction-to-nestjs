import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
} from '@nestjs/common';

import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {

  constructor(private readonly usersService: UsersService) {}

  // GET /users
  // GET /users?dateOfBirth=2000-05-15
  @Get()
  findAll(@Query('dateOfBirth') dateOfBirth?: string) {

    if (dateOfBirth) {
      return this.usersService.findByDateOfBirth(dateOfBirth);
    }

    return this.usersService.findAll();
  }

  // POST /users
  @Post()
  create(@Body() createUserDto: CreateUserDto) {

    return this.usersService.create(createUserDto);
  }

  // GET /users/:userId
  @Get(':userId')
  findOne(@Param('userId') userId: string) {

    return this.usersService.findOne(userId);
  }
}