# 📦 Estoque — Python + Flask

Mini aplicação web de cadastro de estoque desenvolvida com **Python (Flask)** no back-end e **HTML/CSS/JavaScript** no front-end. O formulário envia o nome do produto e a quantidade para o servidor, que devolve os dados em JSON e o JavaScript exibe o item em uma lista.

## ✨ Funcionalidades

- Página inicial renderizada a partir do template `templates/index.html`.
- Formulário com **Produto** (texto) e **Quantidade** (número).
- Envio assíncrono via `fetch` (`POST /tabela`) com corpo JSON:

```json
{ "Produto": "Caneta", "Quantidade": "10" }
```

- A rota `/tabela` valida o método e devolve o JSON com produto e quantidade; o front-end cria o item na lista `<ul id="Lista">` e limpa o formulário.

## 🛠️ Tecnologias

- Python 3
- [Flask](https://flask.palletsprojects.com/) (`Flask`, `render_template`, `jsonify`, `request`)
- HTML5, JavaScript (Fetch API)

## 📁 Estrutura

```text
app.py                 # Aplicação Flask e rotas ("/" e "/tabela")
funcoes.py             # Função getProdQuant(): lê o JSON enviado e devolve os dados
templates/
└── index.html         # Formulário de produto/quantidade e lista de itens
static/
└── script.js          # Captura o submit, chama POST /tabela e monta a lista
```

## ▶️ Como executar

Pré-requisitos: Python 3 instalado.

```bash
# (opcional) criar e ativar um ambiente virtual
python -m venv .venv
.venv\Scripts\activate        # Windows
source .venv/bin/activate     # Linux / macOS

# instalar a dependência
pip install flask

# executar a aplicação
python app.py
```

Acesse em: <http://127.0.0.1:5000>

## 📝 Observações

- Não há banco de dados nem persistência: os itens são adicionados apenas no DOM da página e somem ao recarregá-la. A rota `/tabela` apenas devolve os dados recebidos.
- Projeto acadêmico/auxiliar mantido como entregue originalmente.
