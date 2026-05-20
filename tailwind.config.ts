import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      animation: {
        "landscape-twinkle": "landscape-twinkle 3s ease-in-out infinite",
        "landscape-shooting-star":
          "landscape-shooting-star 10s ease-out infinite",
      },
    },
  },
};

export default config;
