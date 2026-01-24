from django.contrib import admin
from .models import server_data
# Register your models here.
class data_admin(admin.ModelAdmin):
    list_display = ["date","time","voltage","current","power"]

admin.site.register(server_data,data_admin)
