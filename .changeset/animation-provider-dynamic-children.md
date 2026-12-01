---
'@primer/react-brand': patch
---

Fixed `AnimationProvider` to discover new animated children and reapply initial stagger delays.

Click triggers now check the clicked element's owning provider without scanning animated descendants.

Also added `initialDelay` to delay animations after their trigger.
