# Lume Estética — site demonstrativo

Site demonstrativo de portfólio para uma clínica de estética fictícia, criado para mostrar como uma página profissional pode apresentar serviços, preços e agendamento pelo WhatsApp sem complicação para a cliente.

> Marca, preços, horários e contato são fictícios. Nenhum depoimento ou resultado de tratamento é prometido — a página deixa isso claro no conteúdo.

## O que a página tem

- **Hero elegante** com foto do ambiente, chamada acolhedora e horários em destaque
- **Serviços com preços e duração**: 12 cuidados em 4 categorias (facial, corporal, depilação, sobrancelha e olhar), com filtro por categoria e selo nos mais procurados
- **Pacotes** com preço de/por e itens incluídos, incluindo um pacote em destaque
- **Agendamento pelo WhatsApp**: a cliente escolhe serviço ou pacote, data e horário de preferência, nome e observações — a página monta a mensagem completa e abre o WhatsApp pronta para enviar
- **Horários inteligentes**: sábado com grade reduzida, domingo bloqueado com aviso gentil, horários já passados escondidos no dia de hoje e limite de 60 dias para agendar
- **Resumo ao vivo** da escolha antes de enviar, com mensagens de erro claras e acessíveis
- **Seção sobre** com fotos, diferenciais e posicionamento honesto sobre resultados
- **Horários de atendimento** e **perguntas frequentes** (avaliação, remarcação, pagamento, resultados)
- Botão flutuante de WhatsApp, menu móvel, animações suaves de entrada e respeito a `prefers-reduced-motion`

## Tecnologias

- HTML5 semântico, CSS3 (variáveis, grid, flexbox) e JavaScript puro, sem framework
- Fontes Cormorant Garamond e Jost (Google Fonts)
- SEO básico: meta description, Open Graph e dados estruturados (JSON-LD) de negócio de beleza
- Acessibilidade: foco visível, link para pular ao conteúdo, contagem de resultados anunciada para leitores de tela, FAQ com `details/summary`
- Imagens em WebP otimizadas para web

## Como rodar

É um site estático: basta abrir o `index.html` no navegador ou servir a pasta com qualquer servidor simples:

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Como adaptar para uma clínica real

1. Troque a constante `WHATSAPP` no início do `script.js` pelo número oficial (código do país + DDD + número, só dígitos).
2. Ajuste as listas `SERVICOS` e `PACOTES` no `script.js` com os cuidados, preços e durações reais.
3. Ajuste `HORARIOS_SEMANA` e `HORARIOS_SABADO` conforme a agenda da clínica.
4. Substitua marca, textos, fotos (`imagens/`) e horários no `index.html`.
5. Remova a faixa de "projeto demonstrativo" do topo e do rodapé.
6. Publique em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages) e conecte o domínio da clínica.

## Estrutura

```
demo-estetica/
├── index.html      # página completa
├── estilo.css      # identidade visual rosé/dourado, responsivo
├── script.js       # serviços, pacotes, filtros e agendamento
└── imagens/        # fotos otimizadas em WebP
```
