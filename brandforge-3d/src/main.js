import './style.css'; // Import Tailwind styles
import { initIcons } from './lib/icons.js';
import { supabase } from './lib/supabase.js';

// 1. Initialize Icons (Box, ArrowRight, etc.)
initIcons();

// 2. Smart Auth Check
// If user is already logged in, change the "Sign In" button to "Open Studio"
async function updateNavigation() {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session) {
        const navBtn = document.querySelector('#nav-cta');
        if (navBtn) {
            navBtn.textContent = 'Open Studio';
            navBtn.href = '/studio.html';
            navBtn.classList.add('bg-blue-600', 'text-white', 'border-transparent', 'px-4', 'py-2', 'rounded-full');
            navBtn.classList.remove('text-sm', 'font-medium', 'text-slate-300');
        }
    }
}

updateNavigation();