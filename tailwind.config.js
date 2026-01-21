/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
            },
            colors: {
                gold: {
                    // Theme updated to Light Green (Lime) as requested.
                    // We keep the key 'gold' to maintain compatibility with existing class names.
                    50: '#f7fee7',  // Lime 50
                    100: '#ecfccb', // Lime 100
                    400: '#84cc16', // Lime 500 (Primary Accent)
                    500: '#65a30d', // Lime 600
                    600: '#4d7c0f', // Lime 700
                    700: '#3f6212', // Lime 800 (Darker Text)
                },
                navy: {
                    900: '#0F172A',
                }
            },
            transitionTimingFunction: {
                'quart': 'cubic-bezier(0.76, 0, 0.24, 1)',
                'expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
            },
            animation: {
                'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'fade-in-scale': 'fadeInScale 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'slide-in-right': 'slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'shimmer': 'shimmer 2.5s infinite linear',
                'gentle-pulse': 'gentlePulse 3s infinite ease-in-out',
                'multi-green-pulse': 'multiGreenPulse 4s infinite ease-in-out',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeInScale: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                slideInRight: {
                    '0%': { opacity: '0', transform: 'translateX(20px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                shimmer: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(100%)' }
                },
                gentlePulse: {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.05)' },
                },
                multiGreenPulse: {
                    '0%': { backgroundColor: '#064e3b', borderColor: '#064e3b', transform: 'scale(1)' },
                    '25%': { backgroundColor: '#15803d', borderColor: '#15803d', transform: 'scale(1.05)' },
                    '50%': { backgroundColor: '#0f766e', borderColor: '#0f766e', transform: 'scale(1)' },
                    '75%': { backgroundColor: '#4d7c0f', borderColor: '#4d7c0f', transform: 'scale(1.05)' },
                    '100%': { backgroundColor: '#064e3b', borderColor: '#064e3b', transform: 'scale(1)' },
                }
            }
        }
    },
    plugins: [],
}
