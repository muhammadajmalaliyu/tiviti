/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Base surfaces — flipped to a white theme. Same token names as
        // before (ink/inkdeep/paper/line/mute) so no component files need
        // to change — only these hex values did.
        ink: "#FFFFFF",       // main page background (was dark navy)
        inkdeep: "#F5F2FC",   // card/section surface, a hair off pure white
        paper: "#161329",     // primary text (was off-white, now dark navy)
        mute: "#6B6483",      // secondary/muted text
        line: "#E4DEF2",      // borders/dividers
        // Brand palette pulled directly from the TIVITI logo
        violet: "#6E2FA0",
        tangerine: "#F5821F",
        sky: "#1CA7E0",
        leaf: "#57B847",
        magenta: "#E11E7B",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(90deg, #6E2FA0, #E11E7B, #F5821F, #57B847, #1CA7E0)",
      },
      fontFamily: {
        display: ["Anton", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
