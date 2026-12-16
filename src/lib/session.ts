import 'server-only';
import {SignJWT, jwtVerify} from 'jose';
import {cookies} from 'next/headers';


const secretKey = process.env.JWT_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

export async function createSession(userId: number, userName: string) {
    if (!secretKey) {
        throw new Error('JWT secret is not defined');
    }
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
const sessionToken = await new SignJWT({ userId, userName })
    .setProtectedHeader({ alg: 'HS256' }) 
    .setIssuedAt()                        
    .setExpirationTime('7d')              
    .sign(encodedKey);   

    const cookieStore = await cookies();

    cookieStore.set('session', sessionToken, {
    httpOnly: true, 
    secure: process.env.NODE_ENV === 'production', 
    expires: expiresAt, 
    sameSite: 'lax',    
    path: '/',          
  });

}

export async function verifySession() {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('session')?.value;
    if(!sessionToken){
        return null;
    }
    try {
        const { payload } = await jwtVerify(sessionToken, encodedKey,{
            algorithms: ['HS256'],
        });
        return payload as {userId:number, userName:string};
        
    }
    catch (error) {
        return null;
    }
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
}
