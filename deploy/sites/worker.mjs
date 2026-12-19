// Worker estático para o Freebuff Sites: entrega os arquivos gerados por `next build` (pasta `out/`).
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
