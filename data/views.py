from django.shortcuts import render
from django.http import HttpResponse ,JsonResponse
from datetime import date
from .models import server_data
from django.views.decorators.csrf import csrf_exempt
import json



# Create your views here.
def index(request):
    return render(request, "index.html")

def ser_data(request):
    return render(request,"data.html")

@csrf_exempt
def esp_data(request):
    date1 = str(date.today())
    server_api = "paTEgI7yzaHkJnu"
    server_id = 933496209967099
    if request.method == "POST":
        body = json.loads(request.body.decode())
        api_key = body["api_key"]
        api_id = body["api_id"]
        time = body["time"]
        voltage = body["voltage"]
        current = body["current"]
        power = body["power"]
        if server_api == api_key and server_id == api_id:
            model_data = server_data(date = date1,time = time,voltage = voltage,current = current ,power = power)
            model_data.save()
            return HttpResponse("ok")
        else:
            return HttpResponse("not ok")

@csrf_exempt
def api_data(request):
    if request.method == "POST":
        body = json.loads(request.body.decode())
        date1 = body["date"]
        ser = server_data.objects.filter( date = date1)
        em_list = []
        for i in ser:
            em_list.append({
            "date": i.date,
            "time": i.time,
            "voltage": i.voltage,
            "current": i.current,
            "power": i.power,
        })
    return JsonResponse(em_list , safe=False)

@csrf_exempt
def api_export(request):
    if request.method == "POST":
        body = json.loads(request.body.decode())
        date1 = body["date"]
        ser = server_data.objects.filter( date = date1)
        em_list = []
        for i in ser:
            em_list.append({
            "date": i.date,
            "time": i.time,
            "voltage": i.voltage,
            "current": i.current,
            "power": i.power,
        })
    return JsonResponse({'data':em_list})