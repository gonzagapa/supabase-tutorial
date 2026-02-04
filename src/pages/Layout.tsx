import type { Session } from "@supabase/supabase-js";
import { useEffect, useState, type PropsWithChildren } from "react"
import { supabase } from "../supabase-client";
import { Navigate } from "react-router-dom";

interface Props extends PropsWithChildren { }

function Layout({ children }: Props) {

    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setLoading(false);
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    if (loading) {
        return null; // or a loading spinner
    }

    return (
        <>
            {session ? children : <Navigate to="/login" />}
        </>
    )
}

export default Layout