from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    in_stock = serializers.BooleanField(read_only=True)
    discount_percentage = serializers.IntegerField(read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = ["id", "title", "slug", "sku", "category", "category_name",
                  "short_description", "description", "price", "mrp", "stock",
                  "pack_size", "image", "image_url", "image_alt", "is_featured",
                  "is_active", "in_stock", "discount_percentage"]
        read_only_fields = ["id", "slug", "is_active", "stock", "sku"]

    def get_image_url(self, obj):
        request = self.context.get("request")
        if obj.image:
            url = obj.image.url
            return request.build_absolute_uri(url) if request else url
        return None
