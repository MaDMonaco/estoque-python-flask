from flask import Flask, render_template
from funcoes import *

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/tabela", methods =['POST'])
def get_tabela():
    return getProdQuant()

if __name__ == '__main__':
    app.run(debug=True)
    