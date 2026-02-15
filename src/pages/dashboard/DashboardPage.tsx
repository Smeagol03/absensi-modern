import { Card } from '@/shared/ui/ui/card';
import { Button } from '@/shared/ui/ui/button';

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome back!</span>
            <Button variant="outline" size="sm">
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-white">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Today's Attendance</p>
              <p className="text-3xl font-bold text-gray-900">85%</p>
            </div>
          </Card>

          <Card className="p-6 bg-white">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">On Time</p>
              <p className="text-3xl font-bold text-green-600">78%</p>
            </div>
          </Card>

          <Card className="p-6 bg-white">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Late</p>
              <p className="text-3xl font-bold text-yellow-600">15%</p>
            </div>
          </Card>

          <Card className="p-6 bg-white">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Absent</p>
              <p className="text-3xl font-bold text-red-600">7%</p>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Check In</h3>
                  <p className="text-sm text-gray-600">Record your attendance</p>
                </div>
                <Button>Check In</Button>
              </div>
            </Card>

            <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Check Out</h3>
                  <p className="text-sm text-gray-600">End your work day</p>
                </div>
                <Button variant="outline">Check Out</Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Recent Activity
          </h2>
          <Card className="bg-white">
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between py-3 border-b">
                <div className="text-sm">
                  <p className="font-medium text-gray-900">John Doe</p>
                  <p className="text-gray-600">Checked in at 08:45</p>
                </div>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  On Time
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b">
                <div className="text-sm">
                  <p className="font-medium text-gray-900">Jane Smith</p>
                  <p className="text-gray-600">Checked in at 09:15</p>
                </div>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                  Late
                </span>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
