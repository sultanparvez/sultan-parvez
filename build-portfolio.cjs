const fs = require('node:fs');
const esbuild = require('esbuild');

const out = 'build';
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync('public', out, { recursive: true });

const { metafile } = esbuild.buildSync({
  entryPoints: ['src/index.js'],
  outdir: out,
  bundle: true,
  minify: true,
  metafile: true,
  entryNames: 'static/[name]-[hash]',
  assetNames: 'static/[name]-[hash]',
  publicPath: '/',
  loader: { '.js': 'jsx', '.pdf': 'file' },
  define: { 'process.env.NODE_ENV': '"production"' },
});
const js = Object.keys(metafile.outputs).find(file => file.endsWith('.js'));
const css = metafile.outputs[js].cssBundle;
const url = file => file.slice(out.length);
const html = fs.readFileSync('public/index.html', 'utf8')
  .replaceAll('%PUBLIC_URL%', '')
  .replace('</head>', '<link rel="stylesheet" href="' + url(css) + '"></head>')
  .replace('</body>', '<script src="' + url(js) + '"></script></body>');
fs.writeFileSync(out + '/index.html', html);


for (const name of require('./src/pages.json')) {
  const dir = out + '/' + name.toLowerCase();
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(dir + '/index.html', html.replace(/<title>.*?<\/title>/,
    '<title>' + name + ' | Sultan Parvez</title>'));
}
