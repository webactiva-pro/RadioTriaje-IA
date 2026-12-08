from fastapi.testclient import TestClient
from tria.api import create_app
from PIL import Image
from io import BytesIO


def test_monitor_and_demo(tmp_path):
    with TestClient(create_app(tmp_path, 'demo')) as c:
        m = c.get('/api/v1/monitoring').json()
        assert m['session']['last_ms'] is None
        assert m['persisted']['studies'] == 0
        b = BytesIO(); Image.new('L', (128,128), 100).save(b, format='PNG')
        r = c.post('/api/v1/studies', files={'file': ('test.png', b.getvalue(), 'image/png')})
        assert r.status_code == 201
        r = c.post('/api/v1/studies/' + r.json()['id'] + '/analyses')
        assert r.status_code == 201
        m = c.get('/api/v1/monitoring').json()
        assert m['session']['demo'] == 1 and m['session']['completed'] == 0
        assert m['session']['last_ms'] >= 0
        assert m['persisted'] == {'studies': 1, 'analyses': 1}


def test_examples(tmp_path):
    with TestClient(create_app(tmp_path, 'demo')) as c:
        names = c.get('/api/v1/examples').json()
        assert len(names) == 20
        assert c.get('/api/v1/examples/' + names[0]).headers['content-type'] == 'image/png'
        assert c.get('/api/v1/examples/unknown.png').status_code == 404
        assert c.get('/favicon.ico').status_code == 204
