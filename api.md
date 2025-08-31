# API Documentation

## Overview

This API provides dual-mode search capabilities: enhanced product search with custom fuzzy parameters and location-based discovery.

## Base URL
```
http://localhost:3000/api
```

## Search Endpoints

### 1. Product Search
**Endpoint**: `GET /search/:indexName`

**Purpose**: Fuzzy search across products, customers, and categories with custom parameters.

**Parameters**:
- `q` (required): Search query
- `type` (optional): Search type - `match`, `wildcard`, `fuzzy`, `prefix` (default: `match`)
- `fuzziness` (optional): Fuzzy matching level - `AUTO` or integer 0-2 (default: `AUTO`)
- `max_expansions` (optional): Maximum query expansions (default: 50)
- `size` (optional): Results per page 1-100 (default: 10)
- `from` (optional): Pagination offset (default: 0)
- `sort` (optional): Sort field
- `fields` (optional): Comma-separated fields to search

**Example**:
```bash
GET /api/search/ecommerce_orders?q=shirt&type=fuzzy&fuzziness=2&max_expansions=30
```

**Response**:
```json
{
  "took": 45,
  "total": 150,
  "hits": [
    {
      "id": "123",
      "score": 0.85,
      "source": {
        "order_id": 123,
        "customer_full_name": "John Doe",
        "products": [
          {
            "product_name": "Blue Shirt",
            "price": 29.99
          }
        ]
      }
    }
  ]
}
```

### 2. Location-Based Search
**Endpoint**: `GET /geo/search`

**Purpose**: Find orders within a specified distance from a city.

**Parameters**:
- `city` (required): City name (cairo, london, new york, tokyo, sydney, abu dhabi)
- `distance` (optional): Search radius with unit (default: `5000km`)

**Example**:
```bash
GET /api/geo/search?city=cairo&distance=1000km
```

**Response**:
```json
{
  "took": 120,
  "total": 25,
  "hits": [
    {
      "_id": "456",
      "distance_km": 45.2,
      "_source": {
        "order_id": 456,
        "customer_full_name": "Ahmed Ali",
        "geoip": {
          "city_name": "Alexandria"
        }
      }
    }
  ]
}
```

### 3. Product Analytics
**Endpoint**: `GET /analytics/products`

**Purpose**: Get product performance analytics with filtering.

**Parameters**:
- `category` (optional): Filter by product category
- `manufacturer` (optional): Filter by manufacturer

**Example**:
```bash
GET /api/analytics/products?category=Men's Clothing
```

**Response**:
```json
{
  "top_selling_products": {
    "buckets": [
      {
        "key": "Blue Shirt",
        "doc_count": 45
      }
    ]
  },
  "sales_by_category": {
    "buckets": [
      {
        "key": "Men's Clothing",
        "doc_count": 120,
        "total_sales": {
          "value": 3599.80
        }
      }
    ]
  }
}
```

### 4. Dashboard Overview
**Endpoint**: `GET /dashboard/overview`

**Purpose**: Get global sales and order analytics.

**Parameters**:
- `time_range` (optional): Time period (default: `24h`)
- `geo_bounds` (optional): Geographic bounds as JSON string

**Example**:
```bash
GET /api/dashboard/overview?time_range=7d
```

**Response**:
```json
{
  "total_sales": {
    "value": 125000.50
  },
  "total_orders": {
    "value": 2500
  },
  "sales_over_time": {
    "buckets": [
      {
        "key_as_string": "2024-01-01T00:00:00.000Z",
        "doc_count": 150
      }
    ]
  },
  "orders_by_location": {
    "buckets": [
      {
        "key": "abc123",
        "doc_count": 45
      }
    ]
  }
}
```

### 5. Document Indexing
**Endpoint**: `POST /document`

**Purpose**: Index a new document into OpenSearch.

**Body**:
```json
{
  "index": "ecommerce_orders",
  "document": {
    "order_id": 789,
    "customer_full_name": "Jane Smith",
    "products": [
      {
        "product_name": "Red Dress",
        "category": "Women's Clothing",
        "price": 89.99
      }
    ]
  },
  "id": "optional-custom-id"
}
```

**Response**:
```json
{
  "success": true,
  "index": "ecommerce_orders",
  "id": "abc123",
  "result": "created"
}
```

## Custom Search Parameters Explained

### Fuzzy Search Optimization
```javascript
// Default OpenSearch fuzzy search
{
  "fuzziness": "AUTO",        // Smart detection based on term length
  "max_expansions": 50,       // Limits query explosion
  "type": "best_fields"       // Optimizes relevance scoring
}
```

**Why These Values**:
- `fuzziness: "AUTO"`: Adapts to term length (1 for short terms, 2 for long)
- `max_expansions: 50`: Prevents performance issues with large datasets
- `type: "best_fields"`: Prioritizes fields with better matches

### Geo-Spatial Query Structure
```javascript
{
  "query": {
    "geo_distance": {
      "distance": "5000km",
      "geoip.location": { "lat": 30.1, "lon": 31.3 }
    }
  },
  "sort": [{
    "_geo_distance": {
      "geoip.location": { "lat": 30.1, "lon": 31.3 },
      "order": "asc",
      "unit": "km"
    }
  }]
}
```

**Key Features**:
- Distance-based filtering
- Results sorted by proximity
- Distance included in response

### Nested Product Aggregations
```javascript
{
  "aggs": {
    "products_nested": {
      "nested": { "path": "products" },
      "aggs": {
        "top_selling_products": {
          "terms": { "field": "products.product_name.keyword" }
        }
      }
    }
  }
}
```

**Why Nested**:
- Prevents cross-product contamination
- Accurate aggregations on product data
- Better performance for complex queries

## Error Responses

### Validation Errors (400)
```json
{
  "error": "Validation failed",
  "details": [
    {
      "message": "\"q\" is required",
      "path": ["q"]
    }
  ]
}
```

### Search Errors (500)
```json
{
  "error": "Search failed",
  "message": "OpenSearch query error details"
}
```

### Not Found (404)
```json
{
  "error": "City not found",
  "message": "The city 'invalid_city' is not in our location database."
}
```

## Rate Limiting

- No explicit rate limiting implemented
- Frontend uses 500ms debounce to prevent API spam
- OpenSearch handles concurrent requests automatically

## Performance Notes

- Search queries: < 100ms response time
- Geo queries: < 200ms with distance calculations
- Analytics queries: < 300ms for complex aggregations
- Index size optimized with custom mappings
