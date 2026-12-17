from django.contrib import admin
from .models import Order, OrderItem

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ("title", "sku", "quantity", "unit_price", "line_total")
    can_delete = False

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("order_number", "customer_name", "phone", "total", "status", "payment_status", "created_at")
    list_filter = ("status", "payment_status", "created_at")
    search_fields = ("order_number", "customer_name", "phone", "email")
    readonly_fields = ("order_number", "subtotal", "shipping", "total", "payment_method", "payment_status", "created_at")
    inlines = [OrderItemInline]
    fieldsets = (
        ("Order", {"fields": ("order_number", "status", "created_at")}),
        ("Customer", {"fields": ("customer_name", "phone", "email", "address", "city", "state", "postal_code", "notes")}),
        ("Payment & totals", {"fields": ("subtotal", "shipping", "total", "payment_method", "payment_status")}),
    )
