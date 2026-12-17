from rest_framework.generics import ListAPIView
from .models import Category
from .serializers import CategorySerializer

class CategoryListView(ListAPIView):
    serializer_class = CategorySerializer
    queryset = Category.objects.filter(is_active=True)
