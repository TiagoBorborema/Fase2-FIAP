import { UserRepository } from '@/repositories/user.respository';
import { User } from '@/entities/user.entity'
export class CreateUserUserCase{
    constructor(private userRepository: UserRepository){}

    async handler(user: User): Promise<User | undefined>{
        return this.userRepository.create(user);
    }
}