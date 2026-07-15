# North Star Support Bot

A self-contained customer support chatbot for a small e-commerce business specializing in outdoor apparel and camping gear.

## Review Instructions

No API keys, subscriptions, accounts, or deployment steps are required.

Open `index.html` in a web browser to test the chatbot.

Optional local server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Implemented Use Cases

- Order tracking
- Returns and exchanges 
- Product recommendations
- Human handoff / simulated Live Agent state
- Shipping information
- Fallback handling
- Clickable product recommendation cards with local product pages

## Mock Order Data

The chatbot follows the required mock data exactly:

| Order number | Response |
| --- | --- |
| `111` | Shipped, arriving tomorrow |
| `222` | Processing, ships in 24 hours |
| `333` | Delivered, with follow-up |
| Any other number | Invalid order |

## Support Information

Return policy:

- 30-day returns
- Items must be unused
- Original packaging required
- Mock returns link: `https://northstar.example.com/returns`

Shipping:

- Standard shipping: 3-5 business days
- Expedited shipping: 1-2 business days

## Intent Recognition Examples

The bot recognizes multiple phrasing variations, including:

- "Where is my order?"
- "Track my package"
- "I want to return this"
- "Can I exchange a jacket?"
- "How long does shipping take?"
- "Recommend camping gear"
- "I need a live agent"
- "Can I speak to a person?"

## Product Recommendation Validation

The product recommendation flow validates both user answers before recommending a category.

Valid activity choices:

- Hiking
- Camping
- Cold weather
- Rain protection

Valid condition choices:

- Mild
- Wet
- Cold

Invalid activity or condition entries trigger the fallback flow instead of returning a product recommendation. Final recommendations are based on the combination of activity and condition, such as hiking + wet or camping + cold.

## Human Handoff

Users can request a live agent directly. The chatbot transitions into a simulated Live Agent state and clearly explains the handoff. Users can type `main menu` or use the quick action button to return to the chatbot.

Fallback handling also offers escalation. After repeated unclear messages, the chatbot automatically moves the user to the simulated Live Agent state.

## Files

- `index.html` - app markup
- `styles.css` - responsive visual design
- `app.js` - chatbot logic and deterministic intent matching
- `product.html` - local mock product detail page for recommendation links
- `product.css` - product page styling
- `product.js` - mock product page data
- `assets/` - local product thumbnail images
- `DEMO_SCRIPT.md` - suggested 2-3 minute video demo script

## Submission Checklist

- All four required use cases are implemented
- Order tracking follows the provided mock data exactly
- Return policy and shipping information are included
- Intent recognition supports multiple phrasing variations
- Product recommendations include clickable visual product cards
- Fallback handling is implemented
- Users can return to the main menu after human handoff
- The chatbot can be reviewed without API keys or additional accounts
- Demo script covers all four use cases and one fallback scenario
