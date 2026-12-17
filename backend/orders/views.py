from rest_framework.generics import CreateAPIView
from rest_framework.permissions import AllowAny
from .serializers import OrderCreateSerializer

class OrderCreateView(CreateAPIView):
    serializer_class = OrderCreateSerializer
    permission_classes = [AllowAny]
