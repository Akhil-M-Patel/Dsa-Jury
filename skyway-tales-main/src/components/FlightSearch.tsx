import { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { indianCities } from '@/utils/mockData';
import { useBooking } from '@/contexts/BookingContext';
import FlightList from './FlightList';
import { toast } from 'sonner';

const FlightSearch = () => {
  const [source, setSource] = useState<string>('');
  const [destination, setDestination] = useState<string>('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);
  const { searchFlights } = useBooking();

  const handleSearch = () => {
    if (!source || !destination) {
      toast.error('Please select both source and destination cities');
      return;
    }

    if (source === destination) {
      toast.error('Source and destination cannot be the same');
      return;
    }

    const results = searchFlights(source, destination);
    setSearchResults(results);
    setShowResults(true);

    if (results.length === 0) {
      toast.info(`No flights found from ${source} to ${destination}`);
    } else {
      toast.success(`Found ${results.length} available flights`);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-2 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            Search Flights
          </CardTitle>
          <CardDescription>
            Find the best flights between Indian cities
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">From</label>
              <Select value={source} onValueChange={setSource}>
                <SelectTrigger>
                  <SelectValue placeholder="Select source city" />
                </SelectTrigger>
                <SelectContent>
                  {indianCities.map(city => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end justify-center">
              <ArrowRight className="h-6 w-6 text-muted-foreground mb-2" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">To</label>
              <Select value={destination} onValueChange={setDestination}>
                <SelectTrigger>
                  <SelectValue placeholder="Select destination city" />
                </SelectTrigger>
                <SelectContent>
                  {indianCities.map(city => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button 
            onClick={handleSearch}
            className="w-full mt-6 bg-gradient-to-r from-accent to-orange-600 hover:from-accent/90 hover:to-orange-600/90 text-white font-semibold py-6"
            size="lg"
          >
            <Search className="mr-2 h-5 w-5" />
            Search Flights
          </Button>
        </CardContent>
      </Card>

      {showResults && (
        <FlightList flights={searchResults} title={`Flights from ${source} to ${destination}`} />
      )}
    </div>
  );
};

export default FlightSearch;
