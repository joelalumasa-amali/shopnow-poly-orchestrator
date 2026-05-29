from flask import Flask, jsonify
import os
import socket

app = Flask(__name__)

@app.route('/health')
def health():
    return jsonify({"status": "ok"})

@app.route('/api/products')
def products():
    return jsonify({
        "host": socket.gethostname(),
        "products": [
            {"id": 1, "name": "Laptop", "price": 999},
            {"id": 2, "name": "Phone", "price": 499},
            {"id": 3, "name": "Tablet", "price": 299}
        ]
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
