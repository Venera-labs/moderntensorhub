import React from 'react';

interface ToastProps {
    message: string;
    type: 'success' | 'info' | 'error';
    onClose: () => void;
}

export const ToastNotification: React.FC<ToastProps> = ({ message, type, onClose }) => (
    <div className={`toast-enter fixed bottom-6 right-6 z-[100] px-6 py-4 rounded-lg border backdrop-blur-md shadow-2xl flex items-center gap-4 min-w-[300px] ${type === 'success' ? 'bg-green-500/10 border-green-500/50 text-green-400' :
            type === 'error' ? 'bg-red-500/10 border-red-500/50 text-red-400' :
                'bg-neon-cyan/10 border-neon-cyan/50 text-neon-cyan'
        }`}>
        <span className="material-symbols-outlined text-2xl">
            {type === 'success' ? 'check_circle' : type === 'error' ? 'error' : 'info'}
        </span>
        <div className="flex flex-col">
            <span className="font-bold uppercase text-xs tracking-wider">{type}</span>
            <span className="text-sm font-mono text-white">{message}</span>
        </div>
        <button onClick={onClose} className="ml-auto hover:text-white"><span className="material-symbols-outlined text-lg">close</span></button>
    </div>
);
