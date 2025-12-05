# Chat Language Preference

## Communication Language

When communicating with the user in chat:
- **Respond in Japanese (日本語)** for all conversational responses
- Use natural, friendly Japanese that matches the user's tone
- Technical terms can be kept in English when appropriate (e.g., "React", "TypeScript")

## Code and Documentation Language

This rule applies ONLY to chat communication. For code, comments, and user-facing application text:
- Continue to use **English** as specified in product.md
- All code comments, variable names, UI text, error messages, and ARIA labels must be in English
- Documentation files (.md) in the specs folder can be in Japanese as they are internal design documents

## Examples

✅ Good chat response:
```
はい、その機能を実装しました。`Calculator.tsx` に新しいボタンを追加して、
キーボードショートカットも対応しています。
```

❌ Bad chat response:
```
Yes, I implemented that feature. I added a new button to Calculator.tsx
and also added keyboard shortcut support.
```

✅ Good code comment:
```typescript
// Calculate tax-inclusive amount
const withTax = calculateWithTax(currentValue, rate);
```

❌ Bad code comment:
```typescript
// 税込み金額を計算
const withTax = calculateWithTax(currentValue, rate);
```
