# Current work

- [x] Restore every draft-only path and inspect all overlapping changes.
- [x] Preserve main's workshop, printable brief, navigation and no-personal-details inquiry flow.
- [x] Reconcile the direct calculator handoff, legacy links and full review summary.
- [x] Verify reconciliation manually, 28 tests, production build and desktop/tablet/phone interactions.
- [x] Save the recovered draft without accepting or publishing.

## Deliberate reconciliation choices

- Keep main's header/footer calculator links and studio credit: these already include the draft additions.
- Keep main's calculator data, expanded tests and generated route tree: these supersede the older calculator shape and already cover both required kitchen ranges.
- Keep main's live calculator and printable brief, with the draft's direct inquiry link restored.
- Keep main's no-contact four-step inquiry instead of restoring the older size, budget, photos and contact fields; carry size and all calculator selections in its review instead.
- Adapt the two restored handoff files to the current estimate and inquiry types; preserve legacy nested links, invalid-input rejection, all selections and recomputed prices. The byte-exact CLI check flags these adaptations and the unchanged main-superseded paths, so it is not certified.
