from decimal import Decimal
from django.db import transaction
from rest_framework import serializers
from products.models import Product
from .models import Order, OrderItem

class OrderItemInputSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1, max_value=20)

class OrderCreateSerializer(serializers.Serializer):
    customer_name = serializers.CharField(max_length=140)
    phone = serializers.CharField(max_length=20)
    email = serializers.EmailField(required=False, allow_blank=True)
    address = serializers.CharField()
    city = serializers.CharField(max_length=100)
    state = serializers.CharField(max_length=100)
    postal_code = serializers.CharField(max_length=12)
    notes = serializers.CharField(required=False, allow_blank=True)
    items = OrderItemInputSerializer(many=True, allow_empty=False)

    def validate_phone(self, value):
        digits = "".join(ch for ch in value if ch.isdigit())
        if len(digits) < 10 or len(digits) > 15:
            raise serializers.ValidationError("Enter a valid phone number.")
        return value

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data.pop("items")
        subtotal = Decimal("0.00")
        prepared = []
        for row in items_data:
            product = Product.objects.select_for_update().filter(pk=row["product_id"], is_active=True).first()
            if not product:
                raise serializers.ValidationError({"items": "One of the selected products is unavailable."})
            qty = row["quantity"]
            if product.stock < qty:
                raise serializers.ValidationError({"items": f"Only {product.stock} unit(s) left for {product.title}."})
            line_total = product.price * qty
            subtotal += line_total
            prepared.append((product, qty, line_total))
        order = Order.objects.create(
            **validated_data, subtotal=subtotal, shipping=Decimal("0.00"),
            total=subtotal, payment_method="online_later", payment_status="pending"
        )
        for product, qty, line_total in prepared:
            OrderItem.objects.create(
                order=order, product=product, title=product.title, sku=product.sku,
                quantity=qty, unit_price=product.price, line_total=line_total
            )
            product.stock -= qty
            product.save(update_fields=["stock"])
        return order

    def to_representation(self, instance):
        return {
            "order_number": instance.order_number,
            "customer_name": instance.customer_name,
            "subtotal": str(instance.subtotal),
            "shipping": str(instance.shipping),
            "total": str(instance.total),
            "status": instance.status,
            "payment_status": instance.payment_status,
            "created_at": instance.created_at.isoformat(),
        }

class OrderItemReadSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ["title", "sku", "quantity", "unit_price", "line_total"]

class OrderReadSerializer(serializers.ModelSerializer):
    items = OrderItemReadSerializer(many=True, read_only=True)
    class Meta:
        model = Order
        fields = ["order_number", "customer_name", "subtotal", "shipping", "total", "status", "payment_status", "created_at", "items"]
