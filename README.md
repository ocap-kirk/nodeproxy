# Node Proxy

A simple proxy server that forwards requests to `localhost:7766` and automatically injects an Authorization header.

## What it does

- Runs a proxy server on `http://localhost:3009`
- Forwards all requests to `http://localhost:7766`
- Automatically adds your API key as a Bearer token to every request

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with your API key:
```
PERMIT_API_KEY=your_api_key_here
```

## Usage

Start the server:
```bash
npm start
```

The proxy will be running at `http://localhost:3009`. Send requests to this URL and they'll be forwarded to `localhost:7766` with your authentication automatically added.
