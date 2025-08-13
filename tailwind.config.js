module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: {
          50: "#F0F7EF", // very light green
          100: "#D4E8D1", // light green
          200: "#A9D1A3", // medium light green
          300: "#7EBA75", // medium green
          400: "#53A347", // medium dark green
          500: "#2D5A27", // deep forest green
          600: "#244821", // darker green
          700: "#1B361B", // very dark green
          800: "#122415", // extremely dark green
          900: "#09120F", // near black green
          DEFAULT: "#2D5A27", // deep forest green
        },
        // Secondary Colors
        secondary: {
          50: "#F7F2ED", // very light brown
          100: "#E8D5C4", // light brown
          200: "#D1AB89", // medium light brown
          300: "#BA814E", // medium brown
          400: "#A35D31", // medium dark brown
          500: "#8B4513", // warm saddle brown
          600: "#6F370F", // darker brown
          700: "#53290B", // very dark brown
          800: "#371B07", // extremely dark brown
          900: "#1B0D03", // near black brown
          DEFAULT: "#8B4513", // warm saddle brown
        },
        // Accent Colors
        accent: {
          50: "#FFF4F1", // very light coral
          100: "#FFD6C7", // light coral
          200: "#FFAD8F", // medium light coral
          300: "#FF8457", // medium coral
          400: "#FF6B35", // energetic coral
          500: "#E5522A", // darker coral
          600: "#CC391F", // dark coral
          700: "#B22014", // very dark coral
          800: "#990709", // extremely dark coral
          900: "#7F0000", // near black coral
          DEFAULT: "#FF6B35", // energetic coral
        },
        // Background Colors
        background: "#FEFEFE", // pure white with subtle warmth
        surface: {
          50: "#FFFFFF", // pure white
          100: "#F8F9FA", // light gray
          200: "#E9ECEF", // medium light gray
          300: "#DEE2E6", // medium gray
          400: "#CED4DA", // medium dark gray
          500: "#ADB5BD", // dark gray
          600: "#6C757D", // darker gray
          700: "#495057", // very dark gray
          800: "#343A40", // extremely dark gray
          900: "#212529", // near black gray
          DEFAULT: "#F8F9FA", // light gray
        },
        // Text Colors
        text: {
          primary: "#1A1A1A", // near-black
          secondary: "#6C757D", // medium gray
          tertiary: "#ADB5BD", // light gray
        },
        // Status Colors
        success: {
          50: "#F0FDF4", // very light green
          100: "#DCFCE7", // light green
          200: "#BBF7D0", // medium light green
          300: "#86EFAC", // medium green
          400: "#4ADE80", // medium bright green
          500: "#28A745", // standard green
          600: "#16A34A", // darker green
          700: "#15803D", // dark green
          800: "#166534", // very dark green
          900: "#14532D", // extremely dark green
          DEFAULT: "#28A745", // standard green
        },
        warning: {
          50: "#FFFBEB", // very light yellow
          100: "#FEF3C7", // light yellow
          200: "#FDE68A", // medium light yellow
          300: "#FCD34D", // medium yellow
          400: "#FBBF24", // medium bright yellow
          500: "#FFC107", // amber yellow
          600: "#D97706", // darker yellow
          700: "#B45309", // dark yellow
          800: "#92400E", // very dark yellow
          900: "#78350F", // extremely dark yellow
          DEFAULT: "#FFC107", // amber yellow
        },
        error: {
          50: "#FEF2F2", // very light red
          100: "#FEE2E2", // light red
          200: "#FECACA", // medium light red
          300: "#FCA5A5", // medium red
          400: "#F87171", // medium bright red
          500: "#DC3545", // clear red
          600: "#DC2626", // darker red
          700: "#B91C1C", // dark red
          800: "#991B1B", // very dark red
          900: "#7F1D1D", // extremely dark red
          DEFAULT: "#DC3545", // clear red
        },
        // Border Color
        border: "#E9ECEF", // light gray border
      },
      fontFamily: {
        // Headings
        inter: ['Inter', 'sans-serif'],
        // Body
        'source-sans': ['Source Sans Pro', 'sans-serif'],
        // Captions
        nunito: ['Nunito Sans', 'sans-serif'],
        // Data
        mono: ['JetBrains Mono', 'monospace'],
        // Default assignments
        sans: ['Source Sans Pro', 'sans-serif'],
        heading: ['Inter', 'sans-serif'],
        caption: ['Nunito Sans', 'sans-serif'],
        data: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 2px 4px rgba(0, 0, 0, 0.1)',
        'moderate': '0 4px 8px rgba(0, 0, 0, 0.15)',
        'elevation-1': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'elevation-2': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'elevation-3': '0 10px 15px rgba(0, 0, 0, 0.1)',
        'elevation-4': '0 20px 25px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'interactive': '8px',
        'content': '4px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '250': '250ms',
        '300': '300ms',
      },
      backdropBlur: {
        'xs': '2px',
      },
      aspectRatio: {
        'auto': 'auto',
        'square': '1 / 1',
        'video': '16 / 9',
        'photo': '4 / 3',
      },
    },
  },
  plugins: [],
}