# Lume Estética — site demonstrativo

Site demonstrativo de portfólio para uma clínica de estética fictícia, criado para mostrar como uma página profissional pode apresentar serviços, preços e agendamento pelo WhatsApp sem complicação para a cliente.

> Marca, preços, horários e contato são fictícios. Nenhum depoimento ou resultado de tratamento é prometido — a página deixa isso claro no conteúdo.

## O que a página tem

- **Hero elegante** com foto do ambiente, chamada acolhedora e horários em destaque
- **Serviços com preços e duração**: 12 cuidados em 4 categorias (facial, corporal, depilação, sobrancelha e olhar), com filtro por categoria e selo nos mais procurados
- **Pacotes** com preço de/por, itens incluídos e **sessões incluídas em destaque**, incluindo um pacote em destaque
- **Contador demonstrativo de sessões restantes** em cada pacote: botões −/+ simulam o uso das sessões e o saldo fica salvo só no navegador (`localStorage`), rotulado como simulação local
- **Avaliação gratuita de primeira visita** em destaque (hero e seção de agendamento): pré-seleciona o serviço de R$ 0 demonstrativo e o fluxo confirma sem etapa de pagamento, sem Pix/cartão e sem promessa de resultado
- **Escolha da profissional** no agendamento: três profissionais fictícias demonstrativas ou "sem preferência", refletida no resumo ao vivo, na mensagem do WhatsApp, no lembrete e no retorno
- **Agendamento pelo WhatsApp**: a cliente escolhe serviço ou pacote, profissional, data e horário de preferência, nome e observações — a página monta a mensagem completa e abre o WhatsApp pronta para enviar
- **Lembrete do horário**: na tela de confirmação, a página monta uma mensagem pronta de lembrete com serviço, profissional, data e horário, com botão para abrir no WhatsApp (número fictício) e opção de copiar o texto — demonstrativo, sem envio automático
- **Lembrete de retorno demonstrativo**: após agendar (serviço, pacote ou avaliação), a confirmação sugere retorno em 30 dias com data calculada e mensagem pronta para copiar/abrir no WhatsApp fictício, deixando claro que nada é enviado automaticamente; a última visita fica salva só no navegador e, ao voltar, um aviso oferece agendar o retorno ou dispensar
- **Filtro que lembra a última categoria** escolhida (`localStorage`, validado contra as categorias reais) e restaura ao abrir
- **Tema claro/escuro**: segue o aparelho (`prefers-color-scheme`) e tem botão manual no topo cuja escolha fica salva neste navegador, com contraste legível nos dois temas
- **Barra fixa no celular** com "Agendar horário" e "Ver pacotes" sempre visíveis, com espaço reservado no fim da página para não cobrir o conteúdo
- **Prova social honesta e demonstrativa**: seção que mostra o que dá para conferir na própria página (preço visível, avaliação prévia, sem promessa de resultado) e deixa claro que depoimentos reais só entrariam com autorização — nenhum depoimento, nome ou avaliação fictícia
- **Horários que se ajustam ao dia**: sábado com grade reduzida, domingo bloqueado com aviso gentil, horários já passados escondidos no dia de hoje e limite de 60 dias para agendar
- **Resumo ao vivo** da escolha antes de enviar, com mensagens de erro claras e acessíveis
- **Etapa de pagamento demonstrativa** ao fechar o agendamento: Pix, cartão de crédito com parcelas ou pagar no local, com tela de confirmação antes de enviar pelo WhatsApp
- **Seção sobre** com fotos, diferenciais e posicionamento honesto sobre resultados
- **Comparador antes/depois demonstrativo e rotulado**: slider acessível por teclado (setas) sobre gradientes/texturas gerados em CSS, com aviso claro de que é imagem demonstrativa/ilustrativa — não é foto de cliente, não é antes/depois real de pessoa, resultados variam e nenhum é prometido
- **Quiz rápido de procedimento**: três perguntas (objetivo, tempo disponível, frequência) que sugerem um serviço, pacote ou a avaliação gratuita do catálogo, com preço e duração/sessões e botão que pré-seleciona a sugestão no agendamento; aviso honesto de que não é diagnóstico médico nem substitui a avaliação
- **Atendimento inicial com orçamento por perguntas rápidas**: objetivo, cuidados escolhidos (serviços e pacotes), prazo e nome opcional geram resumo com total demonstrativo somado dos preços do catálogo, mensagem pronta para o WhatsApp fictício e opção de copiar — sem compromisso, valor final confirmado na avaliação
- **Internet fraca/offline**: `sw.js` (service worker com cache versionado) guarda o essencial (HTML, CSS, JS e imagens) neste aparelho; navegação tenta a rede e cai para a cópia salva sem conexão, arquivos abrem do cache e atualizam em segundo plano; registro protegido só em http(s) — em `file://` nada é registrado e a página segue normal; aviso honesto na página quando está offline ou a conexão parece fraca
- **Horários de atendimento** e **perguntas frequentes** (avaliação, remarcação, pagamento, resultados)
- Botão flutuante de WhatsApp, menu móvel, animações suaves de entrada e respeito a `prefers-reduced-motion`
- Movimento cinematográfico: hero em camadas com título revelado palavra por palavra, parallax leve, revelação escalonada por rolagem, contadores do próprio catálogo, barra de progresso de leitura e microinterações nos botões e cartões (CSS + JS puro, só `transform`/`opacity`, desligado com `prefers-reduced-motion`)

## Tecnologias

- HTML5 semântico, CSS3 (variáveis, grid, flexbox) e JavaScript puro, sem framework
- Fontes Cormorant Garamond e Jost (Google Fonts)
- SEO básico: meta description, Open Graph e dados estruturados (JSON-LD) de negócio de beleza
- Acessibilidade: foco visível reforçado, link para pular ao conteúdo, labels e ajudas ligadas aos campos (`aria-describedby`), contagem e resumo anunciados (`aria-live`), menu fechável com Esc devolvendo o foco, modal com foco inicial no título, Esc nativo e foco devolvido a quem abriu, FAQ com `details/summary`
- Imagens em WebP otimizadas para web, com carregamento preguiçoso (`loading="lazy"`) e decodificação assíncrona (`decoding="async"`) fora do hero, e pré-carregamento da imagem principal

## Como rodar

É um site estático: basta abrir o `index.html` no navegador ou servir a pasta com qualquer servidor simples:

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Pagamento (demonstrativo)

A página tem uma etapa de pagamento no fechamento, com três opções:

- **Pix** — QR Code ilustrativo e código copia-e-cola fictício
- **Cartão de crédito** — formulário demonstrativo com máscara, conferência de formato e parcelas (use o cartão de teste `4242 4242 4242 4242`)
- **Pagar no local, no dia do atendimento**

É uma **simulação visual**: nenhum pagamento real é processado, nenhum dado de cartão é enviado para servidor ou armazenado, e a tela de confirmação deixa isso explícito.

Num projeto real, o pagamento entra por um **provedor/gateway reconhecido** (Pix e cartão): o cliente paga na página segura do provedor ou com os dados trafegando direto para ele — o site **nunca armazena número de cartão**. A confirmação do pagamento chega ao sistema por **webhook verificado** (assinatura conferida) do provedor, e só então o pedido/agendamento é dado como pago.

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
├── script.js       # serviços, pacotes, filtros, quiz, orçamento e agendamento
├── sw.js           # cache versionado do essencial (internet fraca/offline)
└── imagens/        # fotos otimizadas em WebP
```

## Segurança

- **Pagamento sem guardar cartão**: esta página nunca pede nem guarda número, validade ou CVV. O fluxo demonstrativo mostra Pix fictício e cartão apenas como simulação de parcelas; num projeto real, o cliente paga pelo Pix do negócio ou pelo link seguro da operadora de pagamento (ex.: PagBank ou InfinitePay), informa o cartão só na página da operadora e o dinheiro cai na conta cadastrada nela. Preço à vista, parcelas e taxa da operadora aparecem antes de confirmar.
- **Área do dono** (`#area-dono`, arquivos `seguranca.js` e `seguranca.css`): senha forte obrigatória (mínimo de 12 caracteres com maiúscula, minúscula, número e símbolo, sem senha comum, sequência óbvia ou nome do negócio), guardada só como hash com sal (PBKDF2) — nunca em texto puro. Verificação em duas etapas opcional com aplicativo autenticador (TOTP) e códigos de recuperação de uso único guardados como hash; o segredo do autenticador fica cifrado com a senha do dono. Sessão expira após 15 minutos de inatividade, tentativas erradas repetidas bloqueiam o acesso por alguns minutos, há registro de acessos e botão para desconectar de todos os aparelhos (trocar a senha também encerra as outras sessões).
- **Limite honesto da demonstração**: sem servidor, a credencial de teste e o registro ficam só neste navegador, e a redefinição de acesso demonstrativo apaga a senha de teste deste aparelho para ninguém ficar trancado fora da vitrine. Num projeto real de cliente, login, sessões, registro e recuperação rodam no servidor, com aviso ao dono em login novo — o desenho de segurança é o mesmo, com a proteção valendo em todos os aparelhos.
