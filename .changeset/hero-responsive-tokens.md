---
'@primer/brand-primitives': minor
'@primer/react-brand': patch
'@primer/brand-css': patch
---

Replaced the breakpoint-named `Hero` padding tokens with one responsive token, and added a token for `Hero.Eyebrow` spacing.

```diff
 .customHero {
-  --brand-Hero-narrow-padding: 48px 0;
-  --brand-Hero-regular-padding: 64px 0;
+  --brand-Hero-padding: 48px 0;
+}
+
+@media (min-width: 34rem) {
+  .customHero {
+    --brand-Hero-padding: 64px 0;
+  }
}
```
