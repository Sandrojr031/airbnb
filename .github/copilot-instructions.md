# Instruções para Agentes IA - Apê Marola

## Visão Geral do Projeto

**Apê Marola** é um website minimalista de Airbnb construído com HTML, CSS e JavaScript vanilla. O projeto utiliza uma arquitetura de página única (single-page) com three-part layout:
- Header fixo com navegação
- Hero section com CTA (chamada para ação)
- Features grid com cards de comodidades

**Stack**: HTML5, CSS3, JavaScript vanilla (sem frameworks)

## Arquitetura & Componentes

### Estrutura de Arquivos
- [index.html](index.html) - Markup principal com semântica HTML5
- [style.css](style.css) - Estilos com CSS Grid, Flexbox e variáveis CSS
- [script.js](script.js) - Lógica simples de interação e scroll

### Design System
O projeto usa **CSS custom properties** para paleta de cores:
```css
--azul-mar: #5d8aa8    /* Cor primária - botões, logo */
--areia: #f4f1ea       /* Fundo neutro */
--texto: #333          /* Cor de texto padrão */
--branco: #ffffff      /* Backgrounds principais */
```

Tipografia:
- `Playfair Display` (serif) - Headlines, branding
- `Poppins` (sans-serif) - Body text

### Padrões & Convenções

**Navegação**: Ancoradas via `#id` no HTML; botão "Reservar Agora" abre WhatsApp via `window.open()`
```javascript
// Pattern: Links de reserva sempre abrem em nova aba
window.open(whatsappLink, '_blank');
```

**Responsividade**: Mobile-first com breakpoint em `768px` via `@media (max-width: 768px)`

**Header Dinâmico**: Muda background ao scroll > 50px (efeito visual sutil)
```javascript
window.addEventListener('scroll', function() { /* muda style */ });
```

## Workflow de Desenvolvimento

### Adicionar Novos Componentes
1. Criar estrutura HTML com IDs semanticamente significativos
2. Aplicar estilos em `style.css` usando variáveis CSS existentes
3. Se necessário interação, adicionar listeners em `script.js`

### Modificar Comodidades
O grid de features em `index.html` usa emojis + texto. Adicionar item:
```html
<div class="item"><span>🔑</span><p>Seu recurso aqui</p></div>
```

### Links & CTAs
Sempre link WhatsApp em `script.js` via `abrirReserva()` - atualize `seunumerodetelefone` para número real

## Restrições & Considerações

- **Sem dependências externas**: Apenas fontes do Google Fonts
- **Imagens**: Hero usa Unsplash via URL direta (sem local storage)
- **Navegação mobile**: Simplificada - `nav ul` fica oculta em <768px (placeholder para future menu hamburger)
- **Performance**: Página estática - sem backend ou database
- **Formulários**: Não existem - toda ação de reserva redireciona para WhatsApp

## Próximos Passos Comuns

- Implementar menu hamburger mobile (atualmente nav ul é `display: none`)
- Adicionar galeria de fotos com modal lightbox
- Implementar formulário de contato (email ou CMS)
- Adicionar avaliações/reviews de hóspedes
- SEO: Adicionar meta tags, schema.org markup

## Dicas para Código Limpo

- Manter JavaScript vanilla (sem jQuery/frameworks)
- Reutilizar variáveis CSS do `:root` em vez de hardcoding cores
- Usar flexbox/grid para layouts (evitar floats)
- Adicionar comentários antes de funções não-óbvias (o código é simples e self-documenting)
