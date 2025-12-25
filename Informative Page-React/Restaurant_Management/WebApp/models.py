from django.db import models
class Contact_Db(models.Model):
    Name = models.CharField(max_length=100,blank=True,null=True)
    Email = models.EmailField(blank=True,null=True)
    Mobile = models.IntegerField(blank=True,null=True)
    Message = models.CharField(max_length=100,blank=True,null=True)

class Login_Db(models.Model):
    Name = models.CharField(max_length=100,null=True,blank=True)
    Email = models.EmailField(null=True,blank=True)
    Mobile = models.IntegerField(null=True,blank=True)
    Password = models.CharField(max_length=100,null=True,blank=True)
    Re_Password = models.CharField(max_length=100,null=True,blank=True)

# Create your models here.
