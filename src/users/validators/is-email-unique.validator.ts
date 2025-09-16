import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
  //registerDecorator,
  //ValidationOptions,
} from 'class-validator';
import { Injectable } from '@nestjs/common';
import { UsersService } from '../users.service';

@ValidatorConstraint({ async: true })
@Injectable()
export class IsEmailAlreadyExist implements ValidatorConstraintInterface {
  constructor(private readonly usersService: UsersService) {}

  async validate(email: string) {
    console.log(email);
    const user = await this.usersService.findByEmail(email);
    console.log('user=', user);
    return !user; // valid if email does not exist
  }

  defaultMessage(args: ValidationArguments) {
    return `Email ${args.value} already exists. Choose another one.`;
  }
}

// export function IsEmailUnique(validationOptions?: ValidationOptions) {
//   return function (object: object, propertyName: string) {
//     registerDecorator({
//       target: object.constructor,
//       propertyName,
//       options: validationOptions,
//       constraints: [],
//       validator: IsEmailAlreadyExist,
//     });
//   };
// }
