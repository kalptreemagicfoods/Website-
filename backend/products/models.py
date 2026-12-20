
from django.db import models
from django.utils.text import slugify
from django.core.exceptions import ValidationError


class Product(models.Model):
    category = models.ForeignKey(
        "categories.Category",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="products"
    )
    title = models.CharField(max_length=220)
    slug = models.SlugField(max_length=240, unique=True, blank=True)
    sku = models.CharField(max_length=80, unique=True)
    short_description = models.CharField(max_length=300, blank=True)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    mrp = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    stock = models.PositiveIntegerField(default=0)
    pack_size = models.CharField(max_length=80, blank=True, help_text="Example: 100 g")
    image = models.ImageField(upload_to="products/")
    image_alt = models.CharField(max_length=220, blank=True)
    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-is_featured", "-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.title) or "product"
            candidate, n = base, 2
            while Product.objects.filter(slug=candidate).exclude(pk=self.pk).exists():
                candidate, n = f"{base}-{n}", n + 1
            self.slug = candidate
        super().save(*args, **kwargs)

    def clean(self):
        super().clean()
        if self.mrp is not None and self.mrp < self.price:
            raise ValidationError({
                "mrp": "MRP must be equal to or greater than the selling price."
            })

    @property
    def discount_percentage(self):
        if self.mrp and self.mrp > self.price:
            return round((float(self.mrp - self.price) / float(self.mrp)) * 100)
        return 0

    @property
    def in_stock(self):
        return self.stock > 0 and self.is_active

    def __str__(self):
        return f"{self.title} ({self.sku})"


class ProductImage(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="gallery_images"
    )
    image = models.ImageField(upload_to="products/gallery/")
    image_alt = models.CharField(max_length=220, blank=True)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "id"]

    def __str__(self):
        return f"{self.product.title} - Image {self.pk}"
