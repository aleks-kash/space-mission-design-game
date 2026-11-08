from django.urls import path
from .views import (
    SystemStatusView,
    MissionListView,
    EngineCatalogView,
    CalculateDeltaVView,
    CalculateTransferView,
    SimulateAscentView,
    ArchiveRagSearchView
)

urlpatterns = [
    path('status/', SystemStatusView.as_view(), name='system-status'),
    path('missions/', MissionListView.as_view(), name='mission-list'),
    path('engines/', EngineCatalogView.as_view(), name='engine-catalog'),
    path('calculate-deltav/', CalculateDeltaVView.as_view(), name='calculate-deltav'),
    path('calculate-transfer/', CalculateTransferView.as_view(), name='calculate-transfer'),
    path('simulate-ascent/', SimulateAscentView.as_view(), name='simulate-ascent'),
    path('rag-search/', ArchiveRagSearchView.as_view(), name='rag-search'),
]
