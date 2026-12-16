# vibhorsingh.com auth.md

> Authentication and provisioning guide for AI agents, MCP clients, and automated tools interacting with `https://vibhorsingh.com` and `bbox-mcp-server`.

## Audience

This document is for autonomous AI agents, developer tools, and MCP hosts that need to determine whether registration, OAuth, or credentials are required before accessing resources on `https://vibhorsingh.com` or using the BoundingBox MCP server (`bbox-mcp-server`).

## Authentication Status

`https://vibhorsingh.com` is a public static website and portfolio. It does **not** require authentication, does **not** host user accounts, and does **not** operate an OAuth 2.0 authorization server or agent registration endpoint.

- **Protected Resource Metadata (`/.well-known/oauth-protected-resource`):** Not published (no OAuth-protected API exists on this origin).
- **Authorization Server Metadata (`/.well-known/oauth-authorization-server`):** Not published.
- **Registration / Provisioning Endpoint:** None required for web access. For geospatial tool execution, provision `bbox-mcp-server` locally via npm (`npx -y bbox-mcp-server`).

## Supported Access Methods

| Surface | Access Method | Registration Required | Credentials Required |
| --- | --- | --- | --- |
| Website, portfolio & interactive tools (`https://vibhorsingh.com/`) | Public HTTPS (`none`) | No | No |
| Agent discovery files (`/llms.txt`, `/.well-known/*`, `/auth.md`) | Public HTTPS (`none`) | No | No |
| BoundingBox MCP server (`bbox-mcp-server`) | Local MCP over `stdio` | No | No (optional third-party env vars only) |

## Discovery & Provisioning Endpoints

Agents can read all public discovery documents directly over HTTPS without credentials:

- `GET https://vibhorsingh.com/auth.md` — This authentication and access guide
- `GET https://vibhorsingh.com/llms.txt` — Plain-text overview of `bbox-mcp-server` tools
- `GET https://vibhorsingh.com/.well-known/api-catalog` — RFC 9727 API catalog linkset
- `GET https://vibhorsingh.com/.well-known/mcp/server-card.json` — MCP server metadata card
- `GET https://vibhorsingh.com/.well-known/agent-skills/index.json` — Agent skills discovery index

### Provisioning `bbox-mcp-server`

`bbox-mcp-server` (v1.7.1) runs locally over `stdio` rather than as a hosted remote API. Provision it through your MCP client configuration:

```json
{
  "mcpServers": {
    "bbox": {
      "command": "npx",
      "args": ["-y", "bbox-mcp-server"]
    }
  }
}
```

- Setup and examples: https://vibhorsingh.com/boundingbox/mcp/
- Package: https://www.npmjs.com/package/bbox-mcp-server
- Source repository: https://github.com/iamvibhorsingh/bbox-mcp-server

## Credential Use

### Requests to `vibhorsingh.com`

- Do **not** send `Authorization` headers, bearer tokens, cookies, or API keys to `https://vibhorsingh.com`. All public pages, static assets, and discovery files are accessible anonymously via standard `GET` requests.
- Follow the `Content-Signal` and crawl rules published in `https://vibhorsingh.com/robots.txt`.

### Optional Environment Variables for `bbox-mcp-server`

All 12 tools in `bbox-mcp-server` work out of the box with no credentials using public upstream services (OpenStreetMap Nominatim/Overpass, FOSSGIS OSRM, Open-Meteo Copernicus DEM, and Overture Maps GeoParquet). For fallback geocoding, custom instances, or commercial/high-volume usage, supply optional environment variables to the local `stdio` process:

| Variable | Secret | Purpose |
| --- | --- | --- |
| `MAPBOX_ACCESS_TOKEN` | Yes | Optional Mapbox geocoding fallback for natural-language location queries in `get_bounds`. |
| `NOMINATIM_API_URL` | No | Custom Nominatim geocoding endpoint URL. |
| `PHOTON_API_URL` | No | Custom Photon geocoding fallback URL. |
| `OVERPASS_API_URL` | No | Custom Overpass API endpoint URL (default rotates between public instances). |
| `OSRM_API_URL` | No | Custom OSRM routing endpoint URL (default uses FOSSGIS / OSRM). |
| `ELEVATION_API_URL` | No | Self-hosted or paid elevation API URL (default Open-Meteo 90m Copernicus DEM API is for non-commercial use). |
| `MAX_H3_CELLS` | No | Safety cap for H3 grid generation (default: `50000`). |

Secrets such as `MAPBOX_ACCESS_TOKEN` must be supplied only to the local `bbox-mcp-server` process via environment variables; they are used solely to authenticate requests directly to the corresponding third-party upstream provider and are never sent to `vibhorsingh.com`.

## Contact

For questions or security reports, see `https://vibhorsingh.com/SECURITY.md` or contact `contact@vibhorsingh.com`.
