'use client';
import { useRouter } from 'next/navigation';
export default function LogoutButton() {
    const router = useRouter();

    async function handlelogout(){
        await fetch('/api/auth/logout', {
            method: 'DELETE',
        });
        router.push('/');
    }
    return (
        <div className='flex flex-col gap-2'>
                <button onClick={handlelogout}>
                    Logout
                </button>  
        </div>  
    );
}