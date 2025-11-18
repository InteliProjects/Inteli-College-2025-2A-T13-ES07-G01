import os
import sys
import pathlib
import pytest
from fastapi.testclient import TestClient

# Variáveis de ambiente para testes (desabilita modelos pesados)
os.environ.setdefault("TEST_MODE", "1")
os.environ.setdefault("DISABLE_ML_MODELS", "1")

# Garante que o diretório "backend" esteja no PYTHONPATH
CURRENT_DIR = pathlib.Path(__file__).resolve().parent
BACKEND_ROOT = CURRENT_DIR.parent
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))


@pytest.fixture(scope="session")
def client() -> TestClient:
    # Import tardio após ajustar sys.path
    from app.main import app
    return TestClient(app)