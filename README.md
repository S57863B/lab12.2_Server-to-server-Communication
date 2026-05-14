# The Daily Grind — Server (Lab 12.1)

A Node.js/Express server for The Daily Grind coffee shop. Serves static HTML pages and exposes an API endpoint that fetches a random fun fact from an external public API.

## Setup

```bash
npm install
node server.js
```

Server runs on **http://localhost:3000**

## API

### `GET /api/fun-fact`

Fetches a random fun fact from [Useless Facts API](https://uselessfacts.jsph.pl/).

**Response (200)**
```json
{ "fact": "A standard deck of cards is a calendar..." }
```

**Response (500)**
```json
{ "error": "Could not fetch fun fact" }
```

## Pages

| `/` | Homepage with Fun Fact widget |
| `/menu.html` | Coffee and food menu |
| `/about.html` | Story, team, and location |