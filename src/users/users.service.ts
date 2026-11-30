import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { User } from './interfaces/user.interfaces';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {

  private users: User[] = [
    {
      userId: '1001',
      userName: 'John Doe',
      dateOfBirth: '2000-05-15',
      email: 'john@example.com',
    },
    {
      userId: '1002',
      userName: 'Jane Smith',
      dateOfBirth: '1999-08-20',
      email: 'jane@example.com',
    },
    {
      userId: '1003',
      userName: 'Peter James',
      dateOfBirth: '2001-03-10',
      email: 'peter@example.com',
    },
    {
      userId: '1004',
      userName: 'Mary Johnson',
      dateOfBirth: '1998-12-25',
      email: 'mary@example.com',
    },
    {
      userId: '1005',
      userName: 'David Williams',
      dateOfBirth: '2002-07-05',
      email: 'david@example.com',
    },
  ];

  // Get all users
  findAll(): User[] {
    return this.users;
  }

  // Create a new user
  create(createUserDto: CreateUserDto) {

    const existingUser = this.users.find(
      user => user.userId === createUserDto.userId
    );

    if (existingUser) {
      throw new ConflictException('User ID already exists');
    }

    this.users.push(createUserDto);

    return {
      message: 'User was created successfully',
    };
  }

  // Get a user by ID
  findOne(userId: string): User {

    const user = this.users.find(
      user => user.userId === userId
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  // Get a user by date of birth
  findByDateOfBirth(dateOfBirth: string): User {

    const user = this.users.find(
      user => user.dateOfBirth === dateOfBirth
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
}