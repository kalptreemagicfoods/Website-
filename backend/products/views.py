
from rest_framework.generics import ListAPIView, RetrieveAPIView
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Product
from .serializers import ProductSerializer


class ProductListView(ListAPIView):
    serializer_class = ProductSerializer
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ["title", "description", "sku", "category__name"]
    ordering_fields = ["price", "title", "created_at"]
    ordering = ["-is_featured", "-created_at"]

    def get_queryset(self):
        qs = Product.objects.filter(
            is_active=True
        ).select_related(
            "category"
        ).prefetch_related(
            "gallery_images"
        )

        category = self.request.query_params.get("category")
        if category:
            qs = qs.filter(category__slug=category)

        featured = self.request.query_params.get("featured")
        if featured == "true":
            qs = qs.filter(is_featured=True)

        return qs


class ProductDetailView(RetrieveAPIView):
    serializer_class = ProductSerializer
    lookup_field = "slug"

    queryset = Product.objects.filter(
        is_active=True
    ).select_related(
        "category"
    ).prefetch_related(
        "gallery_images"
    )
