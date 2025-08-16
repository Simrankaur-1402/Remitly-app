import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { User, Mail, Phone, Bell, Shield, CreditCard, Settings } from "lucide-react";

export function Account() {
  const [profile, setProfile] = useState({
    firstName: "Simran",
    lastName: "Kaur",
    email: "sk9210808@gmail.com",
    phone: "+91 8826840694",
    address: "India"
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    transactionAlerts: true,
    securityAlerts: true
  });

  const [security, setSecurity] = useState({
    twoFactorAuth: true,
    biometricLogin: false,
    loginAlerts: true
  });

  const handleProfileChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (field: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [field]: value }));
  };

  const handleSecurityChange = (field: string, value: boolean) => {
    setSecurity(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 rounded-2xl p-8 text-white">
        <h1 className="text-white text-3xl font-semibold mb-2">Account Settings</h1>
        <p className="text-sky-100">Manage your profile and security preferences</p>
      </div>

      {/* Profile Information */}
      <Card className="p-8 shadow-lg border-0 bg-gradient-to-br from-white to-gray-50">
        <div className="flex items-center space-x-6 mb-8">
          <div className="relative">
            <Avatar className="w-24 h-24 border-4 border-white shadow-xl">
              <AvatarImage src="/placeholder-avatar.jpg" alt="Profile" />
              <AvatarFallback className="text-xl bg-gradient-to-br from-sky-400 to-blue-500 text-white font-semibold">SK</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-semibold text-gray-900">{profile.firstName} {profile.lastName}</h3>
            <p className="text-gray-600 flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              {profile.email}
            </p>
            <Badge variant="secondary" className="mt-2 bg-green-100 text-green-800 border-green-200">
              <Shield className="w-3 h-3 mr-1" />
              Verified Account
            </Badge>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h4 className="text-lg font-semibold mb-6 text-gray-900">Personal Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</Label>
              <Input
                id="firstName"
                value={profile.firstName}
                onChange={(e) => handleProfileChange("firstName", e.target.value)}
                className="bg-gray-50 border-gray-200 focus:bg-white transition-colors"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</Label>
              <Input
                id="lastName"
                value={profile.lastName}
                onChange={(e) => handleProfileChange("lastName", e.target.value)}
                className="bg-gray-50 border-gray-200 focus:bg-white transition-colors"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => handleProfileChange("email", e.target.value)}
                className="bg-gray-50 border-gray-200 focus:bg-white transition-colors"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</Label>
              <Input
                id="phone"
                value={profile.phone}
                onChange={(e) => handleProfileChange("phone", e.target.value)}
                className="bg-gray-50 border-gray-200 focus:bg-white transition-colors"
              />
            </div>
          </div>
          
          <div className="mt-6 space-y-3">
            <Label htmlFor="address" className="text-sm font-medium text-gray-700">Address</Label>
            <Input
              id="address"
              value={profile.address}
              onChange={(e) => handleProfileChange("address", e.target.value)}
              className="bg-gray-50 border-gray-200 focus:bg-white transition-colors"
            />
          </div>

          <Button className="mt-8 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white px-8 py-2 shadow-lg">
            Update Profile
          </Button>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="p-8 shadow-lg border-0 bg-gradient-to-br from-white to-gray-50">
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl text-white">
            <Bell className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Notification Preferences</h3>
            <p className="text-gray-600">Choose how you want to receive updates</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="space-y-6">
            <div className="flex items-center justify-between py-4 px-2">
              <div>
                <Label className="font-medium text-gray-900">Email Alerts</Label>
                <p className="text-sm text-gray-600 mt-1">Receive important updates via email</p>
              </div>
              <Switch
                checked={notifications.emailAlerts}
                onCheckedChange={(checked) => handleNotificationChange("emailAlerts", checked)}
                className="data-[state=checked]:bg-sky-500"
              />
            </div>

            <div className="flex items-center justify-between py-4 px-2">
              <div>
                <Label className="font-medium text-gray-900">SMS Alerts</Label>
                <p className="text-sm text-gray-600 mt-1">Receive alerts via text message</p>
              </div>
              <Switch
                checked={notifications.smsAlerts}
                onCheckedChange={(checked) => handleNotificationChange("smsAlerts", checked)}
                className="data-[state=checked]:bg-sky-500"
              />
            </div>

            <div className="flex items-center justify-between py-4 px-2">
              <div>
                <Label className="font-medium text-gray-900">Push Notifications</Label>
                <p className="text-sm text-gray-600 mt-1">Receive notifications in the app</p>
              </div>
              <Switch
                checked={notifications.pushNotifications}
                onCheckedChange={(checked) => handleNotificationChange("pushNotifications", checked)}
                className="data-[state=checked]:bg-sky-500"
              />
            </div>

            <Separator className="bg-gray-200" />

            <div className="flex items-center justify-between py-4 px-2">
              <div>
                <Label className="font-medium text-gray-900">Transaction Alerts</Label>
                <p className="text-sm text-gray-600 mt-1">Get notified of account activity</p>
              </div>
              <Switch
                checked={notifications.transactionAlerts}
                onCheckedChange={(checked) => handleNotificationChange("transactionAlerts", checked)}
                className="data-[state=checked]:bg-sky-500"
              />
            </div>

            <div className="flex items-center justify-between py-4 px-2">
              <div>
                <Label className="font-medium text-gray-900">Security Alerts</Label>
                <p className="text-sm text-gray-600 mt-1">Important security notifications</p>
              </div>
              <Switch
                checked={notifications.securityAlerts}
                onCheckedChange={(checked) => handleNotificationChange("securityAlerts", checked)}
                className="data-[state=checked]:bg-sky-500"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="p-8 shadow-lg border-0 bg-gradient-to-br from-white to-gray-50">
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl text-white">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Security Settings</h3>
            <p className="text-gray-600">Protect your account with advanced security</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="space-y-6">
            <div className="flex items-center justify-between py-4 px-2">
              <div>
                <Label className="font-medium text-gray-900">Two-Factor Authentication</Label>
                <p className="text-sm text-gray-600 mt-1">Add extra security to your account</p>
              </div>
              <Switch
                checked={security.twoFactorAuth}
                onCheckedChange={(checked) => handleSecurityChange("twoFactorAuth", checked)}
                className="data-[state=checked]:bg-green-600"
              />
            </div>

            <div className="flex items-center justify-between py-4 px-2">
              <div>
                <Label className="font-medium text-gray-900">Biometric Login</Label>
                <p className="text-sm text-gray-600 mt-1">Use fingerprint or face recognition</p>
              </div>
              <Switch
                checked={security.biometricLogin}
                onCheckedChange={(checked) => handleSecurityChange("biometricLogin", checked)}
                className="data-[state=checked]:bg-green-600"
              />
            </div>

            <div className="flex items-center justify-between py-4 px-2">
              <div>
                <Label className="font-medium text-gray-900">Login Alerts</Label>
                <p className="text-sm text-gray-600 mt-1">Get notified of new logins</p>
              </div>
              <Switch
                checked={security.loginAlerts}
                onCheckedChange={(checked) => handleSecurityChange("loginAlerts", checked)}
                className="data-[state=checked]:bg-green-600"
              />
            </div>

            <Separator className="bg-gray-200" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <Button variant="outline" className="h-12 border-2 hover:bg-gray-50 transition-colors">
                <CreditCard className="w-5 h-5 mr-2" />
                Change Password
              </Button>
              <Button variant="outline" className="h-12 border-2 hover:bg-gray-50 transition-colors">
                <Settings className="w-5 h-5 mr-2" />
                Download Statement
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}