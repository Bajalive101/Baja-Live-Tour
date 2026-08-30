import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        baja: {
          ink: "#1f2933",
          cactus: "#2f6f5e",
          sea: "#0f7f8c",
          sun: "#f2a84b",
          sand: "#f4efe6",
          clay: "#b9563f"
        }
      },
      borderRadius: {
        panel: "8px"
      }
    }
  },
  plugins: []
};

export default config;
