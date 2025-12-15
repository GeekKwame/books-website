from django.contrib import admin
from .models import Book

@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "release_year")
    search_fields = ("title",)
    list_filter = ("release_year",)
