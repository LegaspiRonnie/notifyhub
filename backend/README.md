# Backend 

The Express + TypeScript API and the worker that sends queued emails will go here.

## How to run 

Requires Node.js and npm. Run all commands from the 'backend/' folder.

1. Install the packages: 

    ```bash
    npm install 
    ```

2. Start the server for development. It restarts when you save a file:
    
    ```bash 
    npm run dev 
    ```
3. Check that it works by opening http://localhost:3000/health. You should see:

    ```json
    { "status": "ok" }
    ```

### Run the compiled version 

    ```bash 
    npm run build 
    npm start 
    ```

## Settings

| Name | Default | What it does |
|---|---|---|
| `PORT` | `3000` | The port the server listens on |

The server does not read `.env` files yet. To use another port in Git Bash:

```bash
PORT=4000 npm run dev
```


