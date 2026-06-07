Prompt utilizado:
Preciso criar uma aplicação web simples com HTML, CSS e JavaScript puro (sem frameworks). A aplicação tem duas telas: uma de login e uma lista com CRUD. Requisitos:
Login com usuário "aluno" e senha "fiap2025"; credenciais erradas mostram mensagem de erro na tela
Campos vazios no login não podem ser enviados
Após o login, exibir uma lista de filmes assistidos (tema livre, escolhi filmes)
A lista começa com 3 itens
É possível adicionar um item ao início ou ao fim da lista
É possível editar qualquer item individualmente
É possível remover qualquer item individualmente (por índice, não por valor)
Nenhum campo pode ser salvo vazio; erro deve aparecer na tela
Ao editar, cancelar ou confirmar vazio mantém o item original
Os dados ficam em um array de strings
Toda lógica dentro de funções nomeadas
Sem comentários no código



ChatGPT (OpenAI)
Resposta: Gerou um código funcional, mas usou addEventListener em quase tudo, inclusive para os botões da lista, o que complica a leitura para quem está aprendendo. Também separou o evento de clique do botão de edição usando querySelector dentro de um loop, o que é um padrão mais avançado do que o necessário.

Problemas:
Usou addEventListener onde onclick direto seria mais simples e suficiente
O CSS ficou genérico demais — parecia uma página qualquer, sem personalidade
A remoção usava filter com comparação de valor, o que viola o requisito de remoção por índice
Não tratou o caso de editar e confirmar com campo vazio (simplesmente salvava string vazia)


Gemini
Resposta: Tentou ser mais completo e adicionou funcionalidades não pedidas, como contador de filmes e botão de "limpar lista". O código era longo e difícil de seguir.
Problemas: Adicionou recursos extras que não foram pedidos e não precisam ser explicados
Usou localStorage para persistir os dados, o que não era um requisito e foge do escopo da atividade
A estrutura de funções estava misturada com código solto fora de funções, violando o requisito
O CSS usou animações pesadas que deixavam a interface lenta


Claude
Resposta: Gerou um código limpo, direto e dentro do que foi pedido. Usou estruturas simples (for, var, onclick), manteve tudo dentro de funções nomeadas e seguiu os requisitos sem adicionar nada extra.
Problemas: O botão de editar inicialmente não substituía o span pelo input corretamente — precisou de um pequeno ajuste manual na função abrirEdicao
O CSS inicial estava um pouco apagado visualmente — fiz ajustes para deixar mais apresentável


IA escolhida: Claude
Escolhi o código do Claude como base porque foi o único que respeitou todos os requisitos sem adicionar complexidade desnecessária. O uso de var, for simples e onclick direto está alinhado com o que foi ensinado em aula. Os dois ajustes que precisei fazer foram pequenos e fáceis de entender e explicar.