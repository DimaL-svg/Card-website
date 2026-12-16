import {deleteSession} from '@/lib/session';
import {NextResponse} from 'next/server';

export async function DELETE() {
    try{
        await deleteSession();
        return NextResponse.json({message: 'Session deleted successfully'})
    }
    catch(error){
        console.error(error);
        return NextResponse.json({error: 'Failed to delete session'},
            {status:500}
        )
    }
}
