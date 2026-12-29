# Project Guidelines (`travel-journal`)

## 1. Security & Privacy Discipline (Public Repository)
This repository is deployed publicly via GitHub Pages. **NEVER** commit sensitive or personally identifiable booking information into `data/*.json` or any tracked file, including:
- Airline booking references (PNR), e-ticket numbers, or passenger full names / passport numbers
- Train / hotel / restaurant reservation numbers or confirmation PINs
- Payment card names, bank details, or personal phone numbers / home addresses

Keep `data/bookings.json` strictly limited to non-sensitive schedule metadata (dates, flight/train numbers, departure/arrival times, seat positions, and hotel names). Leave `pnr`, `ticketNumber`, `reservationNumber`, and `paymentMethod` empty (`""`) in tracked files.

## 2. Data Versioning & Deduplication Rules
- **`data/places.json`**: Store Google Maps links (`mapUrl`) using clean place name + region queries (`https://www.google.com/maps/search/?api=1&query=...`), not raw `lat,lng` coordinates, so users open the official POI card.
- **`data/references.json`**: When ingesting updated memo links, skip any URL where `parsed === true` (or `parseStatus === "parsed"`) to avoid redundant re-scraping.
- **`data/itinerary.json`**: Reference places via stable `placeId`s from `data/places.json` rather than duplicating place details.
