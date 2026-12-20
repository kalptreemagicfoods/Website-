
from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = (
        "title",
        "sku",
        "quantity",
        "unit_price",
        "line_total",
    )
    can_delete = False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):

    list_display = (
        "order_number",
        "customer_name",
        "phone",
        "delivery_address",
        "total",
        "status",
        "payment_status",
        "created_at",
    )

    list_display_links = ("order_number",)

    list_editable = ("status",)

    list_filter = (
        "status",
        "payment_status",
        "created_at",
    )

    search_fields = (
        "order_number",
        "customer_name",
        "phone",
        "email",
        "address",
        "city",
        "state",
        "postal_code",
    )

    readonly_fields = (
        "order_number",
        "subtotal",
        "shipping",
        "total",
        "payment_method",
        "payment_status",
        "created_at",
    )

    inlines = [OrderItemInline]

    fieldsets = (
        (
            "Order Information",
            {
                "fields": (
                    "order_number",
                    "status",
                    "created_at",
                )
            },
        ),
        (
            "Customer Details",
            {
                "fields": (
                    "customer_name",
                    "phone",
                    "email",
                )
            },
        ),
        (
            "Delivery Address",
            {
                "fields": (
                    "address",
                    "city",
                    "state",
                    "postal_code",
                    "notes",
                )
            },
        ),
        (
            "Payment & Totals",
            {
                "fields": (
                    "subtotal",
                    "shipping",
                    "total",
                    "payment_method",
                    "payment_status",
                )
            },
        ),
    )

    @admin.display(description="Delivery Address")
    def delivery_address(self, obj):
        full_address = ", ".join(
            part for part in [
                obj.address,
                obj.city,
                obj.state,
                obj.postal_code,
            ] if part
        )
        return full_address or "Address not available"

    actions = ["mark_as_delivered", "mark_as_processing", "mark_as_shipped"]

    @admin.action(description="Mark selected orders as Delivered")
    def mark_as_delivered(self, request, queryset):
        updated = queryset.update(status="delivered")
        self.message_user(
            request,
            f"{updated} order(s) marked as Delivered."
        )

    @admin.action(description="Mark selected orders as Processing")
    def mark_as_processing(self, request, queryset):
        updated = queryset.update(status="processing")
        self.message_user(
            request,
            f"{updated} order(s) marked as Processing."
        )

    @admin.action(description="Mark selected orders as Shipped")
    def mark_as_shipped(self, request, queryset):
        updated = queryset.update(status="shipped")
        self.message_user(
            request,
            f"{updated} order(s) marked as Shipped."
        )

    def has_delete_permission(self, request, obj=None):
        return False
