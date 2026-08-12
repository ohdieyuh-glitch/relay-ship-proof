// Relay live fixture — implement normalizeProjectName so the tests pass.
// A project name should become lowercase, trimmed, with spaces and
// underscores turned into single hyphens, and no leading/trailing hyphens.
function normalizeProjectName(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

module.exports = { normalizeProjectName };
