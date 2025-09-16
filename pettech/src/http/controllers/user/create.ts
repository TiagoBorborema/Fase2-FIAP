import { FastifyReply, FastifyRequest } from 'fastify';
import { UserRepository } from '@/repositories/user.respository';
import { CreateUserUserCase } from '@/use-cases/create-user';
import { z } from 'zod';

export async function create(request: FastifyRequest, reply: FastifyReply){
    const registerBodySchema = z.object({
        username: z.string(),
        password: z.string(),
    })

    const {username, password}= registerBodySchema.parse(request.body)

    try{
        const userRepository = new UserRepository()
        const createUserUserCase = new CreateUserUserCase(userRepository)

        const user = await createUserUserCase.handler({username, password})
    
        return reply.status(200).send(user)
    }catch(error){
        console.error(`Error creating user: ${error}`)
       
        throw new Error(`Error create user: ${error}`)
    }
}