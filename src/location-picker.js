// TRMNL's location picker sends a comma-separated pair. Older installs have two numeric fields.
async function run(input) {
  const trmnl = input?.trmnl || {};
  const plugin = trmnl.plugin_settings || {};
  const settings = plugin.custom_fields_values || {};
  if (settings.location == null || settings.location === '') return runAtLocation(input);
  const pair = typeof settings.location === 'string' ? settings.location.split(',').map(part => part.trim()) : [];
  if (pair.length !== 2 || pair.some(part => !part || !Number.isFinite(Number(part)))
      || Math.abs(Number(pair[0])) > 90 || Math.abs(Number(pair[1])) > 180) {
    return board('Choose a location', 'Open the recipe settings and choose a place on the map.', [], 'Location needed');
  }
  return runAtLocation({ ...input, trmnl: { ...trmnl, plugin_settings: { ...plugin,
    custom_fields_values: { ...settings, latitude: pair[0], longitude: pair[1] }
  }}});
}
