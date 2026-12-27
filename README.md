# NotifyHub

A service that other apps call to send emails reliably.

## Stack
PostgreSQL, Express + TypeScript, React, Node, Docker, Redis, GitHub Actions, AWS

```
notifyhub/
|-- backend/    # API and email worker
|-- frontend/   # React dashboard
```

## Local services

Requires Docker Desktop. Run all commands from the repo root.

1. Create your `.env` file, then change the password in it:
    ```bash
    cp .env.example .env
    ```
2. Start the services:
    ```bash
    docker compose up -d
    ```
3. Check them. All three should say `healthy`:
    ```bash
    docker compose ps
    ```
4. Stop them. Your data is kept:
    ```bash 
    docker compose down
    ```

Warning: `docker compose down -v` also deletes the database data.

| Service | Address | Used for |
|---|---|---|
| PostgreSQL | `127.0.0.1:15432` | Database |
| Redis | `127.0.0.1:6379` | Email queue |
| Mailpit inbox | http://localhost:8025 | Reading test emails |
| Mailpit SMTP | `127.0.0.1:1025` | Receiving test emails |
