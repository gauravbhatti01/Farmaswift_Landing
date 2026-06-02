/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            backgroundImage: {
                "brand-gradient": "linear-gradient(90deg, #133D5F 0%, #32888A 100%)",
                // You can add more gradients here
            },
            colors: {
                brand: {
                    light: "#7dd3fc", // light blue
                    DEFAULT: "#0ea5e9", // main blue
                    dark: "#0369a1",   // dark blue
                },
                glass: "rgba(255, 255, 255, 0.2)", // translucent white
                accent: "#ff7eb6", // pink highlight
                navLink: "#0C3156"
            },
        },
    },
    plugins: [],
};
