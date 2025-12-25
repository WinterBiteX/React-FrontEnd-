from django.shortcuts import render,redirect
from ResApp.models import Food_Db,Style_Db
from WebApp.models import Contact_Db,Login_Db


def home_page(req):
    style = Style_Db.objects.all()
    food = Food_Db.objects.all()
    return render(req,"Home1.html",{"style":style,"food":food})
def food_list(req):
    style = Style_Db.objects.all()
    food = Food_Db.objects.all()
    return render(req,"Food_List.html",{"style":style,"food":food})
def food_filter(req,sty_name):
    data = Food_Db.objects.filter(Style = sty_name)
    return render(req,"Food_Filter.html",{"data":data})
def single_food(req,fo_id):
    data = Food_Db.objects.get(id = fo_id)
    return render(req,"Single_Food.html",{"data":data})
def contact(req):
    return render(req,"Contact.html")
def save_contact(request):
    if request.method == 'POST':
        a = request.POST.get("name")
        b = request.POST.get("email")
        c = request.POST.get("mobile")
        d = request.POST.get("message")

        obj = Contact_Db(Name = a,Email = b,Mobile = c,Message = d)
        obj.save()
        return redirect(contact)
def sign_page(request):
    return render(request,"Sign_Page.html")
def sign_in(request):
    return render(request,"Sign_In.html")
def save_user(request):
    if request.method == "POST":
        name = request.POST.get("name")
        email = request.POST.get("email")
        mobile = request.POST.get("mobile")
        password1 = request.POST.get("password")
        re_password = request.POST.get("confirm_password")

        obj = Login_Db(Name = name,Email = email,Mobile = mobile,
                       Password = password1,Re_Password = re_password)
        obj.save()
        return redirect(home_page)
def user_login(request):
    if request.method == 'POST':
        user_name = request.POST.get("username")
        user_password = request.POST.get("password")
        if Login_Db.objects.filter(Name = user_name,Password = user_password).exists():
            request.session["Name"] = user_name
            request.session["Password"] = user_password

            return redirect(home_page)
        else:
            return redirect(sign_in)

    else:
        return redirect(sign_in)

def delete_login(request):
    del request.session["Name"]
    del request.session["Password"]
    return redirect(sign_in)






# Create your views here.
