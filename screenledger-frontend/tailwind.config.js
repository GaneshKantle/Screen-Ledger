export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                display: ["Space Grotesk", "sans-serif"],
                body: ["IBM Plex Sans", "sans-serif"],
            },
            boxShadow: {
                glow: "0 20px 60px rgba(15, 23, 42, 0.16)",
            },
        },
    },
    plugins: [],
};
