# ============================================================
# maps_service.py — Mappls OAuth + Fallback Support
# ============================================================

import requests
import time

# --- Replace these with your Mappls credentials ---
MAPPLS_CLIENT_ID = "ENTER_UR_CLIENT_ID"
MAPPLS_CLIENT_SECRET = "ENTER_UR_SECRET_KEY"

_cached_token = None
_token_expiry = 0


def get_mappls_access_token():
    """Fetch and cache a Mappls OAuth access token (valid ~1 hour)."""
    global _cached_token, _token_expiry

    if _cached_token and time.time() < _token_expiry:
        return _cached_token

    url = "https://outpost.mappls.com/api/security/oauth/token"
    payload = {
        "grant_type": "client_credentials",
        "client_id": MAPPLS_CLIENT_ID,
        "client_secret": MAPPLS_CLIENT_SECRET
    }

    try:
        response = requests.post(url, data=payload, timeout=10)
        response.raise_for_status()
        data = response.json()
        _cached_token = data.get("access_token")
        _token_expiry = time.time() + int(data.get("expires_in", 3600)) - 30
        print("✅ Mappls token refreshed.")
        return _cached_token
    except Exception as e:
        print(f"⚠️ Failed to get Mappls token: {e}")
        return None


def get_nearby_legal_services(query="court", location="19.0760,72.8777", radius=5000):
    """Get nearby courts, police stations, or legal offices."""
    lat, lng = location.split(",")
    token = get_mappls_access_token()

    if not token:
        print("⚠️ Using fallback — no valid Mappls token.")
        return _fallback_results(lat, lng)

    url = f"https://atlas.mappls.com/api/places/nearby/json?keywords={query}&refLocation={lat},{lng}&radius={radius}"
    headers = {"Authorization": f"bearer {token}"}

    try:
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        data = response.json()
        print(f"✅ Mappls API success — {len(data.get('suggestedLocations', []))} results found.")
    except Exception as e:
        print(f"⚠️ Error fetching Mappls data: {e}")
        print("➡️ Returning fallback sample results instead.")
        return _fallback_results(lat, lng)

    results = []
    for place in data.get("suggestedLocations", []):
        results.append({
            "name": place.get("placeName", "Unknown Location"),
            "address": place.get("placeAddress", "N/A"),
            "distance": f"{place.get('distance', 0)} km",
            "maps_link": f"https://mappls.com/{place.get('eLoc', '')}"
        })

    return results or _fallback_results(lat, lng)


# ---------------- Fallback Dummy Data ----------------
def _fallback_results(lat, lng):
    return [
        {
            "name": "District Court",
            "address": "Fort, Mumbai, Maharashtra",
            "distance": "2.1 km",
            "maps_link": f"https://maps.google.com/?q={lat},{lng}"
        },
        {
            "name": "Legal Aid Centre",
            "address": "Churchgate, Mumbai",
            "distance": "3.5 km",
            "maps_link": f"https://maps.google.com/?q={lat},{lng}"
        },
        {
            "name": "Police Station, Colaba",
            "address": "Colaba Causeway, Mumbai",
            "distance": "4.2 km",
            "maps_link": f"https://maps.google.com/?q={lat},{lng}"
        },
    ]
