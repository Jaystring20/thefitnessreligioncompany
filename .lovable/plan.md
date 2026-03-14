

## Plan: Fix Registration Error Handling

### Root Cause
The `supabase.functions.invoke()` method handles non-2xx responses differently than a raw `fetch`. When the edge function returns a 409 (duplicate) or 429 (rate limit), the SDK sets the `error` property to a `FunctionsHttpError` object. The actual JSON body with the error message (e.g. `"This email is already registered — duplicate entry"`) is **not** on `error.message` — it requires calling `error.context` or parsing the response body separately. This means:
- The `message.includes('duplicate')` check never matches
- Every non-success response shows the generic "Registration Failed" toast

### Fix
Update `InlineRegistrationForm.tsx` (and `Register.tsx` if it has the same pattern) to properly extract the error message from the edge function response:

```typescript
const { data, error } = await supabase.functions.invoke('register-challenge', { body: { ... } });

if (error) {
  // For FunctionsHttpError, the body is in error.context
  let errorMessage = 'Something went wrong. Please try again.';
  try {
    const errorBody = await error.context?.json?.();
    errorMessage = errorBody?.error || errorMessage;
  } catch {}
  
  const isDuplicate = errorMessage.toLowerCase().includes('duplicate') || 
                      errorMessage.toLowerCase().includes('already registered');
  
  toast({
    title: isDuplicate ? 'Already Registered' : 'Registration Failed',
    description: isDuplicate
      ? 'This email is already registered. See you on the leaderboard!'
      : errorMessage,
    variant: 'destructive',
  });
  return;
}
```

### Files to modify

| File | Change |
|------|--------|
| `src/components/InlineRegistrationForm.tsx` | Fix error extraction from `supabase.functions.invoke` response |
| `src/pages/Register.tsx` | Same fix if it uses the same pattern |

### Scope
- Single focused fix to the error handling logic
- No database or edge function changes needed — the backend is working correctly

