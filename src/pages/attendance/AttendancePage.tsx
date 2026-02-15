import { useState } from 'react';
import { Card } from '@/shared/ui/ui/card';
import { Button } from '@/shared/ui/ui/button';

export function AttendancePage() {
  const [isTracking, setIsTracking] = useState(false);
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);

  const handleCheckIn = async () => {
    setIsTracking(true);

    try {
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
          });
        }
      );

      setLatitude(position.coords.latitude);
      setLongitude(position.coords.longitude);

      // TODO: Implement actual attendance recording logic
      console.log('Check-in location:', {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });

      alert('Check-in recorded successfully!');
    } catch (error) {
      console.error('Geolocation error:', error);
      alert('Failed to get your location. Please enable location services.');
    } finally {
      setIsTracking(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
          <Button variant="outline" size="sm">
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 max-w-3xl mx-auto">
        <Card className="bg-white p-8 mb-6">
          <div className="text-center space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Check In / Check Out
              </h2>
              <p className="text-gray-600">
                Record your attendance with geolocation
              </p>
            </div>

            {latitude !== null && longitude !== null && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Location:</strong>{' '}
                  {latitude.toFixed(6)}, {longitude.toFixed(6)}
                </p>
              </div>
            )}

            <div className="flex gap-4 justify-center">
              <Button
                onClick={handleCheckIn}
                disabled={isTracking}
                size="lg"
                className="min-w-[150px]"
              >
                {isTracking ? 'Getting Location...' : 'Check In'}
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="min-w-[150px]"
              >
                Check Out
              </Button>
            </div>
          </div>
        </Card>

        {/* Today's Status */}
        <Card className="bg-white p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Today's Status
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">Check In</p>
              <p className="text-2xl font-bold text-gray-900">08:45</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">Status</p>
              <p className="text-2xl font-bold text-green-600">On Time</p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
