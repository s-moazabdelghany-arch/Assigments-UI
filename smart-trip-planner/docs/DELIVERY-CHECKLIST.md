# Final verification checklist

- [ ] Install dependencies and confirm `npm run build` succeeds.
- [ ] Resolve every `npm run lint` warning/error.
- [ ] Generate the MSW service worker and verify success, 500 and 409 modes in the browser.
- [ ] Implement and test mutation-level optimistic rollback and conflict choice persistence.
- [ ] Verify all day/activity CRUD, cross-column and within-column reorder, URL filters, theme and currency.
- [ ] Implement list virtualization for columns above 30 cards.
- [ ] Verify modal focus trapping and keyboard movement workflows.
- [ ] Run axe-core or Lighthouse and save the actual report here.
- [ ] Record a React Profiler/Chrome trace with 500+ activities and add a 150–250 word analysis.
- [ ] Save an actual production build screenshot showing split chunks.
- [ ] Create atomic Git commits and push the repository.
