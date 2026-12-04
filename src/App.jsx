import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './App.css'
import SignIn from './Login/SignIn'
import { supabase } from './lib/supabaseClient'
import Home from './Pages/Home'
import Header from './Components/Header'

function App() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchUser = async () => {
            const { data, error } = await supabase.auth.getSession();
            if (error) {
                console.error('Error fetching user:', error.message);
                setUser(null);
                setLoading(false);
                return;
            }

            setUser(data.session.user);
            setLoading(false);
        };

        fetchUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setUser(session?.user ?? null)
                setLoading(false)
            }
        )

        return () => {
            subscription.unsubscribe();
        }
    }, [])

    if (loading) {
        return <div>Loading...</div>
    }

    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Header />
        <Routes>
            <Route path='/' element={<Home />} />;
            <Route path='/login' element={<SignIn user={user}/>} />
        </Routes>
        </BrowserRouter>
    )
}

export default App
