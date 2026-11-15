"""Regression checks against the production HTML: run after `pnpm build`."""
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree

SITE = 'https://www.kinexting.com'
OUTPUT = Path('.next/server/app')


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.meta, self.links, self.schemas, self.text, self.h1s = {}, [], [], [], []
        self.in_script = self.in_style = False
        self.json_script = False
        self.script_text = []
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'script':
            self.in_script = True
            self.json_script = attrs.get('type') == 'application/ld+json'
            self.script_text = []
        if tag == 'style':
            self.in_style = True
        if tag == 'meta':
            self.meta[attrs.get('name', attrs.get('property', ''))] = attrs.get('content', '')
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical = attrs['href'].rstrip('/')
        if tag == 'a':
            self.links.append(attrs.get('href', ''))
        if tag == 'h1':
            self.h1s.append(attrs)

    def handle_endtag(self, tag):
        if tag == 'script':
            if self.json_script:
                self.schemas.append(json.loads(''.join(self.script_text)))
            self.in_script = self.json_script = False
        if tag == 'style':
            self.in_style = False

    def handle_data(self, data):
        if self.in_script:
            self.script_text.append(data)
        elif not self.in_style:
            self.text.append(data)

    @property
    def nodes(self):
        return [node for schema in self.schemas for node in schema.get('@graph', [schema])]


public_paths = ['', 'waitlist', 'sobre-nosotros', 'chatbot-whatsapp-ia']
for path in public_paths:
    name = path or 'index'
    source = (OUTPUT / f'{name}.html').read_text()
    assert 'BAILOUT_TO_CLIENT_SIDE_RENDERING' not in source, (path, 'Unexpected SSR bailout on public page')
    assert 'https://js.stripe.com' not in source, (path, 'Payment script on informational page')
    page = Page(source)
    expected = f'{SITE}/{path}'.rstrip('/')
    assert page.canonical == expected, (path, 'canonical', page.canonical)
    assert 'noindex' not in page.meta.get('robots', ''), (path, 'noindex')
    assert len(page.h1s) == 1, (path, 'h1 count', len(page.h1s))
    assert not re.search(r'opacity:\s*0(?:[;\s]|$)', page.h1s[0].get('style', '')), (path, 'invisible h1')
    assert len([node for node in page.nodes if node.get('@type') == 'Organization']) == 1, (path, 'Organization duplicated')
    assert any(node.get('@type') == 'WebSite' for node in page.nodes), (path, 'missing WebSite')
    assert len({node['@id'] for node in page.nodes}) == len(page.nodes), (path, 'duplicate node ID')
    visible_text = ' '.join(' '.join(page.text).split())
    for node in page.nodes:
        if node.get('@type') == 'FAQPage':
            for question in node['mainEntity']:
                for value in (question['name'], question['acceptedAnswer']['text']):
                    assert ' '.join(value.split()) in visible_text, (path, 'FAQ absent from HTML', value[:70])
    for obsolete in ['Plan Omnicanal', 'Plan Web App', 'Plan Chatbot + Web App', 'Plan Esencial', 'Solución Enterprise']:
        assert obsolete not in visible_text, (path, 'Obsolete plan advertised', obsolete)
    assert '/desarrollo-web' not in page.links and '/automatizacion-negocios' not in page.links, (path, 'Obsolete service link')
    if path == '':
        assert all('/' + slug in page.links for slug in public_paths[1:]), 'Missing discovery links'
        assert 'Plan Asistente' in visible_text and 'Plan gestor' in visible_text, 'No SSR offer descriptions'
        assert 'El Plan gestor aún no se puede contratar.' in visible_text
        assert 'https://wa.me/521234567890' not in page.links, 'Placeholder contact'
    print(f'OK /{path}: canonical, indexability, H1, entity graph, FAQ parity')

for path in ['checkout', 'checkout/return', 'admin/login']:
    page = Page((OUTPUT / f'{path}.html').read_text())
    for agent in ['robots', 'googlebot']:
        assert 'noindex' in page.meta.get(agent, ''), (path, agent, page.meta)
    print(f'OK /{path}: noindex for generic bots and Googlebot')

sitemap = ElementTree.fromstring((OUTPUT / 'sitemap.xml.body').read_text())
locations = [element.text for element in sitemap.iter() if element.tag.endswith('}loc')]
assert len(locations) == len(set(locations)), 'Duplicate sitemap URL'
assert all(url.startswith(SITE + '/') for url in locations), 'Mixed canonical hosts'
assert all(not any(path in url for path in ['/checkout', '/admin', '/desarrollo-web', '/automatizacion-negocios']) for url in locations), 'Non-public or obsolete sitemap URL'
assert all(f'{SITE}/{path}' in locations for path in public_paths), 'Missing public sitemap URL'
llms = (OUTPUT / 'llms.txt.body').read_text()
assert llms.startswith('# Kinexting\n')
assert 'en preparación' in llms and 'Nombre provisional' in llms
assert 'https://kinexting.com/' not in llms, 'Non-canonical links in llms.txt'
assert all(f'{SITE}/{path}' in llms for path in public_paths)
robots = (OUTPUT / 'robots.txt.body').read_text()
assert 'Disallow: /api/' in robots and 'Allow: /' in robots
assert f'Sitemap: {SITE}/sitemap.xml' in robots
print('OK sitemap, llms.txt and robots.txt')
