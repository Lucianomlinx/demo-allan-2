# Allan Sales — Portfólio Imobiliário

Site profissional de portfólio imobiliário para **Allan Sales, corretor de imóveis**, com foco em atendimento consultivo em Recife e Região Metropolitana.

O visual segue a referência do Pinterest indicada pelo cliente (pin `pin.it/3APS7fLkX`, layout corporativo escuro): fundo carvão quase preto, dourado quente em palavras destacadas e botões, títulos fortes em sans-serif (Archivo), botões e cards de cantos retos, hero com foto de fundo escura e retrato do corretor à direita, faixa clara logo abaixo com o nome e três pilares com ícones, e seção escura de destaques com cards de foto + legenda clara. A estrutura original foi inspirada no site do corretor Mattheus Neves, **sem usar nenhum dado pessoal dele** (nome, CRECI, telefone, fotos ou depoimentos).

O projeto está pronto para apresentação: exportação estática, catálogo com filtros em tempo real, seis imóveis de exemplo, páginas de detalhe para cada imóvel, galeria com lightbox, formulário de captação de leads e layout mobile-first a partir de 375px.

> **Importante:** CRECI, WhatsApp, Instagram, foto e link da MLINX estão como placeholders. Os imóveis, as fotos das regiões (exceto as creditadas abaixo) e os depoimentos são **conteúdo ilustrativo de demonstração**. Nada foi publicado ou feito deploy.

---

## Tecnologias

- **Next.js 16** (App Router) com exportação estática (`output: "export"`)
- **React 19** e **TypeScript** em modo estrito
- **Tailwind CSS 4** (CSS-first, via `@tailwindcss/postcss`)
- **lucide-react** para ícones de interface
- **next/font/google** com **Archivo** (títulos, valores e botões em peso forte) e **Manrope** (textos e rótulos)
- Sem backend nesta fase: o build gera arquivos estáticos em `out/`

## Como rodar

Requisitos: Node.js 20.9 ou superior (recomendado: Node 22 LTS).

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

Para testar o resultado de produção localmente:

```bash
npm run build
npx serve out
```

### Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão estática em `out/` |
| `npm run typecheck` | Verifica os tipos com `tsc --noEmit` |
| `npm run lint` | Roda o ESLint |
| `npm run check` | Roda typecheck e lint em sequência |

---

## O que trocar antes de publicar

Quase tudo fica em um único arquivo: **`src/data/site.ts`**.

| O que trocar | Campo em `src/data/site.ts` | Valor atual (placeholder) |
| --- | --- | --- |
| CRECI | `creci` | `CRECI [CRECI_DO_ALLAN]` |
| WhatsApp (link) | `whatsapp.raw` | `55819XXXXXXXX` — somente números, com DDI 55 + DDD + número |
| WhatsApp (texto na tela) | `whatsapp.display` | `(81) 9XXXX-XXXX` |
| Instagram (texto) | `instagram.handle` | `@instagram_allan` |
| Instagram (link) | `instagram.url` | `https://www.instagram.com/instagram_allan/` |
| Foto profissional | `photoUrl` | `/images/allan-placeholder.jpg` |
| Descrição da foto | `photoAlt` | Texto alternativo da imagem |
| Aviso de foto ilustrativa | `photoIsPlaceholder` | `true` (mude para `false` ao usar a foto real) |
| Imagem de fundo do hero e do contato | `heroImage` | `/images/hero-bg.jpg` (imagem gerada para o layout) |
| Regiões de atuação | `regions` | Boa Viagem, Pina, Candeias, Barra de Jangada e Recife e Região Metropolitana |
| Bairros dos filtros | `searchNeighborhoods` | Boa Viagem, Pina, Candeias, Barra de Jangada |
| Especialidades (seção Sobre) | `specialties` | Compra e venda, Investimento imobiliário, Atendimento consultivo, Recife e Região Metropolitana |
| URL pública do site | `siteUrl` | `https://allansales.example` (usado em metadados) |
| Link da MLINX | `developer.url` | `https://mlinx.example` |
| Nome da desenvolvedora | `developer.name` | `MLINX` |

Outros dois arquivos de conteúdo:

| Arquivo | O que contém |
| --- | --- |
| `src/data/regions.ts` | Cards de "Regiões de atuação": nome, cidade, bairro (usado no filtro), imagem, descrição e crédito da foto |
| `src/data/testimonials.ts` | Depoimentos da seção "Quem confiou, recomenda" — **textos e nomes fictícios de exemplo**; substitua por avaliações reais |

### Foto do Allan

1. Salve a foto profissional em `public/images/allan-placeholder.jpg` (pode manter o mesmo nome) ou em outro caminho dentro de `public/images/`.
2. Atualize `photoUrl` e `photoAlt` em `src/data/site.ts`.
3. Coloque `photoIsPlaceholder: false` para remover o selo "Foto ilustrativa".

A imagem atual é uma **foto ilustrativa gerada para o layout** (proporção 4:5), sem intenção de representar Allan Sales. Ela aparece no hero (desktop) e na seção "Sobre". O enquadramento recomendado é vertical, com a pessoa à direita ou ao centro e o rosto visível.

### WhatsApp

O link é montado em `src/lib/whatsapp.ts` como `https://wa.me/<número>?text=<mensagem>`. Enquanto `whatsapp.raw` for `55819XXXXXXXX`, os links abrem um número inválido de propósito — é só substituir pelo número real para todos os botões passarem a funcionar:

- Botão "Falar no WhatsApp" do header, menu mobile e rodapé
- "Falar com o especialista" no hero e botão flutuante da home
- "Iniciar atendimento" nos cards de serviço (mensagem própria para comprar, vender ou investir)
- "Conversar com Allan" na seção Sobre e "Chamar no WhatsApp" no contato
- "Tenho interesse" nos cards e no anúncio (mensagem com título + código do imóvel)
- "Agendar visita" no anúncio
- Envio do formulário de contato

---

## Imóveis de exemplo

Os seis imóveis ficam em **`src/data/properties.ts`**, tipados por `src/lib/types.ts`. Todos os títulos, valores, descrições, características e distâncias são **fictícios**, criados para demonstrar o layout.

| Código | Imóvel | Tipo | Bairro / Cidade | Preço | Status |
| --- | --- | --- | --- | --- | --- |
| AS-001 | Apartamento com varanda ampla a 350 m da praia | Apartamento | Boa Viagem, Recife | R$ 890.000 | Destaque |
| AS-002 | Cobertura duplex com piscina privativa | Apartamento | Pina, Recife | R$ 2.150.000 | Destaque |
| AS-003 | Casa ampla em condomínio fechado | Casa | Candeias, Jaboatão dos Guararapes | R$ 1.390.000 | Pronto para morar |
| AS-004 | Flat mobiliado a uma quadra da praia | Flat | Boa Viagem, Recife | R$ 415.000 | Oportunidade |
| AS-005 | Terreno comercial com frente para avenida | Terreno/Comercial | Barra de Jangada, Jaboatão dos Guararapes | R$ 780.000 | Oportunidade |
| AS-006 | Lançamento: apartamento 2 quartos com lazer clube | Apartamento | Candeias, Jaboatão dos Guararapes | R$ 365.000 | Lançamento |

- Valores monetários são armazenados em **centavos** (`priceCents`, `condoCents`, `iptuCents`). Ex.: R$ 890.000 = `89_000_000`.
- `condoCents` e `iptuCents` são valores **mensais**.
- `createdAt` (ISO) é usado na ordenação "Mais recentes".
- `featured: true` coloca o imóvel na vitrine de destaques.
- `active: false` remove o imóvel do site e das rotas geradas no build.
- A rota de detalhe é `/imovel/<id>` (ex.: `/imovel/as-001`). O `code` (AS-001) é o código exibido e enviado no WhatsApp.

### Fotos e créditos

- **Imóveis:** `public/images/properties/` (5 ou 6 por imóvel, 35 arquivos). Imagens ilustrativas de **Unsplash** e **Pexels**, baixadas localmente. Substitua pelos arquivos reais mantendo os nomes (`as-001-1.jpg`, `as-001-2.jpg`, ...) ou ajuste o array `images` de cada imóvel. Licenças: [Unsplash](https://unsplash.com/license) e [Pexels](https://www.pexels.com/license/).
- **Hero e card de Boa Viagem:** imagens geradas para o layout (placeholders). A de Boa Viagem é uma **imagem ilustrativa**, não uma foto real da praia.
- **Cards de Pina, Candeias e Barra de Jangada:** fotos reais do Wikimedia Commons, com crédito exibido no próprio card e em [`public/images/regioes/CREDITOS.md`](public/images/regioes/CREDITOS.md):
  - Pina — Portal da Copa/ME · CC BY 3.0 BR
  - Candeias — LLuiz Antonio · CC BY-SA 2.0
  - Barra de Jangada — UserLeonardo · CC BY-SA 4.0

  Ao trocar pelas fotos reais dos bairros, remova o campo `credit` correspondente em `src/data/regions.ts`.

### Adicionar ou editar um imóvel

1. Abra `src/data/properties.ts` e adicione/edite um objeto seguindo o tipo `Property` de `src/lib/types.ts`.
2. Coloque as fotos em `public/images/properties/` e referencie os caminhos em `images`.
3. Rode `npm run build`. A nova rota `/imovel/<id>` é gerada automaticamente por `generateStaticParams`.
4. Se criar um bairro novo, adicione-o em `searchNeighborhoods` e crie/atualize o card correspondente em `src/data/regions.ts`.

---

## Funcionalidades

- **Header fixo** escuro com wordmark "Allan Sales" (sobrenome em peso leve, como na referência), CRECI discreto, navegação (Início, Imóveis, Regiões, Sobre, Serviços, Contato), ícone do Instagram em contorno, CTA retangular dourado "Falar no WhatsApp" e menu mobile acessível (fecha com Escape).
- **Hero** escuro com foto de fundo da orla, título forte "Seu próximo *imóvel.* Definindo o seu futuro." (palavra em dourado), retrato do corretor fundido ao fundo à direita no desktop (com selo "Foto ilustrativa"), botões retangulares "Explorar imóveis" (dourado) e "Falar com o especialista" (contorno) e **busca rápida** em painel escuro na base do hero (Localização, Tipo de imóvel, Faixa de preço).
- **Faixa de perfil**: faixa clara em degradê com o nome, cargo e CRECI e três pilares com ícones (Compra e venda, Investimento imobiliário, Atendimento consultivo), como na referência.
- **Imóveis em destaque**: bloco escuro com os imóveis marcados como `featured`; cada card tem foto, legenda clara com o título (como na referência), preço, características e ações, além do atalho "Ver todos os imóveis".
- **Regiões de atuação**: cards com foto (Boa Viagem, Pina, Candeias e Barra de Jangada). Clicar em um card filtra o catálogo pelo bairro e rola até ele.
- **Categorias**: cards com foto em grade tipo bento (Apartamentos, Casas, Flats, Terrenos e comercial) com contagem de imóveis. Clicar filtra o catálogo pelo tipo.
- **Catálogo completo** com filtros em tempo real:
  - busca por texto (título, código, bairro, cidade e tipo)
  - tipo de imóvel, bairro, quartos (1+, 2+, 3+, 4+), faixa de preço
  - ordenação (mais recentes, menor preço, maior preço)
  - contagem de resultados, estado vazio e "Limpar filtros"
- **Card de imóvel** no estilo do portfólio: carrossel de fotos na capa (setas, contador "1 / 6" e indicadores), selo de status, código, tipo, título serifado, bairro, resumo, preço, condomínio, especificações em grade (área, quartos, suítes, vagas), botão escuro "Tenho interesse" (WhatsApp pré-preenchido) e link "Ver detalhes".
- **Página de detalhe** `/imovel/[id]`: galeria em mosaico no desktop e capa + miniaturas no mobile, **lightbox** com setas, teclado (←, →, Esc), miniaturas e foco devolvido ao fechar; resumo executivo fixo no desktop com valor, condomínio, IPTU, código, área, quartos, suítes, banheiros e vagas; descrição; diferenciais/lazer; "O que tem por perto" com distâncias estimadas; contato direto e agendamento de visita.
- **Sobre o corretor**: foto com cartão de nome, texto de apresentação, dados (corretor, CRECI, regiões, especialidades), botões de WhatsApp e Instagram e o passo a passo do atendimento em três etapas (Entendimento do perfil → Seleção filtrada → Visita e negociação segura).
- **Serviços**: cards "Quero comprar", "Quero vender" e "Quero investir", cada um com link de WhatsApp e mensagem própria.
- **Por que escolher**: faixa carvão com cinco diferenciais numerados.
- **Depoimentos**: três cards com citação, iniciais, nome e contexto — **conteúdo ilustrativo**, sinalizado na própria seção e documentado acima.
- **Contato**: faixa carvão com foto de fundo, CTA verde do WhatsApp, canais de atendimento e o formulário "Contato rápido" (Nome, WhatsApp, Tipo de imóvel, Bairro desejado, Faixa de valor e Observações), com validação em português e máscara de telefone. Ao enviar, abre o WhatsApp com uma mensagem organizada.
- **Rodapé** carvão com contato, CRECI, links rápidos, Instagram, WhatsApp, regiões e a assinatura obrigatória **"Desenvolvido por MLINX"** com link externo (`target="_blank" rel="noopener noreferrer"`).
- **Página 404** personalizada.
- Acessibilidade: link "Pular para o conteúdo", rótulos em todos os campos, `aria-label` em botões de ícone, foco visível, `aria-expanded` no menu e `aria-live` na contagem do catálogo, no contador do card e no contador da galeria.

---

## Estrutura do projeto

```text
.
├── public/
│   ├── _headers                    # cache para Cloudflare Pages
│   └── images/
│       ├── allan-placeholder.jpg   # troque pela foto do Allan
│       ├── hero-bg.jpg             # fundo do hero e do contato (placeholder gerado)
│       ├── regioes/                # fotos dos cards de região + CREDITOS.md
│       └── properties/             # fotos dos imóveis (as-001-1.jpg, ...)
├── screenshots/                    # capturas de conferência (não entram no build)
├── src/
│   ├── app/
│   │   ├── globals.css             # Tailwind 4 + tokens de tema (carvão, dourado, paper, mist)
│   │   ├── icon.svg                # favicon
│   │   ├── layout.tsx              # fontes (Archivo + Manrope), metadados, header, footer
│   │   ├── not-found.tsx
│   │   ├── page.tsx                # home
│   │   └── imovel/[id]/page.tsx    # anúncio (SSG por imóvel)
│   ├── components/
│   │   ├── Header.tsx, Footer.tsx, Logo.tsx, WhatsAppFloat.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx            # hero + busca rápida
│   │   │   ├── HomeExperience.tsx  # estado dos filtros e ordem das seções da home
│   │   │   ├── FeaturedSection.tsx
│   │   │   ├── RegionsSection.tsx
│   │   │   ├── CategoriesSection.tsx
│   │   │   ├── PropertyCatalog.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── WhyUsSection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   └── LeadForm.tsx
│   │   ├── properties/             # PropertyCard, PropertyGallery, PropertyContactCard, PropertyBadge, PropertySpecs
│   │   └── ui/                     # Eyebrow, WhatsAppIcon, InstagramIcon
│   ├── data/
│   │   ├── site.ts                 # dados do corretor e placeholders
│   │   ├── properties.ts           # imóveis de exemplo
│   │   ├── regions.ts              # cards de regiões
│   │   └── testimonials.ts         # depoimentos de exemplo (fictícios)
│   └── lib/
│       ├── types.ts                # tipagem de imóveis, filtros e proximidades
│       ├── properties.ts           # camada de acesso aos dados
│       ├── filters.ts              # opções de filtro + filtragem/ordenação
│       ├── format.ts               # moeda, área, distância e textos
│       ├── whatsapp.ts             # links e mensagens do WhatsApp (inclui serviços)
│       ├── leads.ts                # validação, mensagem e envio de leads
│       └── cn.ts
├── next.config.ts                  # output: "export"
├── package.json
└── README.md
```

Ordem das seções da home: Hero → Imóveis em destaque (`#imoveis`) → Regiões (`#regioes`) → Categorias (`#categorias`) → Catálogo (`#catalogo`) → Sobre (`#sobre`) → Serviços (`#servicos`) → Por que escolher → Depoimentos → Contato (`#contato`).

---

## Arquitetura para a próxima fase (Neon + Drizzle + `/allan-admin`)

O front-end não acessa `src/data/properties.ts` diretamente. Ele usa apenas as funções assíncronas de **`src/lib/properties.ts`**:

- `getActiveProperties()`
- `getFeaturedProperties()`
- `getPropertyById(id)`

Para plugar **Neon Postgres + Drizzle ORM**:

1. Crie o schema `properties` (e tabelas relacionadas, se quiser) com os mesmos campos de `src/lib/types.ts`. Valores em centavos e datas em `timestamp` funcionam bem.
2. Implemente as consultas Drizzle dentro de `src/lib/properties.ts`, mantendo as assinaturas e o retorno `Property[]` / `Property | null`.
3. Crie as páginas do painel em `src/app/allan-admin/` consumindo essas funções e Server Actions/rotas de API para escrita.
4. Ajuste `next.config.ts` caso o painel use renderização dinâmica (o site público pode continuar estático ou migrar para `@cloudflare/next-on-pages` / OpenNext).

Observação: com `output: "export"`, o build precisa conhecer todos os imóveis em tempo de compilação. Ao usar banco, cada novo imóvel exige um novo build (ou a migração para renderização sob demanda na Cloudflare).

### Leads

O formulário chama `submitLead` em **`src/lib/leads.ts`** com este fluxo:

1. valida os campos (`validateLead`);
2. monta o `LeadPayload` (inclui `source: "site"` e `createdAt`);
3. salva no `LeadRepository` recebido;
4. abre o WhatsApp com `buildLeadMessage`.

Hoje o repositório padrão não persiste nada. Para salvar no banco antes de abrir o WhatsApp, basta passar um repositório em `LeadForm.tsx`:

```ts
const { url } = await submitLead(form, {
  repository: {
    async save(lead) {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
    },
  },
  open: (targetUrl) => window.open(targetUrl, "_blank", "noopener,noreferrer"),
});
```

Se a gravação passar a demorar, prefira abrir uma aba em branco antes do `await` e redirecioná-la depois, para evitar bloqueio de pop-up pelo navegador.

---

## Demonstração publicada (Freebuff Sites)

Demonstração para o cliente, hospedada na Cloudflare pelo Freebuff Sites:

- **URL:** https://allan-sales-imoveis-demo-dl4dj5.freebuff.site
- **ID do site:** `7c1e4a52-9b3d-4f68-a2d0-5e8f6b1c9d47`

É um site estático: um Worker mínimo (`deploy/sites/worker.mjs`) entrega os arquivos da pasta `dist-sites/`. Para atualizar a demonstração, rode `npm run build`, copie `out/` para `dist-sites/` sem os arquivos `__next.*` e faça o deploy com o manifesto `sites.manifest.json` (peça ao Buffy para publicar).

O domínio é temporário e os dados ainda são de exemplo. Para o site oficial, use um domínio próprio.

---

## Deploy na Cloudflare Pages

O projeto usa **exportação estática**: `npm run build` gera `out/` com `index.html`, `imovel/as-001.html` etc. Não há funções da Cloudflare nesta fase, então não é necessário `@cloudflare/next-on-pages`.

As rotas limpas como `/imovel/as-001` funcionam porque o Next gera `imovel/as-001.html` e a Cloudflare Pages serve esse arquivo automaticamente. O `404.html` também é gerado.

### Opção 1 — Integração com Git (recomendado)

1. Suba o repositório para GitHub ou GitLab.
2. No painel da Cloudflare, acesse **Workers & Pages → Create → Pages → Connect to Git** e escolha o repositório.
3. Configure o build:
   - **Framework preset:** `None` (ou `Next.js (Static HTML Export)`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Variável de ambiente:** `NODE_VERSION=22` (ou superior; o projeto exige Node ≥ 20.9)
4. Salve e faça o deploy. Cada push na branch principal gera uma nova publicação.

### Opção 2 — Wrangler (linha de comando)

```bash
npm run build
npx wrangler pages deploy out --project-name allan-sales-imoveis
```

Na primeira vez, o Wrangler pede login na conta Cloudflare e cria o projeto.

### Depois do deploy

- Configure o domínio personalizado em **Pages → seu projeto → Custom domains**.
- Atualize `siteUrl` em `src/data/site.ts` para a URL final (metadados Open Graph).
- Teste `/`, `/imovel/as-001`, uma URL inexistente (`/imovel/as-999` deve mostrar a página 404) e os botões de WhatsApp com o número real.
- O arquivo `public/_headers` já define cache longo para `/_next/static/*` e cache de 7 dias para `/images/*`.

---

## Checklist de qualidade

- `npm run typecheck` — sem erros
- `npm run lint` — sem erros
- `npm run build` — exportação estática gerada em `out/` (home + 6 rotas de imóvel + 404)
- Testes no navegador com a build de produção servida localmente:
  - **375–390px**: sem overflow horizontal na home e no anúncio; menu mobile, cards de região e categoria, filtros, carrossel, formulário e lightbox testados
  - **1440px**: layout desktop, resumo fixo no anúncio, lightbox com teclado e foco
  - Busca rápida do hero, clique em região e categoria, filtros do catálogo, busca sem resultados, mensagens de WhatsApp, formulário (erros, máscara, sucesso) e página 404 conferidos
  - Sem erros de console (exceto o 404 intencional de `/imovel/as-999`)

As capturas de conferência estão na pasta [`screenshots/`](screenshots/): `home-desktop-hero.png`, `home-desktop-full.png`, `home-desktop-*.png` (por seção), `home-mobile-*.png`, `imovel-desktop.png`, `imovel-mobile.png`, `imovel-lightbox.png` e `referencia-matheus-*.png` (site usado como referência visual).

---

## Próximos passos sugeridos

1. Trocar CRECI, WhatsApp, Instagram, foto e link da MLINX em `src/data/site.ts`.
2. Substituir os seis imóveis de exemplo por imóveis reais e suas fotos.
3. Trocar as fotos ilustrativas das regiões pelas fotos reais dos bairros (e remover os créditos em `src/data/regions.ts`).
4. Substituir os depoimentos ilustrativos por avaliações reais de clientes (`src/data/testimonials.ts`).
5. Implementar Neon Postgres + Drizzle e o painel `/allan-admin`.
6. Persistir os leads do formulário no banco.
7. (Opcional) Adicionar analytics, domínio próprio e mais imóveis/vídeos.
