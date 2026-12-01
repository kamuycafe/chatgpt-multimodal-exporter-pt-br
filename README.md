# ChatGPT Multimodal Exporter PT-BR

Userscript para exportar conversas do ChatGPT em JSON e baixar anexos disponíveis. A edição PT-BR do Kamuy Café parte da versão original 0.7.2.

Versão atual **0.7.3**, validada no Opera GX com Tampermonkey. Consulte o [histórico de versões](CHANGELOG.md).

## Instalação

1. Instale o [Tampermonkey](https://www.tampermonkey.net/) no navegador.
2. Abra o [instalador do userscript 0.7.3](https://github.com/kamuycafe/chatgpt-multimodal-exporter-pt-br/releases/download/v0.7.3/chatgpt-multimodal-exporter-pt-br.user.js), confira o nome e as permissões e clique em **Instalar**. Se o navegador baixar o arquivo, abra **Utilitários** no painel do Tampermonkey e importe o `.user.js`.
3. Se você já usa a edição original, desative-a no painel do Tampermonkey para evitar que os dois scripts rodem juntos.
4. Abra o [ChatGPT](https://chatgpt.com/), entre na sua conta e recarregue a página. Os controles aparecem no canto inferior direito. Se não aparecerem, confira se o Tampermonkey pode executar scripts de usuário e acessar o site.

## Como usar

- Use **Arrastar** para mover o painel aberto e **Restaurar posição** para voltar ao canto inferior direito.
- Clique em **Recolher** para reduzir o painel ao botão **GPT Exporter** com uma caneca. Clique nesse botão para expandir. A posição e o estado são lembrados após recarregar a página no mesmo domínio, e o painel se ajusta ao espaço visível.
- Use **Mostrar conta** e **Ocultar conta** para controlar os indicadores de conta. Eles começam ocultos a cada carregamento da página.

| Tarefa | Onde clicar | Resultado |
| --- | --- | --- |
| Exportar uma conversa | Abra a conversa e escolha **Exportar JSON desta conversa** | Um arquivo JSON |
| Baixar anexos | Na conversa, escolha **Baixar arquivos identificados nesta conversa** | Arquivos selecionados e ainda disponíveis |
| Exportar em lote | Abra **Exportar JSON + anexos em lote (selecionável)** e marque as conversas | Um ZIP com os dados e o relatório `summary.json`. Marque **Incluir anexos (ZIP)** para incluir os arquivos disponíveis |
| Salvar automaticamente | Abra **Configurações do salvamento automático**, escolha uma pasta e ajuste o intervalo | Cópias na pasta selecionada enquanto o ChatGPT estiver aberto e o navegador conceder acesso à pasta |

O salvamento automático depende do seletor de pastas do navegador. Links de anexos podem expirar e mudanças nas APIs internas do ChatGPT podem interromper a exportação. Alguns textos de diagnóstico permanecem no idioma original.

## Privacidade e permissões

- O script usa a sessão aberta no ChatGPT para ler as conversas e solicitar anexos. Ele usa `unsafeWindow` para consultar dados da página, `GM_download` e `GM_xmlhttpRequest` para baixar arquivos e `GM_addStyle` para exibir os controles.
- O Tampermonkey carrega o Preact 10.28.0 pelo jsDelivr. A obtenção de anexos pode envolver `oaiusercontent.com` e outros endereços de mídia da OpenAI. As exportações são gravadas no navegador ou na pasta escolhida, sem envio pelo script a um servidor do Kamuy Café.
- Conversas, anexos e metadados podem conter dados pessoais. O estado do salvamento automático inclui identificadores de conta e o e-mail pode aparecer ao exibir os indicadores de conta e no nome da pasta. Revise arquivos, caminhos e mensagens de diagnóstico antes de compartilhá-los.
- Nesta edição, os registros de sessão e conta foram retirados do console, assim como os valores das credenciais da dica de diagnóstico. O fluxo de exportação foi preservado.

## Créditos e licença

- **Projeto original** por [ha0xin](https://github.com/ha0xin), com contribuição de [xiao-cold](https://github.com/xiao-cold) na [versão 0.7.2](https://github.com/ha0xin/chatgpt-multimodal-exporter/releases/tag/v0.7.2).
- **Localização PT-BR** por Kamuy Café.
- **Dependências e créditos**. Preact (Jason Miller), Preact Signals (Preact Team), fflate (Arjun Barrett) e Sonner (Emil Kowalski). Os avisos integrais acompanham o userscript.

A licença MIT original está em [LICENSE](LICENSE).
