import requests
import pytest

# ----------------------------
# Config / constants
# ----------------------------
BASE_URL = "http://localhost:5080/api/default/_search"
COOKIES = {
    "jenkins-timestamper-offset": "-19800000",
    "auth_tokens": "eyJhY2Nlc3NfdG9rZW4iOiJCYXNpYyBjbTl2ZEVCbGVHRnRjR3hsTG1OdmJUcERiMjF3YkdWNGNHRnpjeU14TWpNPSIsInJlZnJlc2hfdG9rZW4iOiIifQ=="
}
HEADERS = {
    "Accept": "application/json, text/plain, */*",
    "Content-Type": "application/json"
}

PAYLOAD = {
    "query": {
        "sql": 'select * from "k8slogs"',
        "start_time": 1753190128998000,
        "end_time": 1756814400000000,
        "from": 0,
        "size": 50,
        "quick_mode": False,
        "streaming_output": False,
        "streaming_id": None,
        "histogram_interval": 43200
    }
}

# ----------------------------
# Test _search API
# ----------------------------
def test_search_api():
    response = requests.post(BASE_URL, json=PAYLOAD, headers=HEADERS, cookies=COOKIES)

    # Validate status code
    assert response.status_code == 200, f"Search API failed with status {response.status_code}: {response.text}"

    # Validate non-empty results
    data = response.json()
    results = data.get("results") or data.get("hits")  # Adjust key based on API response structure
    assert results, "Search API returned empty results"
