# 🧠 Elite Fitness - Landing Page
Landing page de alta conversão para academias, focada em gerar leads qualificados via WhatsApp e agendamento de aulas experimentais. Criada para times de marketing que precisam publicar rapidamente uma presença digital otimizada para dispositivos móveis.

Link público: http://digitaleducacao.com.br/academia

## 📸 Demonstração
- ![Landing page Elite Fitness](./assets/Elite%20Fitness.png)

## 🎯 Objetivo do Projeto
Entrega de uma página única, responsiva e performática que apresente proposta de valor, modalidades, depoimentos, FAQ e CTAs claras, reduzindo atrito na conversão de visitantes em contatos comerciais.

## 🧩 Tecnologias Utilizadas
- Linguagem principal: HTML5, CSS3, JavaScript (ES6+)
- Frameworks: nenhum (arquitetura vanilla para carregamento rápido)
- Bibliotecas: nenhuma dependência externa
- Ferramentas: IntersectionObserver nativo para animações de entrada
- APIs externas: integração via deep link do WhatsApp e abertura de rota no Google Maps

## 🏛 Arquitetura da Aplicação
- `index.html`: estrutura semântica da landing (hero, sobre, modalidades, destaques, depoimentos, FAQ, contato).
- `style.css`: tokens de cor/tipografia e layout responsivo mobile-first.
- `script.js`: camada de comportamento (menu mobile, rolagem suave, acordeão do FAQ, animações de interseção, mensagem padrão para WhatsApp, placeholder do mapa).
- `assets/`: mídias de demonstração usadas no README e na landing.

Fluxo geral (ASCII):
```
[DOM pronto]
   │
   ├─ initPage()
   │   ├─ initMobileMenu()          // toggle do menu responsivo
   │   ├─ enableSmoothScroll()      // rolagem suave com offset do header
   │   ├─ initFaqAccordion()        // abre/fecha FAQ de forma exclusiva
   │   ├─ applyHeaderShadow()       // sombra dinâmica no header fixo
   │   ├─ registerIntersectionAnimations() // entrada gradual de cards
   │   ├─ setupDefaultWhatsAppMessage()    // anexa texto padrão aos links
   │   └─ setupMapPlaceholder()     // abre rota no Google Maps
   └─ Eventos de scroll/observer    // aplicam efeitos visuais em tempo real
```

## 🧠 Decisões Técnicas Importantes
- **Vanilla JS e CSS puro**: elimina dependências, reduz TTFB e simplifica deploy estático.
- **IntersectionObserver**: escolhido para animações leves sem custo de scroll listener contínuo em todos os elementos, preservando FPS em dispositivos modestos.
- **Scroll suave com offset dinâmico**: garante navegação âncora mesmo com header fixo, evitando cortes de conteúdo.
- **CTAs com deep link WhatsApp**: converte em um clique para contato imediato, evitando formulários que tendem a ter menor taxa de finalização.
- **Placeholder de mapa**: abre Google Maps apenas sob demanda, evitando carga desnecessária de iframe e garantindo tempo de carregamento menor.
- **Estrutura modular de funções**: cada responsabilidade isolada facilita manutenção futura (ex.: troca de seletores ou temas) e reduz efeitos colaterais.

## ✨ Principais Funcionalidades
- Menu mobile com toggle e fechamento automático ao clicar fora ou em um link.
- Rolagem suave para âncoras com compensação do cabeçalho fixo.
- FAQ em acordeão exclusivo, garantindo apenas uma pergunta aberta por vez.
- Animações de entrada em cards conforme entram no viewport.
- Injeção de mensagem padrão nos links de WhatsApp para agilizar o contato.
- Abertura do endereço no Google Maps em nova aba via placeholder clicável.

## 🔄 Fluxo de Funcionamento
1. Usuário acessa `http://digitaleducacao.com.br/academia` em desktop ou mobile.
2. O DOM dispara `initPage`, registrando menu, scroll suave e efeitos visuais.
3. Usuário navega por âncoras; o cabeçalho fixo não obstrui conteúdo graças ao offset calculado.
4. Cards e seções entram em cena com fade/translate à medida que entram no viewport.
5. No FAQ, apenas uma pergunta permanece aberta, preservando legibilidade.
6. Ao clicar em “WhatsApp”, o link já contém a mensagem padrão, acelerando o contato.
7. Ao clicar no mapa, uma nova aba abre o endereço direto no Google Maps.

## 📂 Estrutura de Pastas
```
academia/
├─ assets/
│  └─ Elite Fitness.png        # Captura para demonstração
├─ index.html                  # Estrutura e conteúdo da landing
├─ style.css                   # Estilos, cores e responsividade
├─ script.js                   # Comportamentos e interações
└─ README.md                   # Documentação do projeto
```
Lógica: arquivos raiz focados em uma página estática; assets isolados para mídias; JS e CSS desacoplados para facilitar substituição ou minificação futura.

## 🧱 Desafios Encontrados e Soluções
- **Performance em mobile**: removida dependência de bibliotecas e uso de observer nativo para evitar jank em scroll.
- **Animações consistentes**: inicialização com opacidade/transform e transição controlada via classe `in-view`, garantindo entrada suave e previsível.
- **Offset de navegação**: cálculo dinâmico da altura do header para evitar que títulos fiquem ocultos ao navegar por âncoras.
- **Fechamento do menu mobile**: listeners globais e por link para minimizar estados inconsistentes quando o usuário clica fora ou navega entre seções.
- **Mensagens de contato padronizadas**: encode da mensagem padrão no link do WhatsApp para garantir compatibilidade com caracteres especiais.

## 📈 Possíveis Melhorias Futuras
- Tests: adicionar smoke tests de UI com Playwright e validação de acessibilidade (axe-core).
- Performance: minificar CSS/JS e adicionar preconnect para imagens CDN.
- Modularização: separar tokens de design em CSS custom properties e extrair componentes para HTML parciais (quando integrado a um static site generator).
- Observabilidade: incluir métricas de conversão (cliques em CTA) via analytics leve com consentimento explícito.
- Acessibilidade: reforçar navegação por teclado e aria-labels detalhados em todos os controles.
- SEO: incorporar meta tags OG/Twitter e sitemap/xml se publicado em múltiplas páginas.

## 🔒 Segurança
Aplicável principalmente a links externos:
- Sanitização implícita por ausência de entrada de usuário no front.
- Abertura de links externos em nova aba com target seguro (avaliar uso de `rel="noopener"` ao ativar sandbox).
- Evitar inclusão de iframes pesados reduz risco de conteúdo de terceiros sem controle.

## 📦 Instalação e Execução
```bash
# Clonar ou baixar o repositório
# Abrir diretamente o HTML (modo mais rápido)
start index.html  # Windows
# ou
open index.html   # macOS

# Opcional: servir estaticamente
npx serve .        # ou
python -m http.server 8000
```

## 🧪 Testes
Não há suíte automatizada neste projeto estático. Recomenda-se:
- Lighthouse para medir performance e acessibilidade.
- Verificar rolagem, menu mobile, animações e links de WhatsApp/Maps em desktop e mobile reais.

## 📝 Licença
MIT.

## 👤 Autor
**Gabriel Albuquerque Scrignoli**  
GitHub: https://github.com/GabrielScrin  
LinkedIn: https://linkedin.com/in/gabrielscrignoli  
