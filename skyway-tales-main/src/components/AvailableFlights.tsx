import { useState } from 'react';
import { Plane, SlidersHorizontal } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useBooking } from '@/contexts/BookingContext';
import FlightList from './FlightList';
import { Flight } from '@/utils/mockData';

const AvailableFlights = () => {
  const { getAvailableFlights } = useBooking();
  const [sortBy, setSortBy] = useState<'price' | 'time' | 'duration'>('time');
  const [filterAirline, setFilterAirline] = useState<string>('all');

  const allFlights = getAvailableFlights();
  
  // Get unique airlines
  const airlines = Array.from(new Set(allFlights.map(f => f.airline))).sort();

  // Filter and sort flights
  const getProcessedFlights = (): Flight[] => {
    let filtered = [...allFlights];

    // Filter by airline
    if (filterAirline !== 'all') {
      filtered = filtered.filter(f => f.airline === filterAirline);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'time':
          return new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime();
        case 'duration':
          return a.duration - b.duration;
        default:
          return 0;
      }
    });

    // Limit to first 100 for better view
    return filtered.slice(0, 100);
  };

  const processedFlights = getProcessedFlights();

  return (
    <div className="space-y-6">
      <Card className="border-2 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
          <CardTitle className="flex items-center gap-2">
            <Plane className="h-5 w-5 text-primary" />
            All Available Flights
          </CardTitle>
          <CardDescription>
            Browse through {allFlights.length} available flights across India
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Sort By</label>
              <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="time">Departure Time</SelectItem>
                  <SelectItem value="price">Price (Low to High)</SelectItem>
                  <SelectItem value="duration">Duration</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Filter by Airline</label>
              <Select value={filterAirline} onValueChange={setFilterAirline}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Airlines</SelectItem>
                  {airlines.map(airline => (
                    <SelectItem key={airline} value={airline}>{airline}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Showing {processedFlights.length} of {allFlights.length} flights</span>
          </div>
        </CardContent>
      </Card>

      <FlightList flights={processedFlights} title="Flight Results" />
    </div>
  );
};

export default AvailableFlights;
