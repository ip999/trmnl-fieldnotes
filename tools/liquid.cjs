const fs = require('node:fs');
const path = require('node:path');
const {Liquid} = require('liquidjs');

// TRMNL registers shared.liquid's named templates before rendering a view.
// Register those same bodies as LiquidJS partials so render isolates its scope.
function recipeEngine(directory) {
  const shared = path.join(directory, 'shared.liquid');
  const templates = {};
  if (fs.existsSync(shared)) {
    const text = fs.readFileSync(shared, 'utf8');
    const blocks = /{%\s*template\s+(\w+)\s*%}([\s\S]*?){%\s*endtemplate\s*%}/g;
    const remainder = text.replace(blocks, (_, name, body) => {
      if (name in templates) throw Error('Duplicate template: '+name);
      templates[name] = body;
      return '';
    });
    if (remainder.trim()) throw Error('Unexpected shared markup in '+shared);
  }
  return new Liquid({templates});
}

module.exports = {recipeEngine};
