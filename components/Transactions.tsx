import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowUpRight, ArrowDownRight, Search, Filter, Download } from "lucide-react";

interface Transaction {
  id: string;
  type: 'debit' | 'credit';
  amount: number;
  description: string;
  date: string;
  category: string;
}

const allTransactions: Transaction[] = [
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
  },
  {
    id: '5',
    type: 'credit',
    amount: 150.00,
    description: 'Freelance Payment - Client ABC',
    date: '2025-07-30',
    category: 'Income'
  },
  {
    id: '6',
    type: 'debit',
    amount: 67.84,
    description: 'Online Shopping - Amazon',
    date: '2025-07-28',
    category: 'Shopping'
  },
  {
    id: '7',
    type: 'debit',
    amount: 125.00,
    description: 'Utilities - Electric Company',
    date: '2025-07-25',
    category: 'Utilities'
  },
  {
    id: '8',
    type: 'debit',
    amount: 32.50,
    description: 'Coffee Shop - Local Cafe',
    date: '2025-07-24',
    category: 'Food & Dining'
  }
];

export function Transactions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const categories = [...new Set(allTransactions.map(t => t.category))];

  const filteredTransactions = allTransactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || transaction.type === filterType;
    const matchesCategory = filterCategory === "all" || transaction.category === filterCategory;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  const totalCredits = filteredTransactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0);
  const totalDebits = filteredTransactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header with Statistics */}
      <div className="bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 rounded-2xl p-8 text-white shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
          <div>
            <h1 className="text-white text-3xl font-semibold mb-2">Transaction History</h1>
            <p className="text-sky-100 text-lg">Track your spending and income patterns</p>
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <div className="text-center">
              <p className="text-sky-200 text-sm">Total Income</p>
              <p className="text-green-300 text-2xl font-bold">+${totalCredits.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-sky-200 text-sm">Total Expenses</p>
              <p className="text-red-300 text-2xl font-bold">-${totalDebits.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-6 shadow-xl border-0 bg-gradient-to-br from-white to-gray-50">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full lg:w-48 h-12 bg-gray-50 border-gray-200 focus:bg-white">
              <SelectValue placeholder="Transaction Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="credit">Credits</SelectItem>
              <SelectItem value="debit">Debits</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-full lg:w-48 h-12 bg-gray-50 border-gray-200 focus:bg-white">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button className="h-12 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white px-6">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </Card>

      {/* Transaction List */}
      <Card className="p-8 shadow-xl border-0 bg-gradient-to-br from-white to-gray-50">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6">
            {filteredTransactions.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <Receipt className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-600 text-lg">No transactions found matching your criteria.</p>
                <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search terms.</p>
              </div>
            ) : (
              <div className="space-y-1">
                {filteredTransactions.map((transaction, index) => (
                  <div 
                    key={transaction.id} 
                    className={`flex items-center justify-between py-5 px-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer ${
                      index !== filteredTransactions.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-full shadow-sm ${
                        transaction.type === 'credit' 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-red-100 text-red-600'
                      }`}>
                        {transaction.type === 'credit' ? (
                          <ArrowDownRight className="w-6 h-6" />
                        ) : (
                          <ArrowUpRight className="w-6 h-6" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-lg">{transaction.description}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-100 text-sky-800">
                            {transaction.category}
                          </span>
                          <p className="text-sm text-gray-500">{transaction.date}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-xl ${
                        transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'credit' ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        {transaction.type === 'credit' ? 'Credit' : 'Debit'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}