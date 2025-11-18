# yeah so i pretty much used this to "rat trap" the example code https://cs391-url-shortener.vercel.app/
# by opening a reverse proxy on my machine and serving this server and passing the reverse proxy url to the example code
# to reverse engineer the server side code. except it's just a HTTP/1.1 GET request.... so yah. i think.
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import datetime

class SimpleHTTPRequestHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        # log request details
        timestamp = datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        client_ip = self.client_address[0]
        user_agent = self.headers.get('User-Agent', 'Unknown')
        referer = self.headers.get('Referer', 'None')

        print(f"[{timestamp}] GET request from {client_ip}")
        print(f"  Path: {self.path}")
        print(f"  User-Agent: {user_agent}")
        print(f"  Referer: {referer}")
        print(f"  Headers: {dict(self.headers)}")
        print("-" * 50)

        self.send_response(200)

        # fail the request by just not replying
        # return

        # send headers
        self.send_header('Content-type', 'application/json')
        self.end_headers()

        response = {
            'message': 'Hello from the rat trap server!',
            'method': 'GET',
            'path': self.path,
            'client_ip': client_ip,
            'user_agent': user_agent,
            'timestamp': timestamp
        }

        self.wfile.write(json.dumps(response, indent=2).encode())

def run_server(port=6969):
    server_address = ('', port)
    httpd = HTTPServer(server_address, SimpleHTTPRequestHandler)
    print(f"Server running on port {port}...")
    print(f"Try: http://localhost:{port}/")
    httpd.serve_forever()

if __name__ == '__main__':
    run_server()
