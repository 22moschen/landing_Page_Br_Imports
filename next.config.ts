import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Desativando explicitamente o Turbopack se possível via config ou garantindo compatibilidade Webpack
  experimental: {
    // Algumas versões permitem desativar ou configurar comportamentos específicos aqui
  }
};

export default nextConfig;
