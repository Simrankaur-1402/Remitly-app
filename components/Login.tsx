import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Eye, EyeOff, Shield, Smartphone, Lock, User } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

interface LoginProps {
  onLogin: (userId: string, password: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [formData, setFormData] = useState({
    userId: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(""); // Clear error when user types
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.userId || !formData.password) {
      setError("Please enter both User ID and Password");
      return;
    }

    setIsLoading(true);
    setError("");
    
    // Simulate API call
    setTimeout(() => {
      // Simple demo credentials
      if (formData.userId === "sk9210808" && formData.password === "password") {
        onLogin(formData.userId, formData.password);
      } else {
        setError("Invalid User ID or Password. Try: sk9210808 / password");
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Bank Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl shadow-xl">
              <Smartphone className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Remitly</h1>
          <p className="text-gray-600">Mobile Banking Made Simple</p>
        </div>

        {/* Login Card */}
        <Card className="p-8 shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <div className="space-y-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-gradient-to-br from-sky-100 to-blue-200 rounded-full">
                  <Shield className="w-8 h-8 text-sky-600" />
                </div>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Secure Login</h2>
              <p className="text-gray-600">Access your account safely</p>
            </div>

            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="userId" className="text-sm font-semibold text-gray-700">
                  User ID
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    id="userId"
                    type="text"
                    placeholder="Enter your User ID"
                    value={formData.userId}
                    onChange={(e) => handleInputChange("userId", e.target.value)}
                    className="pl-12 h-12 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-semibold text-gray-700">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your Password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    className="pl-12 pr-12 h-12 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 p-2"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading || !formData.userId || !formData.password}
                className="w-full h-12 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white font-semibold shadow-lg disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Signing In...</span>
                  </div>
                ) : (
                  "Sign In Securely"
                )}
              </Button>
            </form>

            <div className="text-center space-y-4">
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                <a href="#" className="hover:text-sky-600 transition-colors">Forgot Password?</a>
                <span>•</span>
                <a href="#" className="hover:text-sky-600 transition-colors">Register</a>
              </div>
              
              <div className="bg-sky-50 p-4 rounded-lg">
                <p className="text-sm text-sky-800 font-medium mb-1">Demo Credentials:</p>
                <p className="text-xs text-sky-600">User ID: sk9210808</p>
                <p className="text-xs text-sky-600">Password: password</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Security Notice */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            🔒 Your connection is secured with 256-bit SSL encryption
          </p>
        </div>
      </div>
    </div>
  );
}