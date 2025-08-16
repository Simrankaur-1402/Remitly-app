import { useState } from "react";
import { Button } from "./components/ui/button";
import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "./components/ui/sidebar";
import { Dashboard } from "./components/Dashboard";
import { Transactions } from "./components/Transactions";
import { Transfer } from "./components/Transfer";
import { Account } from "./components/Account";
import { Login } from "./components/Login";
import { SplashScreen } from "./components/SplashScreen";
import { 
  LayoutDashboard, 
  ArrowRightLeft, 
  Receipt, 
  User, 
  Settings,
  CreditCard,
  Bell,
  LogOut,
  Smartphone,
  ChevronRight,
  PiggyBank,
  Calendar
} from "lucide-react";

type Page = 'dashboard' | 'transactions' | 'transfer' | 'account' | 'bills' | 'rd';

const menuItems = [
  {
    id: 'dashboard' as Page,
    label: 'Dashboard',
    icon: LayoutDashboard,
    description: 'Overview & Summary'
  },
  {
    id: 'transactions' as Page,
    label: 'Transactions',
    icon: Receipt,
    description: 'Transaction History'
  },
  {
    id: 'transfer' as Page,
    label: 'Transfer',
    icon: ArrowRightLeft,
    description: 'Send Money'
  },
  {
    id: 'bills' as Page,
    label: 'Bills',
    icon: Calendar,
    description: 'Pay Bills'
  },
  {
    id: 'rd' as Page,
    label: 'RD Account',
    icon: PiggyBank,
    description: 'Recurring Deposit'
  },
  {
    id: 'account' as Page,
    label: 'Account',
    icon: User,
    description: 'Profile & Settings'
  }
];

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleLogin = (userId: string, password: string) => {
    // In a real app, this would validate credentials with an API
    setCurrentUser(userId);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser("");
    setCurrentPage('dashboard');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'transfer':
        return <Transfer />;
      case 'bills':
        return <BillsPage />;
      case 'rd':
        return <RDPage />;
      case 'account':
        return <Account />;
      default:
        return <Dashboard />;
    }
  };

  const getPageTitle = () => {
    const item = menuItems.find(item => item.id === currentPage);
    return item ? item.label : 'Dashboard';
  };

  const getPageDescription = () => {
    const item = menuItems.find(item => item.id === currentPage);
    return item ? item.description : '';
  };

  // Show splash screen first
  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-gray-100">
        <Sidebar className="border-r-0 shadow-xl bg-white">
          <SidebarHeader className="p-6 border-b border-gray-100 bg-gradient-to-br from-sky-300 via-sky-400 to-blue-500">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <Smartphone className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-xl text-white">Remitly</h2>
                <p className="text-sm text-sky-100">Mobile Banking</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-4 bg-white">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.id} className="mb-2">
                  <SidebarMenuButton
                    onClick={() => setCurrentPage(item.id)}
                    isActive={currentPage === item.id}
                    className={`w-full justify-between p-4 rounded-xl transition-all duration-200 ${
                      currentPage === item.id
                        ? 'bg-gradient-to-r from-sky-400 to-blue-500 text-white shadow-lg'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center">
                      <item.icon className="w-5 h-5 mr-3" />
                      <div className="text-left">
                        <p className="font-medium">{item.label}</p>
                        <p className={`text-xs ${
                          currentPage === item.id ? 'text-sky-100' : 'text-gray-500'
                        }`}>{item.description}</p>
                      </div>
                    </div>
                    {currentPage === item.id && <ChevronRight className="w-4 h-4" />}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>

            <div className="mt-auto pt-6 border-t border-gray-200 space-y-2">
              <Button variant="ghost" className="w-full justify-start p-4 rounded-xl hover:bg-gray-100 text-gray-700">
                <Settings className="w-5 h-5 mr-3" />
                <div className="text-left">
                  <p className="font-medium">Settings</p>
                  <p className="text-xs text-gray-500">App Preferences</p>
                </div>
              </Button>
              <Button variant="ghost" className="w-full justify-start p-4 rounded-xl hover:bg-gray-100 text-gray-700">
                <Bell className="w-5 h-5 mr-3" />
                <div className="text-left">
                  <p className="font-medium">Notifications</p>
                  <p className="text-xs text-gray-500">Alerts & Updates</p>
                </div>
              </Button>
              <Button 
                onClick={handleLogout}
                variant="ghost" 
                className="w-full justify-start p-4 rounded-xl hover:bg-red-50 text-red-600 hover:text-red-700"
              >
                <LogOut className="w-5 h-5 mr-3" />
                <div className="text-left">
                  <p className="font-medium">Sign Out</p>
                  <p className="text-xs text-red-400">Logout Securely</p>
                </div>
              </Button>
            </div>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="bg-white border-b border-gray-200 p-6 flex items-center justify-between shadow-sm">
            <div className="flex items-center">
              <SidebarTrigger className="mr-4 p-2 hover:bg-gray-100 rounded-lg" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{getPageTitle()}</h1>
                <p className="text-sm text-gray-600">{getPageDescription()}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                  SK
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">Simran Kaur</p>
                  <p className="text-sm text-gray-500">Premium Member</p>
                </div>
              </div>
            </div>
          </header>
          
          <main className="flex-1 overflow-auto p-6 bg-gray-100">
            {renderPage()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

// Bills Page Component
function BillsPage() {
  const upcomingBills = [
    { id: 1, name: 'Electric Bill', amount: 125.00, dueDate: '2025-08-20', status: 'due', company: 'City Electric Co.' },
    { id: 2, name: 'Internet Bill', amount: 75.50, dueDate: '2025-08-22', status: 'upcoming', company: 'FastNet ISP' },
    { id: 3, name: 'Credit Card', amount: 450.25, dueDate: '2025-08-25', status: 'upcoming', company: 'Bank Credit Card' },
    { id: 4, name: 'Insurance Premium', amount: 200.00, dueDate: '2025-08-28', status: 'upcoming', company: 'Life Insurance Co.' },
    { id: 5, name: 'Water Bill', amount: 45.75, dueDate: '2025-09-01', status: 'upcoming', company: 'City Water Dept.' },
    { id: 6, name: 'Gas Bill', amount: 65.30, dueDate: '2025-09-05', status: 'upcoming', company: 'Natural Gas Co.' }
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 rounded-2xl p-8 text-white shadow-2xl">
        <h1 className="text-white text-3xl font-semibold mb-2">Bill Payments</h1>
        <p className="text-sky-100 text-lg">Manage and pay your bills on time</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {upcomingBills.map((bill) => (
          <div key={bill.id} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-3 rounded-full ${
                  bill.status === 'due' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{bill.name}</h3>
                  <p className="text-sm text-gray-500">{bill.company}</p>
                </div>
              </div>
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                bill.status === 'due' 
                  ? 'bg-red-100 text-red-600' 
                  : 'bg-yellow-100 text-yellow-600'
              }`}>
                {bill.status === 'due' ? 'Due Soon' : 'Upcoming'}
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-bold text-xl text-gray-900">${bill.amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Due Date:</span>
                <span className="font-medium text-gray-900">{bill.dueDate}</span>
              </div>
            </div>
            
            <Button className="w-full mt-4 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white">
              Pay Now
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

// RD Page Component
function RDPage() {
  const rdAccounts = [
    {
      id: 1,
      accountNumber: "RD789456123",
      monthlyAmount: 1000,
      currentBalance: 12500,
      duration: "12 months",
      interestRate: 7.5,
      maturityDate: "Feb 15, 2026",
      nextDueDate: "Aug 30, 2025",
      completedMonths: 8,
      totalMonths: 12
    },
    {
      id: 2,
      accountNumber: "RD789456124",
      monthlyAmount: 500,
      currentBalance: 6200,
      duration: "24 months",
      interestRate: 8.0,
      maturityDate: "Jan 10, 2027",
      nextDueDate: "Aug 25, 2025",
      completedMonths: 12,
      totalMonths: 24
    }
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 rounded-2xl p-8 text-white shadow-2xl">
        <h1 className="text-white text-3xl font-semibold mb-2">Recurring Deposits</h1>
        <p className="text-sky-100 text-lg">Your systematic savings plans</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {rdAccounts.map((rd) => (
          <div key={rd.id} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-green-100 rounded-full">
                  <PiggyBank className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">RD Account</h3>
                  <p className="text-sm text-gray-500">{rd.accountNumber}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Monthly Deposit:</span>
                <span className="font-bold text-lg text-gray-900">${rd.monthlyAmount}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Current Balance:</span>
                <span className="font-bold text-lg text-green-600">${rd.currentBalance.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Interest Rate:</span>
                <span className="font-semibold text-gray-900">{rd.interestRate}% p.a.</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Maturity Date:</span>
                <span className="font-semibold text-gray-900">{rd.maturityDate}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Next Due:</span>
                <span className="font-semibold text-orange-600">{rd.nextDueDate}</span>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-green-700">Progress</span>
                  <span className="text-sm text-green-700">{rd.completedMonths}/{rd.totalMonths} months</span>
                </div>
                <div className="w-full bg-green-200 rounded-full h-3">
                  <div 
                    className="bg-green-600 h-3 rounded-full transition-all duration-300" 
                    style={{ width: `${(rd.completedMonths / rd.totalMonths) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mt-6">
              <Button variant="outline" className="border-2 hover:bg-gray-50">
                View Statement
              </Button>
              <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white">
                Pay Installment
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}