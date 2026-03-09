import React from 'react';
import { 
  User, 
  ChevronRight, 
  MessageSquare, 
  Award,
  Calendar,
  PlusCircle,
  LineChart,
  Home,
  Settings,
  HelpCircle,
  LogOut
} from 'lucide-react';

function App() {
  const categories = [
    "JavaScript", "Python", "Java", "C++", "Ruby", "Go", "Rust", 
    "TypeScript", "PHP", "Swift", "Kotlin"
  ];

  const trendingTickets = [
    { id: "ISSUE-123", description: "Authentication bug in login flow", status: "open" },
    { id: "ISSUE-124", description: "Performance optimization needed", status: "in-progress" },
    { id: "ISSUE-125", description: "Mobile responsive design issues", status: "open" }
  ];

  const topDevelopers = [
    { rank: 1, name: "Sarah Johnson", id: "DEV-001", points: 2500, badge: "gold" },
    { rank: 2, name: "Mike Chen", id: "DEV-002", points: 2300, badge: "silver" },
    { rank: 3, name: "Alex Kumar", id: "DEV-003", points: 2100, badge: "bronze" }
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Navigation */}
      <nav className="w-64 bg-white shadow-lg p-4 fixed h-full">
        <div className="flex items-center gap-2 mb-8">
          <img 
            src="https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=64&h=64&fit=crop" 
            alt="Logo" 
            className="w-8 h-8 rounded"
          />
          <h1 className="text-xl font-bold">IssueInsight</h1>
        </div>
        
        <div className="space-y-4">
          {[
            { icon: <Home size={20} />, label: "Dashboard" },
            { icon: <MessageSquare size={20} />, label: "Discussions" },
            { icon: <Calendar size={20} />, label: "Schedule" },
            { icon: <Award size={20} />, label: "Leaderboard" },
            { icon: <Settings size={20} />, label: "Settings" },
            { icon: <HelpCircle size={20} />, label: "Help" },
          ].map((item, i) => (
            <button key={i} className="flex items-center gap-3 w-full p-2 hover:bg-gray-100 rounded-lg transition-colors">
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <button className="flex items-center gap-3 w-full p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors mt-auto absolute bottom-4">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Welcome Back!</h1>
          <div className="flex items-center gap-4">
            <button className="relative">
              <User className="w-8 h-8 text-gray-600" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
            <PlusCircle size={20} />
            Ask a Question
          </button>
          <button className="bg-purple-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-purple-700 transition-colors">
            <Calendar size={20} />
            Problem of the Day
          </button>
        </div>

        {/* Trending Questions */}
        <section className="bg-white rounded-xl p-6 mb-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Trending Questions</h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {trendingTickets.map((ticket, i) => (
              <div key={i} className="min-w-[300px] bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-mono text-blue-600">{ticket.id}</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    ticket.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {ticket.status}
                  </span>
                </div>
                <p className="text-gray-700">{ticket.description}</p>
              </div>
            ))}
            <button className="min-w-[40px] flex items-center justify-center bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
              <ChevronRight />
            </button>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-white rounded-xl p-6 mb-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Categories</h2>
          <div className="flex gap-2 overflow-x-auto pb-4">
            {categories.map((category, i) => (
              <button 
                key={i}
                className="px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors whitespace-nowrap"
              >
                {category}
              </button>
            ))}
            <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors whitespace-nowrap">
              View All
            </button>
          </div>
        </section>

        {/* Live Chart & Community */}
        <section className="grid grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Live Activity</h2>
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:from-blue-600 hover:to-purple-600 transition-colors">
              <LineChart size={20} />
              View Live Chart
            </button>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Scheduled Q&A</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <Calendar className="text-blue-600" />
                <div>
                  <p className="font-semibold">Advanced React Patterns</p>
                  <p className="text-sm text-gray-600">Tomorrow, 2:00 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <Calendar className="text-purple-600" />
                <div>
                  <p className="font-semibold">System Design Workshop</p>
                  <p className="text-sm text-gray-600">Friday, 3:30 PM</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leaderboard */}
        <section className="bg-white rounded-xl p-6 mb-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Top Contributors</h2>
          <div className="grid grid-cols-3 gap-6 mb-6">
            {topDevelopers.map((dev, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-lg relative">
                <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center ${
                  dev.badge === 'gold' ? 'bg-yellow-400' :
                  dev.badge === 'silver' ? 'bg-gray-300' :
                  'bg-amber-600'
                }`}>
                  <Award className="text-white" size={16} />
                </div>
                <p className="text-sm text-gray-600 mb-1">{dev.id}</p>
                <p className="font-bold text-lg mb-2">{dev.name}</p>
                <p className="text-sm text-blue-600">{dev.points} points</p>
              </div>
            ))}
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-700 mb-2">Leaderboard Insights</h3>
            <p className="text-sm text-blue-600">
              Top contributors are selected based on problem-solving rate, 
              solution quality, and community engagement.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600 py-8">
          <p>© 2025 IssueInsight. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;