import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { ArrowRightLeft, AlertCircle, CheckCircle } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

export function Transfer() {
  const [formData, setFormData] = useState({
    fromAccount: "",
    toAccount: "",
    amount: "",
    description: "",
    transferType: "internal"
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const accounts = [
    { value: "checking-3847", label: "Checking Account (••••3847)", balance: "$15,847.32" },
    { value: "savings-7291", label: "Savings Account (••••7291)", balance: "$25,420.85" }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTransfer = () => {
    if (formData.fromAccount && formData.toAccount && formData.amount) {
      setShowConfirmation(true);
    }
  };

  const confirmTransfer = () => {
    // In a real app, this would make an API call
    alert("Transfer completed successfully via Remitly!");
    setShowConfirmation(false);
    setFormData({
      fromAccount: "",
      toAccount: "",
      amount: "",
      description: "",
      transferType: "internal"
    });
  };

  if (showConfirmation) {
    return (
      <div className="space-y-8 max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 rounded-2xl p-8 text-white shadow-2xl">
          <h1 className="text-white text-3xl font-semibold mb-2">Confirm Transfer</h1>
          <p className="text-sky-100 text-lg">Review your transfer details carefully</p>
        </div>

        <Card className="p-8 shadow-xl border-0 bg-gradient-to-br from-white to-gray-50">
          <div className="space-y-8">
            <div className="flex items-center justify-center mb-8">
              <div className="p-6 bg-gradient-to-br from-sky-100 to-blue-200 rounded-full">
                <ArrowRightLeft className="w-12 h-12 text-sky-600" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold mb-6 text-gray-900">Transfer Details</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-600 font-medium">From:</span>
                  <div className="text-right">
                    <span className="font-semibold text-gray-900">
                      {accounts.find(a => a.value === formData.fromAccount)?.label}
                    </span>
                    <p className="text-sm text-gray-500">
                      {accounts.find(a => a.value === formData.fromAccount)?.balance}
                    </p>
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-600 font-medium">To:</span>
                  <div className="text-right">
                    <span className="font-semibold text-gray-900">
                      {formData.transferType === "internal" 
                        ? accounts.find(a => a.value === formData.toAccount)?.label
                        : formData.toAccount
                      }
                    </span>
                    {formData.transferType === "internal" && (
                      <p className="text-sm text-gray-500">
                        {accounts.find(a => a.value === formData.toAccount)?.balance}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex justify-between items-center py-3 border-t border-gray-200">
                  <span className="text-gray-600 font-medium">Amount:</span>
                  <span className="font-bold text-2xl text-gray-900">${parseFloat(formData.amount).toFixed(2)}</span>
                </div>
                
                {formData.description && (
                  <div className="flex justify-between items-start py-3">
                    <span className="text-gray-600 font-medium">Description:</span>
                    <span className="text-right max-w-xs text-gray-900">{formData.description}</span>
                  </div>
                )}
              </div>
            </div>

            <Alert className="border-amber-200 bg-amber-50">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              <AlertDescription className="text-amber-800">
                Please review the transfer details carefully. This action cannot be undone once confirmed.
              </AlertDescription>
            </Alert>

            <div className="flex space-x-4">
              <Button 
                variant="outline" 
                className="flex-1 h-12 border-2 hover:bg-gray-50"
                onClick={() => setShowConfirmation(false)}
              >
                Cancel Transfer
              </Button>
              <Button 
                className="flex-1 h-12 bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white shadow-lg"
                onClick={confirmTransfer}
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                Confirm Transfer
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 rounded-2xl p-8 text-white shadow-2xl">
        <h1 className="text-white text-3xl font-semibold mb-2">Transfer Money</h1>
        <p className="text-sky-100 text-lg">Send money quickly and securely with Remitly</p>
      </div>
      
      <Card className="p-8 shadow-xl border-0 bg-gradient-to-br from-white to-gray-50">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Transfer Type */}
              <div className="space-y-3">
                <Label htmlFor="transferType" className="text-sm font-semibold text-gray-700">Transfer Type</Label>
                <Select value={formData.transferType} onValueChange={(value) => handleInputChange("transferType", value)}>
                  <SelectTrigger className="h-12 bg-gray-50 border-gray-200 focus:bg-white">
                    <SelectValue placeholder="Select transfer type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="internal">Between My Accounts</SelectItem>
                    <SelectItem value="external">To External Account</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Amount */}
              <div className="space-y-3">
                <Label htmlFor="amount" className="text-sm font-semibold text-gray-700">Amount</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg font-medium">$</span>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={formData.amount}
                    onChange={(e) => handleInputChange("amount", e.target.value)}
                    className="text-lg h-12 pl-8 bg-gray-50 border-gray-200 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* From Account */}
              <div className="space-y-3">
                <Label htmlFor="fromAccount" className="text-sm font-semibold text-gray-700">From Account</Label>
                <Select value={formData.fromAccount} onValueChange={(value) => handleInputChange("fromAccount", value)}>
                  <SelectTrigger className="h-12 bg-gray-50 border-gray-200 focus:bg-white">
                    <SelectValue placeholder="Select source account" />
                  </SelectTrigger>
                  <SelectContent>
                    {accounts.map(account => (
                      <SelectItem key={account.value} value={account.value}>
                        <div className="flex justify-between items-center w-full">
                          <span>{account.label}</span>
                          <span className="text-sm text-gray-500 ml-4">{account.balance}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* To Account */}
              <div className="space-y-3">
                <Label htmlFor="toAccount" className="text-sm font-semibold text-gray-700">
                  {formData.transferType === "internal" ? "To Account" : "Recipient Account Number"}
                </Label>
                {formData.transferType === "internal" ? (
                  <Select value={formData.toAccount} onValueChange={(value) => handleInputChange("toAccount", value)}>
                    <SelectTrigger className="h-12 bg-gray-50 border-gray-200 focus:bg-white">
                      <SelectValue placeholder="Select destination account" />
                    </SelectTrigger>
                    <SelectContent>
                      {accounts
                        .filter(account => account.value !== formData.fromAccount)
                        .map(account => (
                          <SelectItem key={account.value} value={account.value}>
                            <div className="flex justify-between items-center w-full">
                              <span>{account.label}</span>
                              <span className="text-sm text-gray-500 ml-4">{account.balance}</span>
                            </div>
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id="toAccount"
                    placeholder="Enter account number"
                    value={formData.toAccount}
                    onChange={(e) => handleInputChange("toAccount", e.target.value)}
                    className="h-12 bg-gray-50 border-gray-200 focus:bg-white"
                  />
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <Label htmlFor="description" className="text-sm font-semibold text-gray-700">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Enter transfer description..."
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                rows={4}
                className="bg-gray-50 border-gray-200 focus:bg-white resize-none"
              />
            </div>

            <Button 
              onClick={handleTransfer}
              disabled={!formData.fromAccount || !formData.toAccount || !formData.amount}
              className="w-full h-14 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white text-lg font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowRightLeft className="w-6 h-6 mr-2" />
              Review Transfer
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}