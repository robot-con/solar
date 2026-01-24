from django.db import models

# Create your models here.
class server_data(models.Model):
    date = models.DateField()
    time = models.CharField(max_length=10)
    voltage = models.CharField(max_length=10)
    current = models.CharField(max_length=10)
    power = models.CharField(max_length=10)