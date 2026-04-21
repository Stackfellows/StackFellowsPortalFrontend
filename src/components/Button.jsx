import React from 'react';

const Button = ({ children, className, variant = 'primary', ...props }) => {
    const baseStyles = "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-widest transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 disabled:pointer-events-none disabled:opacity-50 active:scale-95";

    const variants = {
        primary: "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5",
        secondary: "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 hover:-translate-y-0.5",
        outline: "border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white hover:-translate-y-0.5",
        ghost: "hover:bg-purple-50 text-purple-600",
        white: "bg-white text-gray-900 shadow-xl hover:bg-gray-50 hover:-translate-y-0.5",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
};

// Need to import cn here, but better to use a dedicated file
import { cn } from '../utils/cn';

export default Button;
