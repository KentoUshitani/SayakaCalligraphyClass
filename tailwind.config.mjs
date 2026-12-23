/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                kinari: '#F8F5EE',  // 生成り（ショップ「永翠庵 桂秀」と共通）
                sumi: '#2D2A29',    // 墨色
                kaede: '#C0433D',   // 朱（生成り地で4.5:1以上）
                'kinari-dark': '#F0EBE1', // やや濃い生成り
            },
            fontFamily: {
                serif: ['"Shippori Mincho"', '"Noto Serif SC"', '"Noto Serif KR"', 'serif'],
                sans: ['"Zen Kaku Gothic New"', '"Noto Sans SC"', '"Noto Sans KR"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
