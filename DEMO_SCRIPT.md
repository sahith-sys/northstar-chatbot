# Demo Script for 2-3 Minute Video

Use this as your personal recording guide. It is not required to read every line word-for-word.

## Opening

"Hi, this is my North Star Support Bot implementation for a small outdoor apparel and camping gear e-commerce business. It is a local, fully testable web chatbot that does not require API keys, accounts, or external services."

## 1. Order Tracking

Type:

```text
Where is my order?
```

Then enter:

```text
111
```

Say:

"The bot asks for an order number and returns the required mock status. Order 111 is shipped and arriving tomorrow."

Optional quick test:

```text
track my package
222
```

## 2. Returns and Exchanges

Type:

```text
I want to return a jacket
```

Say:

"The bot explains the required return policy: 30-day returns, unused items, original packaging, and it provides a mock returns link."

## 3. Product Recommendations

Type:

```text
Can you recommend gear?
```

Choose or type:

```text
camping
```

Then:

```text
cold
```

Say:

"The bot asks two clarifying questions and recommends a relevant product category based on the answers."

## 4. Human Handoff

Type:

```text
I need a live agent
```

Say:

"The bot transitions into a simulated Live Agent state, clearly communicates the handoff, and gives the user a way to return to the main menu."

Then type:

```text
main menu
```

Say:

"Now the user is back in the normal chatbot flow."

## 5. Fallback Scenario

Type:

```text
asdf random question
```

Say:

"The bot gives a clear fallback message, offers supported options, and provides escalation to a live agent."

Optional second fallback:

```text
still confused text
```

Say:

"After repeated unclear input, the bot automatically transitions to the simulated Live Agent state."

## Closing

"This completes all four required use cases, fallback handling, mock order logic, return and shipping policy coverage, and the main menu return path after handoff."
