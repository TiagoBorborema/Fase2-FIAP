import { Person } from "@/entities/person.entity";
import type { User } from "@/entities/user.entity";
import { database } from "@/lib/pg/db";

export class UserRepository {
    public async create({username, password}: User): Promise<User | undefined>{
        const result = await database.clientInstance?.query<User>(
         `INSERT INTO users(username, password) VALUES ($1, $2) RETURNING *`,
         [username, password]
        )

        return result?.rows[0]
    }

    public async findWithPerson(userId: number): 
        Promise<(User & Person | undefined)>{
        const result = await database.clientInstance?.query(
            `SELECT * 
               FROM users 
               LEFT JOIN person ON person.user_id = users.id
               WHERE users.id = $1`,
               [userId],
        )
        return result?.rows[0];
    }

}