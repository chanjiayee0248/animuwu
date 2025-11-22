Changes:

### Refactor animeSearchSlice to use named export for reducer rather than default export
Reasoning: 
- Multiple exports in the slice file (actions, selectors) make named exports more consistent.
- Better IDE support, right-clicking to find usage works better with named exports.