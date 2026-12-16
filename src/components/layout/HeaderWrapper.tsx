import {verifySession} from "@/lib/session";
import  {Header} from "@/components/layout/Header";
import {Suspense} from "react";
export default async function HeaderWrapper() {
    const session = await verifySession();
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Header isLoggedIn={!!session} />
        </Suspense>
    )
}