# Home lab deployment rules

The user chose these for services deployed to the home lab. A repo's own documented rules win where they differ. When a service can't follow one, say which and why, and ask.

## Shape

- Deploy with Docker Compose.
- Reach a service over the tailnet through a Tailscale sidecar: the app container uses `network_mode: service:<sidecar>`, and no port is published on the host.
- Run containers as a non-root user.
- Keep data in named volumes. Host credentials (`~/.ssh`, cloud credentials, the Docker socket) stay on the host.

## Images

Pin an exact version tag (`postgres:18.1`, not `postgres:18` or `latest`). Update it on purpose, in a commit.

## App secrets

Use Compose secrets: declare them under the top-level `secrets:`, grant them per service, and read them from `/run/secrets/<name>`. Compose bind-mounts the file with its host permissions, so the container's non-root user must be able to read it. For an image that only accepts environment variables, use an untracked `.env` file and say so.

## Every service gets

- A memory limit.
- Log rotation (`max-size` and `max-file`), because Docker's default `json-file` driver never rotates.
- A health check, with `depends_on: condition: service_healthy` where another service waits on it.
- `restart: unless-stopped`.

## SQLite backups

Run `VACUUM INTO` nightly to a new file, then copy that file to a second machine. It is safe on a live database; a plain copy of the database file is not. This can lose up to a day of data. When that is too much for a service, propose Litestream.
