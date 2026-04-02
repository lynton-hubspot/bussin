const TabbedSection = window.TabbedSection.default;

document.querySelectorAll('.tabs').forEach(tabs => {
  new TabbedSection(tabs, tabs.dataset.direction);
});
