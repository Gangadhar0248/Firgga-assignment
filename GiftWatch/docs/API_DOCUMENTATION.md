# GiftWatch API

Base URL: `http://localhost:5000/api`

All success responses include `success: true`. Errors include `success: false` and `message`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API health |
| POST | `/gift-cards` | Create card |
| GET | `/gift-cards` | List cards |
| GET | `/gift-cards/:id` | Get card |
| PUT | `/gift-cards/:id` | Update card |
| DELETE | `/gift-cards/:id` | Delete card |
| PATCH | `/gift-cards/:id/use` | Mark card used |
| GET | `/dashboard/stats` | Dashboard statistics |

The dashboard statistics response includes `totalCards`, `activeCards` (unused and more than 7 days from expiry), `expiringSoonCards` (4–7 days), `urgentCards` (1–3 days), `expiresTodayCards` (today only), `expiredCards`, `usedCards`, `totalActiveValue` (unused, non-expired value), `moneyAtRisk` (unused cards expiring today through 7 days), and `atRiskCardCount`. It also returns `recentlyAdded`, `expiringCards`, and `atRiskCards`.

## Create gift card

```json
{
  "cardName": "Birthday Gift",
  "brand": "Amazon",
  "amount": 2500,
  "receivedDate": "2026-12-31",
  "expiryDate": "2027-01-15",
  "category": "Shopping",
  "description": "Birthday gift"
}
```

## Expiry status

Used overrides all statuses. Date-only remaining days: Active >7, Expiring Soon 4-7, Urgent 1-3, Expires Today 0, and Expired <0.
