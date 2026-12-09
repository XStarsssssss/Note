import bcrypt from 'bcrypt';

import {findUserByEmail , findUserById , createUser } from '../repositories/auth.repository.js'

import type { User } from '../models/user.model.js'
import type { RegisterInput , LoginInput , AuthenticateUser } from '../types/auth.types.js'


export async function registerUser( input: RegisterInput): Promise<number>{
    const existingUser = await findUserByEmail(input.email);

    if(existingUser){
        throw new Error('Email is already registered');
    }

    const passwordHash = await bcrypt.hash(input.password, 12);

    const userId = await createUser({
        full_name: input.full_name,
        email: input.email,
        password_hash: passwordHash,
        role: 'student',
    });
    return userId;
}

export async function loginUser( input: LoginInput ): Promise<AuthenticateUser>{
    const user = await findUserByEmail(input.email);

    if(!user){
        throw new Error('Your account is inactive');
    }

    const isPasswordValid = await bcrypt.compare(
        input.password,
        user.password_hash,      
    );

    if(!isPasswordValid){
        throw new Error('Invalid email or password');
    }

    return{
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
    };
}
export async function getAuthenicatedUser(userId : number): Promise<getAuthenicatedUser | null>{
    const user: User | null = await findUserById(userId);

    if(!user || user.status !== 'active'){
        return null;
    }

    return {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
    };
}