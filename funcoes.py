from flask import jsonify, request

def getProdQuant():
    tabela = {}
    if request.method == 'POST':
        tabela = request.get_json()
        Produto = tabela["Produto"]
        Quantidade = tabela["Quantidade"]
        tabela = {'Produto': Produto, 'Quantidade': Quantidade}
    return jsonify(tabela)
