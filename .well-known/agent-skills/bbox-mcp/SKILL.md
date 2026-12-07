---
name: bbox-mcp-server
description: Find, analyze, and inspect geospatial data with BoundingBox MCP.
---

# bbox-mcp-server

A geospatial toolkit for AI agents with 12 tools for coordinate conversion, H3, OpenStreetMap queries, Overture Places search, traffic controls, routing, elevation and line of sight, spatial geometry, and shareable verification maps.

- Version: 1.7.1
- Install: `npx -y bbox-mcp-server`
- Setup and samples: https://vibhorsingh.com/boundingbox/mcp/
- Repository: https://github.com/iamvibhorsingh/bbox-mcp-server
- Server card: https://vibhorsingh.com/.well-known/mcp/server-card.json

## Tools

- `get_bounds` — Get converted coordinates for a bounding box or natural-language location search (powered by Nominatim with configurable Photon & optional Mapbox fallbacks). Supports parsing WKT, GeoJSON, ogrinfo extent, Web Mercator tiles ('z/x/y'), single points ('lat,lng'), and raw coordinate strings, plus optional metric buffering.
- `get_h3_indices` — Get Uber H3 cell indices for a polygon (including interior holes), location boundary, or bounding box at a target resolution. When a WKT/GeoJSON polygon or named location boundary is provided, fills the exact polygon geometry (subtracting interior holes) rather than just its bounding rectangle.
- `generate_share_url` — Generates a URL that links to the visual Bounding Box tool to display these coordinates on a map. Supports WKT, GeoJSON, ogrinfo extent, tile 'z/x/y', and raw coordinate strings as input.
- `reverse_geocode` — Reverse geocode latitude and longitude coordinates to discover context, place name, address components, and OSM details ('what is here?').
- `search_overpass` — Execute an Overpass QL query to find POIs, roads, or other OSM features within an admin boundary area, bounding box, or radius. The server wraps your query in spatial filters, detects Overpass runtime errors, and returns structured JSON with provenance, completeness metadata, distance calculations, and a map link.
- `list_osm_tags` — Discovery tool to look up the correct OpenStreetMap tags for any category. Uses built-in category index and live Taginfo API fallback to prevent tag hallucination.
- `aggregate_overpass_h3` — Executes an Overpass query and bins the results into H3 hexagons at a specified resolution to analyze spatial density. Plots the top density hotspots on the shareable verification map.
- `calculate_route` — Calculate real-world travel distance, duration, turn-by-turn summary (with maneuver coordinates), GeoJSON route geometry, and route bounding box between two locations or coordinate pairs using OpenStreetMap routing (FOSSGIS / OSRM, or configurable OSRM_API_URL). Supports optional intermediate 'waypoints' and requesting 'alternatives' (up to 3 OSRM routes for side-by-side comparison with check_traffic_controls).
- `get_elevation` — Query terrain elevation in meters above sea level using the Open-Meteo 90m Copernicus DEM API (free for non-commercial use; commercial use requires a paid key or self-hosted ELEVATION_API_URL). Supports 4 modes: 'points' (discrete coordinates), 'grid' (N×N bbox sample statistics), 'line_of_sight' (3D terrain intervisibility with WGS84 Earth curvature & atmospheric refraction between two points), and 'profile' (cumulative elevation gain/loss and max grade % along a route_geometry or path).
- `spatial_calc` — Perform deterministic offline geometric calculations on bounding boxes, points, polygons, and 3D camera frustums (zero network calls): 'relation' (intersects, contains, overlap area %, union & intersection bbox between two geometries), 'point_in_geometry' (check if a point is inside a bbox or WKT/GeoJSON polygon respecting interior holes), 'distance_bearing' (WGS84 ellipsoidal Vincenty distance, initial/final bearings, geodesic midpoint, and ENU vector between two points), 'split_grid' (subdivide a bbox into an N x M grid), or 'camera_footprint' (3D ray-ellipsoid intersection to project a drone/aerial camera frustum onto the WGS84 ground polygon).
- `check_traffic_controls` — Check OpenStreetMap for traffic signals (traffic lights) and stop signs at a junction, within a radius of a coordinate/place, across a bounding box/area, or along a route corridor. Returns explicit booleans (has_traffic_signal, has_stop_sign), junction classification (control_type: 'traffic_signals' | 'stop_sign' | 'both' | 'none'), separate counts, exact coordinates, and a shareable verification map.
- `search_places` — Query Overture Maps global Places dataset (88M+ POIs merged from Meta, Microsoft, Foursquare, and others) directly via GeoParquet range requests. Returns rich commercial POI metadata often missing in OSM: existence confidence scores (0-1), brand & Wikidata IDs, websites, phones, emails, socials, structured addresses, operating status, taxonomy categories, and contributing data sources. Either 'location' or 'bbox' is required.

## Map verification

Open a tool's `share_url` to see its map preview. Open structured JSON or GeoJSON from the map's Help menu to inspect a larger result. Tool responses include provenance and warnings when available.

Respect the provider usage limits in the server README. Public endpoints are intended for light use.
