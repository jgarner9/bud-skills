# Go rules

The user chose these. A repo's own documented rules win where they differ. When a design needs a different answer, ask first and record it as an ADR.

## SQLite driver

Use `modernc.org/sqlite` through `database/sql` (driver name `sqlite`). It is already approved, so it needs no "Why this dependency?" question. It is pure Go, so `CGO_ENABLED=0` and cross-compiling from macOS to Linux work. Run `govulncheck` when you add it.

## Errors

- **Wrap with context**, `%w` last: `fmt.Errorf("open race %d: %w", id, err)`. Name the operation that failed.
- **Add a named error only when a caller branches on it**: a sentinel (`var ErrNotFound = errors.New(...)`) checked with `errors.Is`, or a type when the caller needs its fields, checked with `errors.AsType` (`errors.As` before Go 1.26).
- **Handle once**: a function either logs an error or returns it. Log where the error stops travelling, such as the HTTP handler or `main`.

## Logging

- Use `log/slog`. Create one `*slog.Logger` in `main` and pass it in as a parameter or struct field.
- Use the text handler in a terminal and the JSON handler in Docker.

## Layout

Grow the layout as the code earns it:

1. Start flat: `package main` at the repo root, split into several files by topic.
2. Add `internal/<name>/` when a second package earns its place.
3. Add `cmd/<program>/` when the repo gets a second program.

## HTTP

- Use `net/http` and its `ServeMux` patterns (`"GET /races/{id}"`, `r.PathValue("id")`). Middleware is `func(http.Handler) http.Handler`.
- Build an explicit `http.Server` and set its timeouts, because zero means no limit: `ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout` and `IdleTimeout`. A long-lived response (server-sent events, a stream) sets its own deadlines with `http.ResponseController`.
