import React from 'react';
import Dashboard from './components/Dashboard';

function App() {
    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans">
            <div className="max-w-[1200px] mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Life OS</h1>
                    <p className="text-slate-500 mt-1">Visualize your life in weeks.</p>
                </header>

                <main>
                    <Dashboard />
                </main>
            </div>
        </div>
    )
}

export default App;
