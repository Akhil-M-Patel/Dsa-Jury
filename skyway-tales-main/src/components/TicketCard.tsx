import { Plane, User, Mail, Phone, Calendar, MapPin, CreditCard, CheckCircle2, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Ticket } from '@/utils/mockData';
import { format } from 'date-fns';

interface TicketCardProps {
  ticket: Ticket;
}

const TicketCard = ({ ticket }: TicketCardProps) => {
  const formatDateTime = (isoString: string) => {
    return format(new Date(isoString), 'dd MMM yyyy, hh:mm a');
  };

  return (
    <Card className="border-2 shadow-xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary to-blue-700 text-white">
        <div className="flex justify-between items-start">
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Plane className="h-6 w-6" />
            E-Ticket
          </CardTitle>
          <Badge 
            variant={ticket.status === 'Confirmed' ? 'default' : 'destructive'}
            className={ticket.status === 'Confirmed' 
              ? 'bg-green-500 hover:bg-green-600' 
              : 'bg-red-500 hover:bg-red-600'}
          >
            {ticket.status === 'Confirmed' ? (
              <CheckCircle2 className="h-3 w-3 mr-1" />
            ) : (
              <XCircle className="h-3 w-3 mr-1" />
            )}
            {ticket.status}
          </Badge>
        </div>
        <p className="text-blue-100 text-sm">Ticket ID: {ticket.ticketId}</p>
      </CardHeader>

      <CardContent className="pt-6">
        <div className="space-y-6">
          {/* Flight Details */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2 text-lg">
              <Plane className="h-5 w-5 text-primary" />
              Flight Information
            </h3>
            <div className="bg-primary/5 rounded-lg p-4 space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Flight Number</p>
                  <p className="font-semibold text-lg">{ticket.flight.flightNumber}</p>
                  <p className="text-sm text-muted-foreground">{ticket.flight.airline}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Seat Number</p>
                  <p className="font-semibold text-2xl text-primary">{ticket.seatNumber}</p>
                </div>
              </div>
              
              <div className="border-t pt-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      From
                    </p>
                    <p className="font-bold text-xl">{ticket.flight.source}</p>
                    <p className="text-sm text-muted-foreground">{formatDateTime(ticket.flight.departureTime)}</p>
                  </div>
                  
                  <div className="flex flex-col items-center px-4">
                    <Plane className="h-6 w-6 text-primary rotate-90" />
                    <div className="w-16 h-px bg-border my-1"></div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground flex items-center gap-1 justify-end">
                      <MapPin className="h-3 w-3" />
                      To
                    </p>
                    <p className="font-bold text-xl">{ticket.flight.destination}</p>
                    <p className="text-sm text-muted-foreground">{formatDateTime(ticket.flight.arrivalTime)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Passenger Details */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2 text-lg">
              <User className="h-5 w-5 text-primary" />
              Passenger Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-semibold">{ticket.passenger.name}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-semibold text-sm">{ticket.passenger.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-semibold">{ticket.passenger.phone}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Age & Gender</p>
                  <p className="font-semibold">{ticket.passenger.age} years, {ticket.passenger.gender}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Info */}
          <div className="bg-accent/10 rounded-lg p-4 border-2 border-accent/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Booked On
                </p>
                <p className="font-semibold">{formatDateTime(ticket.bookingTime)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground flex items-center gap-1 justify-end">
                  <CreditCard className="h-3 w-3" />
                  Total Fare
                </p>
                <p className="font-bold text-2xl text-accent">₹{ticket.flight.price.toLocaleString('en-IN')}</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TicketCard;
