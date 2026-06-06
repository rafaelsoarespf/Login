import os
from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from dotenv import load_dotenv

BASE_DIR = os.path.dirname(os.path.dirname(__file__))
load_dotenv(os.path.join(BASE_DIR, '.env'))

app = Flask(__name__)
CORS(app, supports_credentials=True)

VALID_USER = os.getenv('LOGIN_USER', 'admin')
VALID_PASSWORD = os.getenv('LOGIN_PASSWORD', 'senha123')

@app.route('/')
def health_check():
    return jsonify({
        'status': 'ok',
        'message': 'Backend de login ativo',
    })

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json(silent=True) or {}

    username = data.get('username')
    password = data.get('password')

    if username == VALID_USER and password == VALID_PASSWORD:

        response = make_response(jsonify({
            'success': True,
            'message': 'Login realizado com sucesso',
        }))

        response.set_cookie(
            'SESSIONID',
            'abc123456',
            httponly=False
        )

        return response, 200

    return jsonify({
        'success': False,
        'message': 'Usuário ou senha inválidos',
    }), 401

if __name__ == '__main__':
    port = int(os.getenv('BACKEND_PORT', '5000'))
    app.run(host='0.0.0.0', port=port, debug=True)
