

# Add Leaderboard to Mobile Bottom Navigation

## What's Changing

Add a **Leaderboard** tab (using Phosphor's `Trophy` icon) to the bottom navigation bar, making it 5 tabs total.

## Details

### File: `src/components/BottomNav.tsx`

- Import `Trophy` from `@phosphor-icons/react`
- Add a new entry to the `tabs` array:

```text
Home | Events | Community | Leaderboard | Register
```

- The icon size and text size may need a slight reduction (icon from 22 to 20, text stays at 10px) to fit 5 tabs comfortably on smaller screens

That's it -- a single file, single change.

