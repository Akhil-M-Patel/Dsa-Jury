import { useState } from 'react';
import { Plane, Clock, Users, IndianRupee, AlertTriangle, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Flight } from '@/utils/mockData';
import BookingModal from './BookingModal';
import { format } from 'date-fns';

interface FlightListProps {
  flights: Flight[];
  title?: string;
}

const FlightList = ({ flights, title = 'Available Flights' }: FlightListProps) => {
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const formatTime = (isoString: string) => {
    return format(new Date(isoString), 'hh:mm a');
  };

  const formatDate = (isoString: string) => {
    return format(new Date(isoString), 'dd MMM yyyy');
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleBookFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    setShowBookingModal(true);
  };

  const getDelayColor = (probability: number) => {
    if (probability <= 20) return 'text-green-600 dark:text-green-400';
    if (probability <= 40) return 'text-yellow-600 dark:text-yellow-400';
    if (probability <= 60) return 'text-orange-600 dark:text-orange-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getDelayBadgeVariant = (probability: number): "default" | "secondary" | "destructive" | "outline" => {
    if (probability <= 20) return 'secondary';
    if (probability <= 40) return 'outline';
    return 'destructive';
  };

  const getBookingProbabilityColor = (probability: number) => {
    if (probability >= 70) return 'text-green-600 dark:text-green-400';
    if (probability >= 50) return 'text-yellow-600 dark:text-yellow-400';
    if (probability >= 30) return 'text-orange-600 dark:text-orange-400';
    return 'text-red-600 dark:text-red-400';
  };

  if (flights.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <Plane className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">No flights available for the selected criteria</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="border-2">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
          <CardTitle>{title}</CardTitle>
          <CardDescription>
            {flights.length} flight{flights.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {flights.map((flight) => (
              <Card key={flight.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Airline Info */}
                    <div className="flex-shrink-0">
                      <Badge variant="secondary" className="mb-2">{flight.airline}</Badge>
                      <p className="font-semibold text-sm text-muted-foreground">{flight.flightNumber}</p>
                      
                      {/* Delay Probability Indicator */}
                      <div className="mt-3 space-y-1">
                        <div className="flex items-center gap-1">
                          <AlertTriangle className={`h-3 w-3 ${getDelayColor(flight.delayProbability)}`} />
                          <span className={`text-xs font-medium ${getDelayColor(flight.delayProbability)}`}>
                            {flight.delayProbability}% delay risk
                          </span>
                        </div>
                        <Badge 
                          variant={getDelayBadgeVariant(flight.delayProbability)} 
                          className="text-xs py-0"
                        >
                          {flight.delayProbability <= 20 ? 'On-Time' : 
                           flight.delayProbability <= 40 ? 'Low Risk' : 
                           flight.delayProbability <= 60 ? 'Moderate Risk' : 'High Risk'}
                        </Badge>
                      </div>
                    </div>

                    {/* Flight Details */}
                    <div className="flex-grow">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                        {/* Departure */}
                        <div>
                          <p className="text-2xl font-bold text-foreground">{formatTime(flight.departureTime)}</p>
                          <p className="text-sm text-muted-foreground">{flight.source}</p>
                          <p className="text-xs text-muted-foreground">{formatDate(flight.departureTime)}</p>
                        </div>

                        {/* Duration */}
                        <div className="flex flex-col items-center">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <div className="w-12 h-px bg-border"></div>
                            <Clock className="h-4 w-4" />
                            <div className="w-12 h-px bg-border"></div>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{formatDuration(flight.duration)}</p>
                        </div>

                        {/* Arrival */}
                        <div className="text-right sm:text-right">
                          <p className="text-2xl font-bold text-foreground">{formatTime(flight.arrivalTime)}</p>
                          <p className="text-sm text-muted-foreground">{flight.destination}</p>
                          <p className="text-xs text-muted-foreground">{formatDate(flight.arrivalTime)}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
                        {flight.isWaitingList ? (
                          <>
                            <div className="flex items-center gap-1 text-orange-600 dark:text-orange-400">
                              <Users className="h-4 w-4" />
                              <span className="font-medium">Waiting List: {flight.waitingListCount} ahead</span>
                            </div>
                            {flight.bookingProbability && (
                              <div className={`flex items-center gap-1 ${getBookingProbabilityColor(flight.bookingProbability)}`}>
                                <TrendingUp className="h-4 w-4" />
                                <span className="font-medium">{flight.bookingProbability}% booking chance</span>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span>{flight.availableSeats} seats left</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Price & Book */}
                    <div className="flex-shrink-0 flex flex-col items-end justify-between gap-4">
                      <div className="text-right">
                        <div className="flex items-center justify-end gap-1 text-3xl font-bold text-foreground">
                          <IndianRupee className="h-6 w-6" />
                          <span>{flight.price.toLocaleString('en-IN')}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">per person</p>
                      </div>
                      <Button 
                        onClick={() => handleBookFlight(flight)}
                        className="bg-gradient-to-r from-accent to-orange-600 hover:from-accent/90 hover:to-orange-600/90 text-white font-semibold"
                      >
                        {flight.isWaitingList ? 'Join Waitlist' : 'Book Now'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedFlight && (
        <BookingModal
          flight={selectedFlight}
          open={showBookingModal}
          onClose={() => setShowBookingModal(false)}
        />
      )}
    </>
  );
};

export default FlightList;
