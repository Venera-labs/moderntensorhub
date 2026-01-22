import React, { useState, useRef, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { ToastNotification } from '../ui/Toast';

// Command Palette State
interface MainLayoutProps {
    walletAddress: string | null;
    isConnecting: boolean;
    onConnectWallet: () => void;
    notifications: Array<{ id: number, message: string, type: 'success' | 'info' | 'error' }>;
    onCloseNotification: (id: number) => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
    walletAddress,
    isConnecting,
    onConnectWallet,
    notifications,
    onCloseNotification
}) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isCmdKOpen, setIsCmdKOpen] = useState(false);
    const [cmdQuery, setCmdQuery] = useState('');
    const cmdInputRef = useRef<HTMLInputElement>(null);

    // Global Keyboard Shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsCmdKOpen(prev => !prev);
            }
            if (e.key === 'Escape') {
                setIsCmdKOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        if (isCmdKOpen && cmdInputRef.current) {
            cmdInputRef.current.focus();
        }
        if (!isCmdKOpen) {
            setCmdQuery('');
        }
    }, [isCmdKOpen]);

    const handleNavClick = (path: string) => {
        navigate(path);
        setIsMobileMenuOpen(false);
    };

    const handleCommandSelect = (action: () => void) => {
        action();
        setIsCmdKOpen(false);
    };

    const commands = [
        { category: 'Navigation', label: 'Go to Home', icon: 'home', action: () => handleNavClick('/') },
        { category: 'Navigation', label: 'Explore Network', icon: 'travel_explore', action: () => handleNavClick('/explorer') },
        { category: 'Navigation', label: 'View Subnets', icon: 'hub', action: () => handleNavClick('/subnets') },
        { category: 'Navigation', label: 'Validators', icon: 'verified_user', action: () => handleNavClick('/validators') },
        { category: 'Navigation', label: 'Governance', icon: 'how_to_vote', action: () => handleNavClick('/governance') },
        { category: 'Action', label: walletAddress ? 'Disconnect Wallet' : 'Connect Wallet', icon: 'account_balance_wallet', action: onConnectWallet },
        { category: 'Action', label: 'Create Proposal', icon: 'add_circle', action: () => handleNavClick('/governance/create') },
    ];

    const filteredCommands = commands.filter(cmd =>
        cmd.label.toLowerCase().includes(cmdQuery.toLowerCase()) ||
        cmd.category.toLowerCase().includes(cmdQuery.toLowerCase())
    );

    const isActive = (path: string) => {
        if (path === '/' && location.pathname === '/') return true;
        if (path !== '/' && location.pathname.startsWith(path)) return true;
        return false;
    };

    return (
        <div className="bg-bg-dark min-h-screen text-slate-300 font-body selection:bg-neon-cyan selection:text-black flex flex-col overflow-x-hidden animate-fade-in-up">
            {/* Toast Container */}
            <div className="fixed bottom-0 right-0 z-[100] flex flex-col gap-2 p-6 pointer-events-none">
                {notifications.map(n => (
                    <div key={n.id} className="pointer-events-auto">
                        <ToastNotification message={n.message} type={n.type} onClose={() => onCloseNotification(n.id)} />
                    </div>
                ))}
            </div>

            {/* Command Palette Overlay */}
            {isCmdKOpen && (
                <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[15vh] px-4" onClick={() => setIsCmdKOpen(false)}>
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
                    <div
                        className="relative w-full max-w-lg bg-[#0a0e17] border border-neon-cyan/30 rounded-xl shadow-[0_0_50px_rgba(0,243,255,0.15)] overflow-hidden animate-fade-in-up flex flex-col max-h-[60vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center px-4 py-3 border-b border-white/10">
                            <span className="material-symbols-outlined text-neon-cyan text-xl">search</span>
                            <input
                                ref={cmdInputRef}
                                type="text"
                                placeholder="Type a command or search..."
                                className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-slate-500 font-mono ml-2 h-8"
                                value={cmdQuery}
                                onChange={(e) => setCmdQuery(e.target.value)}
                            />
                            <div className="px-2 py-1 rounded bg-white/10 text-xs text-slate-400 font-bold">ESC</div>
                        </div>
                        <div className="overflow-y-auto custom-scrollbar p-2">
                            {filteredCommands.length > 0 ? (
                                filteredCommands.map((cmd, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleCommandSelect(cmd.action)}
                                        className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-neon-cyan/10 group transition-all"
                                    >
                                        <span className={`material-symbols-outlined text-slate-400 group-hover:text-neon-cyan transition-colors`}>{cmd.icon}</span>
                                        <span className="text-sm text-slate-200 group-hover:text-white font-medium flex-1 text-left">{cmd.label}</span>
                                        <span className="text-[10px] uppercase tracking-wider text-slate-600 group-hover:text-neon-cyan/50">{cmd.category}</span>
                                    </button>
                                ))
                            ) : (
                                <div className="p-4 text-center text-slate-500 text-sm">No commands found.</div>
                            )}
                        </div>
                        <div className="px-4 py-2 bg-white/[0.02] border-t border-white/5 flex justify-between items-center text-[10px] text-slate-500">
                            <span>ProTip: Use arrows to navigate</span>
                            <span>ModernTensor v1.0</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <header className="sticky top-0 z-50 bg-bg-dark/80 backdrop-blur-xl border-b border-white/5">
                <div className="w-full px-6 py-3 flex items-center justify-between relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent"></div>

                    <div className="flex items-center gap-8">
                        <div
                            className="flex items-center gap-3 text-white group cursor-pointer"
                            onClick={() => handleNavClick('/')}
                        >
                            <div className="size-8 text-neon-cyan group-hover:drop-shadow-[0_0_15px_rgba(0,243,255,0.8)] transition-all duration-300">
                                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M24 4L6 14V34L24 44L42 34V14L24 4Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M24 14V34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M6 14L24 24L42 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h1 className="text-xl font-display font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-neon-cyan/80 uppercase">
                                ModernTensor
                            </h1>
                        </div>

                        <nav className="hidden md:flex items-center gap-6">
                            {[
                                { path: '/', label: 'Home' },
                                { path: '/explorer', label: 'Explorer' },
                                { path: '/subnets', label: 'Subnets' },
                                { path: '/validators', label: 'Validators' },
                                { path: '/tokenomics', label: 'Tokenomics' },
                                { path: '/governance', label: 'Governance' },
                            ].map((item) => (
                                <button
                                    key={item.path}
                                    onClick={() => handleNavClick(item.path)}
                                    className={`text-xs font-semibold tracking-wide transition-all px-3 py-1.5 rounded-md border ${isActive(item.path)
                                            ? 'text-neon-cyan bg-neon-cyan/10 border-neon-cyan/30 shadow-[0_0_10px_rgba(0,243,255,0.2)] font-bold tracking-widest'
                                            : 'text-text-secondary border-transparent hover:text-white'
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        <div
                            className="hidden lg:flex items-center bg-panel-dark/80 border border-panel-border rounded-md h-9 px-3 w-64 hover:border-neon-cyan/50 hover:shadow-[0_0_10px_rgba(0,243,255,0.1)] transition-all cursor-pointer group"
                            onClick={() => setIsCmdKOpen(true)}
                        >
                            <span className="material-symbols-outlined text-text-secondary text-[18px] group-hover:text-neon-cyan transition-colors">search</span>
                            <span className="text-xs text-text-secondary ml-2 group-hover:text-white transition-colors">Search...</span>
                            <span className="ml-auto text-[10px] bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-slate-500 font-mono">⌘K</span>
                        </div>
                        <button
                            onClick={onConnectWallet}
                            disabled={isConnecting}
                            className={`hidden md:flex items-center justify-center h-9 px-4 transition-all duration-300 text-xs font-bold rounded-md uppercase tracking-wider ${walletAddress ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30' : 'bg-white text-black hover:bg-neon-cyan hover:text-black hover:shadow-[0_0_15px_rgba(0,243,255,0.6)]'}`}
                        >
                            {isConnecting ? (
                                <span className="flex items-center gap-2">
                                    <span className="size-3 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
                                    Connecting...
                                </span>
                            ) : walletAddress ? (
                                <span className="flex items-center gap-2">
                                    <span className="size-2 bg-green-500 rounded-full animate-pulse"></span>
                                    {walletAddress}
                                </span>
                            ) : 'Connect Wallet'}
                        </button>
                        <button
                            className="md:hidden text-white p-2"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <span className="material-symbols-outlined text-2xl">menu</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
                    <div className="relative w-3/4 max-w-sm bg-panel-dark border-l border-white/10 h-full shadow-2xl animate-slide-in-right p-6 flex flex-col gap-6">
                        <div className="flex justify-between items-center pb-6 border-b border-white/10">
                            <h2 className="text-xl font-bold text-white font-display">Menu</h2>
                            <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-white">
                                <span className="material-symbols-outlined text-2xl">close</span>
                            </button>
                        </div>
                        <nav className="flex flex-col gap-2">
                            {[
                                { path: '/', label: 'Home', icon: 'home' },
                                { path: '/explorer', label: 'Explorer', icon: 'travel_explore' },
                                { path: '/subnets', label: 'Subnets', icon: 'hub' },
                                { path: '/validators', label: 'Validators', icon: 'verified_user' },
                                { path: '/tokenomics', label: 'Tokenomics', icon: 'pie_chart' },
                                { path: '/governance', label: 'Governance', icon: 'how_to_vote' },
                            ].map((item) => (
                                <button
                                    key={item.path}
                                    onClick={() => handleNavClick(item.path)}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all ${isActive(item.path)
                                            ? 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30'
                                            : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                >
                                    <span className="material-symbols-outlined">{item.icon}</span>
                                    {item.label}
                                </button>
                            ))}
                        </nav>
                        <div className="mt-auto">
                            <button
                                onClick={() => { setIsMobileMenuOpen(false); setIsCmdKOpen(true); }}
                                className="w-full h-10 mb-3 flex items-center justify-center bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors gap-2"
                            >
                                <span className="material-symbols-outlined text-sm">search</span> Search (Cmd+K)
                            </button>
                            <button
                                onClick={onConnectWallet}
                                className="w-full h-12 flex items-center justify-center bg-white text-black hover:bg-neon-cyan transition-colors font-bold uppercase tracking-wider rounded-lg"
                            >
                                {walletAddress ? walletAddress : 'Connect Wallet'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content Area */}
            <main className="flex-grow relative z-10 w-full max-w-[1920px] mx-auto flex flex-col">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="mt-auto border-t border-white/5 bg-bg-dark/50 backdrop-blur py-6 z-20">
                <div className="w-full px-6 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-600 text-xs font-mono">© 2024 MODERN TENSOR. SYSTEM ONLINE.</p>
                    <div className="flex gap-8 text-xs font-bold uppercase tracking-wider text-slate-500">
                        <button className="hover:text-neon-cyan transition-colors">Docs</button>
                        <button className="hover:text-neon-cyan transition-colors">API</button>
                        <button className="hover:text-neon-cyan transition-colors">Privacy</button>
                        <button className="hover:text-neon-cyan transition-colors">Terms</button>
                    </div>
                </div>
            </footer>
        </div>
    );
};
