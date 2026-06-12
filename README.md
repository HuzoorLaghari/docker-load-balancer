# Docker Nginx Load Balancer

A containerized load-balanced web application architecture using **Nginx** as a reverse proxy / round-robin load balancer to distribute traffic across multiple instances of a **Node.js (Express)** web server.

---

## 🏗️ Architecture

```
                    ┌─────────────────────────┐
                    │     Client Request      │
                    └────────────┬────────────┘
                                 │ (Port 8080)
                                 ▼
                    ┌─────────────────────────┐
                    │      Nginx Container    │
                    │     (Load Balancer)     │
                    └──────┬───┬───────────┬──┘
                           │   │           │
            ┌──────────────┘   │           └──────────────┐
            │ (Round-Robin)    │ (Round-Robin)            │ (Round-Robin)
            ▼                  ▼                          ▼
 ┌────────────────────┐ ┌────────────────────┐ ┌────────────────────┐
 │  web1 Container    │ │  web2 Container    │ │  web3 Container    │
 │ (Node.js/Express)  │ │ (Node.js/Express)  │ │ (Node.js/Express)  │
 └────────────────────┘ └────────────────────┘ └────────────────────┘
```

- **Nginx**: Listens on port `8080` (mapped to host) and proxies requests to the upstream web servers in a round-robin fashion.
- **Web Servers (`web1`, `web2`, `web3`)**: Running Node.js/Express apps inside the internal Docker bridge network (`lb-network`), listening on port `3000`.

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/) installed on your machine.

### Installation & Run

1. Clone the repository:
   ```bash
   git clone https://github.com/HuzoorLaghari/docker-load-balancer.git
   cd docker-load-balancer
   ```

2. Start the services using Docker Compose:
   ```bash
   docker compose up --build
   ```

3. Open your browser and navigate to:
   [http://localhost:8080](http://localhost:8080)

---

## 🛠️ Project Structure

```
docker-load-balancer/
├── docker-compose.yml       # Docker Compose setup for Nginx and Web instances
├── nginx/
│   └── nginx.conf           # Nginx upstream configuration & load balancing rules
├── web/
│   ├── Dockerfile           # Docker image definition for the Node.js application
│   ├── app.js               # Express.js application serving static UI & APIs
│   ├── package.json         # Node.js dependencies & scripts
│   └── public/
│       └── index.html       # Web UI showing server stats in real-time
└── .gitignore               # Ignored files (node_modules, logs, etc.)
```

---

## ⚙️ How it Works

### 1. Load Balancing (Nginx Config)
In [nginx.conf](nginx/nginx.conf), we define our upstream server group:
```nginx
upstream web_servers {
    server web1:3000;
    server web2:3000;
    server web3:3000;
}
```
Nginx automatically routes traffic between these servers. Additionally, we append a custom response header `X-Served-By` to inspect which backend server processed your request:
```nginx
add_header X-Served-By $upstream_addr;
```

### 2. Express Backend
The Node.js backend serves static files from the `web/public` directory and exposes a JSON API endpoint `/api/info` displaying server statistics:
- System hostname and OS platform
- Dynamic CPU/Memory usage
- Total request count handled by the specific instance
