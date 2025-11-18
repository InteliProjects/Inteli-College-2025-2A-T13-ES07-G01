# tests/test_call_classifier_router.py

import pytest
from fastapi import APIRouter
from backend.app.routers import call_classifier_router


def test_import_call_classifier_router():
    """Garante que o router de classificação de chamadas está sendo importado corretamente"""
    assert call_classifier_router is not None, "call_classifier_router não foi importado corretamente"
    assert isinstance(call_classifier_router, APIRouter), "call_classifier_router deve ser uma instância de APIRouter"


def test_router_prefix():
    """Verifica se o prefixo está correto ou vazio"""
    assert call_classifier_router.prefix == "" or call_classifier_router.prefix.startswith("/"), \
        "Prefixo do call_classifier_router deve começar com / ou ser vazio"


def test_router_routes():
    """Valida se as rotas principais existem"""
    route_paths = [route.path for route in call_classifier_router.routes]

    expected_routes = [
        "/classify",
        "/batch-classify",
        "/categories",
        "/health"
    ]

    for expected in expected_routes:
        assert expected in route_paths, f"Rota esperada '{expected}' não encontrada no router"