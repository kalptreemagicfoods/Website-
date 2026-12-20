
from django.contrib import admin
from django.utils.html import format_html
from .models import Product, ProductImage


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 4
    max_num = 4
    fields = ("image", "image_alt", "sort_order", "image_preview")
    readonly_fields = ("image_preview",)

    @admin.display(description="Preview")
    def image_preview(self, obj):
        if obj and obj.image:
            return format_html(
                '<img src="{}" style="width:65px;height:65px;object-fit:cover;border-radius:8px;" />',
                obj.image.url
            )
        return "No image"


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    inlines = [ProductImageInline]

    list_display = (
        "product_preview", "title", "sku", "category",
        "price", "mrp", "discount_badge", "stock", "is_active"
    )
    list_filter = ("category", "is_active", "is_featured")
    search_fields = ("title", "sku", "description")
    list_editable = ("price", "stock", "is_active")
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("created_at", "updated_at", "discount_preview")

    fieldsets = (
        ("01 · Product identity", {
            "fields": ("title", "slug", "sku", "category", "short_description", "description")
        }),
        ("02 · Price & offer", {
            "fields": ("price", "mrp", "discount_preview", "stock", "pack_size")
        }),
        ("03 · Main product photography", {
            "fields": ("image", "image_alt")
        }),
        ("04 · Store visibility", {
            "fields": ("is_featured", "is_active")
        }),
        ("System details", {
            "fields": ("created_at", "updated_at"),
            "classes": ("collapse",)
        }),
    )

    @admin.display(description="Preview")
    def product_preview(self, obj):
        if obj and obj.image:
            return format_html(
                '<img src="{}" style="width:48px;height:48px;object-fit:cover;border-radius:10px" />',
                obj.image.url
            )
        return "—"

    @admin.display(description="Discount")
    def discount_badge(self, obj):
        if obj.discount_percentage:
            return format_html(
                '<b style="color:#16834b">{}% OFF</b>',
                obj.discount_percentage
            )
        return "—"

    @admin.display(description="Auto-calculated discount")
    def discount_preview(self, obj):
        if obj and obj.discount_percentage:
            return format_html(
                '<b style="color:#16834b;font-size:16px">{}% OFF</b> · Calculated from MRP and selling price',
                obj.discount_percentage
            )
        return "Enter an MRP higher than the selling price to show an automatic discount."
