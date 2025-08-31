# SearchDash - Search Platform
+ Built with OpenSearch (open-source Elasticsearch alternative)

An intelligent search platform built with OpenSearch that provides enhanced product discovery and location-based insights for your data application.

## Architecture
<img width="1564" height="360" alt="image" src="https://github.com/user-attachments/assets/c01efa57-eaaa-4b2c-b24b-70dcee0da6a5" />

## Project Structure

```
├── backend-service/     # Backend API
│   ├── server.js             # Main API server
│   ├── setup-ecommerce-index.js  # Index configuration
│   └── test-api.js           # API testing suite
└── frontend-worker/       # Frontend React app
```


## Features

### Enhanced Product Search
- **Fuzzy matching**
- **Custom relevance scoring**, 
- **Multi-field search**

### Location-Based Discovery
- **Geo-spatial search** - find products by location proximity
- **Distance-based ranking** - prioritizes nearby results
- **Local market insights** - discover popular items in specific areas

## Implementations Extras

### Custom Search Parameters
- Tuned fuzzy search parameters for better relevance
- Optimized `fuzziness`, `max_expansions`, and scoring algorithms
- Nested product structure for accurate aggregations

### Geo-Spatial Features
- City-to-coordinates mapping
- Distance-based filtering and ranking
- Location-aware trend analysis
  
### [📖 API Documentation]([./phase1-opensearch-api/api.md](https://github.com/Shahsmit075/open-search-fe/blob/master/api.md))
```
/api/search/:indexName     # Fuzzy product search
/api/geo/search            # Location-based search
/api/analytics/products    # Product analytics
/api/dashboard/overview    # Sales overview
```
## Use Cases

- E-commerce product search with fuzzy matching
- Location-based product discovery
- Local market trend analysis
- Real-time sales analytics and insights
