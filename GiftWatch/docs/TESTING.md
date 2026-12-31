# GiftWatch Testing

## Automated tests

```bash
cd backend
npm test
```

The backend test suite verifies health routing, 404 handling, invalid IDs, and expiry boundary calculations.

## Manual acceptance checklist

1. Start MongoDB-backed backend and frontend.
2. Add cards for active, 7-day, urgent, today, expired, and used states.
3. Confirm dashboard counts, active value, money at risk, recent cards, and expiring cards.
4. Search by card name and brand.
5. Filter by category and status.
6. Sort by expiry date and amount.
7. Edit, delete, and mark cards as used.
8. Confirm validation rejects zero amounts and expiry dates before received dates.
