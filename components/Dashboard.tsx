import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowUpRight, ArrowDownRight, Eye, EyeOff, TrendingUp, Calendar, CreditCard, PiggyBank, Receipt } from "lucide-react";
import { useState } from "react";

interface Transaction {
  id: string;
  type: 'debit' | 'credit';
  amount: number;
  description: string;
  date: string;
  category: string;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'debit',
    amount: 89.50,
    description: 'Grocery Store - Whole Foods',
    date: '2025-08-16',
    category: 'Food & Dining'
  },
  {
    id: '2',
    type: 'credit',
    amount: 2500.00,
    description: 'Salary Deposit - Tech Corp',
    date: '2025-08-15',
    category: 'Income'
  },
  {
    id: '3',
    type: 'debit',
    amount: 45.00,
    description: 'Gas Station - Shell',
    date: '2025-08-14',
    category: 'Transportation'
  },
  {
    id: '4',
    type: 'debit',
    amount: 1200.00,
    description: 'Rent Payment - Landlord LLC',
    date: '2025-08-01',
    category: 'Housing'
  }
];

const upcomingBills = [
  { id: 1, name: 'Electric Bill', amount: 125.00, dueDate: '2025-08-20', status: 'due' },
  { id: 2, name: 'Internet Bill', amount: 75.50, dueDate: '2025-08-22', status: 'upcoming' },
  { id: 3, name: 'Credit Card', amount: 450.25, dueDate: '2025-08-25', status: 'upcoming' },
  { id: 4, name: 'Insurance Premium', amount: 200.00, dueDate: '2025-08-28', status: 'upcoming' }
];

export function Dashboard() {
  const [showBalance, setShowBalance] = useState(true);
  const currentBalance = 15847.32;
  const savingsBalance = 25420.85;
  const rdBalance = 12500.00;
  const monthlyRdAmount = 1000.00;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 rounded-2xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-white text-3xl font-semibold mb-2">Good Morning, Simran</h1>
            <p className="text-sky-100 text-lg">Here's an overview of your financial activity</p>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sky-200 text-sm">Total Portfolio</p>
              <p className="text-white text-2xl font-bold">${(currentBalance + savingsBalance + rdBalance).toLocaleString()}</p>
            </div>
            <div className="p-3 bg-white/20 rounded-full">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Account Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 shadow-xl border-0 bg-gradient-to-br from-white to-gray-50 hover:shadow-2xl transition-shadow duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Checking Account</h3>
              <p className="text-sm text-gray-500">Primary Account</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowBalance(!showBalance)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              {showBalance ? <Eye className="w-5 h-5 text-gray-600" /> : <EyeOff className="w-5 h-5 text-gray-600" />}
            </Button>
          </div>
          <div className="space-y-3">
            {showBalance ? (
              <>
                <p className="text-3xl font-bold text-gray-900">${currentBalance.toLocaleString()}</p>
                <p className="text-sm text-green-600 font-medium">Available Balance</p>
              </>
            ) : (
              <>
                <p className="text-3xl font-bold text-gray-400">••••••</p>
                <p className="text-sm text-gray-500">Available Balance</p>
              </>
            )}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">Account: ••••3847</p>
          </div>
        </Card>

        <Card className="p-6 shadow-xl border-0 bg-gradient-to-br from-white to-gray-50 hover:shadow-2xl transition-shadow duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Savings Account</h3>
              <p className="text-sm text-gray-500">High Yield</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowBalance(!showBalance)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              {showBalance ? <Eye className="w-5 h-5 text-gray-600" /> : <EyeOff className="w-5 h-5 text-gray-600" />}
            </Button>
          </div>
          <div className="space-y-3">
            {showBalance ? (
              <>
                <p className="text-3xl font-bold text-gray-900">${savingsBalance.toLocaleString()}</p>
                <p className="text-sm text-sky-600 font-medium">Total Savings</p>
              </>
            ) : (
              <>
                <p className="text-3xl font-bold text-gray-400">••••••</p>
                <p className="text-sm text-gray-500">Total Savings</p>
              </>
            )}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">Account: ••••7291</p>
          </div>
        </Card>

        {/* RD Account Card */}
        <Card className="p-6 shadow-xl border-0 bg-gradient-to-br from-green-50 to-emerald-100 hover:shadow-2xl transition-shadow duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">RD Account</h3>
              <p className="text-sm text-gray-500">Recurring Deposit</p>
            </div>
            <div className="p-2 bg-green-100 rounded-full">
              <PiggyBank className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="space-y-3">
            {showBalance ? (
              <>
                <p className="text-3xl font-bold text-gray-900">${rdBalance.toLocaleString()}</p>
                <p className="text-sm text-green-600 font-medium">Current Value</p>
              </>
            ) : (
              <>
                <p className="text-3xl font-bold text-gray-400">••••••</p>
                <p className="text-sm text-gray-500">Current Value</p>
              </>
            )}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">Monthly: ${monthlyRdAmount}</p>
            <p className="text-xs text-gray-500">Next Due: Aug 30</p>
          </div>
        </Card>

        {/* Quick Actions Card */}
        <Card className="p-6 shadow-xl border-0 bg-gradient-to-br from-sky-50 to-blue-100 hover:shadow-2xl transition-shadow duration-300">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Quick Actions</h3>
            <p className="text-sm text-gray-600">Common banking tasks</p>
          </div>
          <div className="space-y-3">
            <Button className="w-full justify-start bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white">
              <ArrowUpRight className="w-4 h-4 mr-2" />
              Transfer Money
            </Button>
            <Button variant="outline" className="w-full justify-start border-2 hover:bg-gray-50">
              <Receipt className="w-4 h-4 mr-2" />
              Pay Bills
            </Button>
          </div>
        </Card>
      </div>

      {/* Bills and RD Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Bills */}
        <Card className="p-8 shadow-xl border-0 bg-gradient-to-br from-white to-gray-50">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">Upcoming Bills</h3>
              <p className="text-gray-600 mt-1">Don't miss any payments</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <Calendar className="w-6 h-6 text-red-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="space-y-4">
              {upcomingBills.map((bill, index) => (
                <div key={bill.id} className={`flex items-center justify-between py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors ${
                  index !== upcomingBills.length - 1 ? 'border-b border-gray-100' : ''
                }`}>
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${
                      bill.status === 'due' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{bill.name}</p>
                      <p className="text-sm text-gray-500">Due: {bill.dueDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg text-gray-900">${bill.amount.toFixed(2)}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      bill.status === 'due' 
                        ? 'bg-red-100 text-red-600' 
                        : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {bill.status === 'due' ? 'Due Soon' : 'Upcoming'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-6 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white">
              View All Bills
            </Button>
          </div>
        </Card>

        {/* RD Details */}
        <Card className="p-8 shadow-xl border-0 bg-gradient-to-br from-white to-gray-50">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">RD Account Details</h3>
              <p className="text-gray-600 mt-1">Recurring Deposit Progress</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <PiggyBank className="w-6 h-6 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Monthly Deposit:</span>
                <span className="font-bold text-xl text-gray-900">${monthlyRdAmount.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Current Balance:</span>
                <span className="font-bold text-xl text-green-600">${rdBalance.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Duration:</span>
                <span className="font-semibold text-gray-900">12 months</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Interest Rate:</span>
                <span className="font-semibold text-gray-900">7.5% p.a.</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Maturity Date:</span>
                <span className="font-semibold text-gray-900">Feb 15, 2026</span>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-green-700">Progress</span>
                  <span className="text-sm text-green-700">8/12 months</span>
                </div>
                <div className="w-full bg-green-200 rounded-full h-3">
                  <div className="bg-green-600 h-3 rounded-full" style={{ width: '67%' }}></div>
                </div>
              </div>
              
              <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white">
                View RD Statement
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="p-8 shadow-xl border-0 bg-gradient-to-br from-white to-gray-50">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900">Recent Transactions</h3>
            <p className="text-gray-600 mt-1">Your latest account activity</p>
          </div>
          <Button variant="outline" size="sm" className="border-2 px-6 py-2 hover:bg-gray-50">
            View All
          </Button>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="space-y-1">
            {mockTransactions.slice(0, 4).map((transaction, index) => (
              <div key={transaction.id} className={`flex items-center justify-between py-4 px-4 rounded-lg hover:bg-gray-50 transition-colors ${
                index !== mockTransactions.slice(0, 4).length - 1 ? 'border-b border-gray-100' : ''
              }`}>
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-full shadow-sm ${
                    transaction.type === 'credit' 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {transaction.type === 'credit' ? (
                      <ArrowDownRight className="w-5 h-5" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{transaction.description}</p>
                    <p className="text-sm text-gray-600">{transaction.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-lg ${
                    transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'credit' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-500">{transaction.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}