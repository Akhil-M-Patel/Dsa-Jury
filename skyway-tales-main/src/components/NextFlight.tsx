import { useState } from 'react';
import { Clock, Plane } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useBooking } from '@/contexts/BookingContext';
import { toast } from 'sonner';
import FlightList from './FlightList';

const NextFlight = () => {
  const [nextFlight, setNextFlight] = useState<any>(null);
  const [showResult, setShowResult] = useState(false);
  const { nextFlight: findNextFlight } = useBooking();

  const handleFindNextFlight = () => {
    const currentTime = new Date();
    
    // Using BST - O(log n) search for next flight by time
    const flight = findNextFlight(currentTime);
    
    if (flight) {
      setNextFlight(flight);
      setShowResult(true);
      toast.success('Next available flight found!');
    } else {
      setNextFlight(null);
      setShowResult(true);
      toast.info('No upcoming flights found. Please check back later.');
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-2 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Next Available Flight
          </CardTitle>
          <CardDescription>
            Find the next departing flight using BST (O(log n) search)
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium">Current Time (IST)</p>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold text-primary">
                {new Date().toLocaleString('en-IN', {
                  timeZone: 'Asia/Kolkata',
                  dateStyle: 'medium',
                  timeStyle: 'short'
                })}
              </p>
            </div>

            <Button 
              onClick={handleFindNextFlight}
              className="w-full bg-gradient-to-r from-primary to-blue-700 hover:from-primary/90 hover:to-blue-700/90 text-white font-semibold py-6"
              size="lg"
            >
              <Plane className="mr-2 h-5 w-5" />
              Find Next Flight
            </Button>

            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
              <p className="text-sm text-blue-900 dark:text-blue-100">
                <strong>Data Structure:</strong> This feature uses a Balanced Binary Search Tree (AVL Tree) 
                to efficiently find the next available flight with O(log n) time complexity.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {showResult && nextFlight && (
        <FlightList flights={[nextFlight]} title="Next Available Flight" />
      )}

      {showResult && !nextFlight && (
        <Card>
          <CardContent className="py-12 text-center">
            <Plane className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">No upcoming flights available</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default NextFlight;
