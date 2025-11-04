import { Ticket as TicketIcon, Trash2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useBooking } from '@/contexts/BookingContext';
import { toast } from 'sonner';
import TicketCard from './TicketCard';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const MyBookings = () => {
  const { getMyBookings, cancelTicket } = useBooking();
  const bookings = getMyBookings();

  const handleCancelTicket = (ticketId: string) => {
    const success = cancelTicket(ticketId);
    if (success) {
      toast.success('Ticket cancelled successfully. Refund will be processed.');
    } else {
      toast.error('Failed to cancel ticket. Please try again.');
    }
  };

  if (bookings.length === 0) {
    return (
      <Card className="border-2 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
          <CardTitle className="flex items-center gap-2">
            <TicketIcon className="h-5 w-5 text-primary" />
            My Bookings
          </CardTitle>
          <CardDescription>
            View and manage all your flight bookings
          </CardDescription>
        </CardHeader>
        <CardContent className="py-12 text-center">
          <TicketIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground mb-2">No bookings found</p>
          <p className="text-sm text-muted-foreground">Book a flight to see it here!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="border-2 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
          <CardTitle className="flex items-center gap-2">
            <TicketIcon className="h-5 w-5 text-primary" />
            My Bookings
          </CardTitle>
          <CardDescription>
            You have {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
          </CardDescription>
        </CardHeader>
      </Card>

      {bookings.map((ticket) => (
        <div key={ticket.ticketId} className="relative">
          <TicketCard ticket={ticket} />
          
          {ticket.status === 'Confirmed' && (
            <div className="mt-4">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="w-full">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Cancel Booking
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will cancel your booking for flight {ticket.flight.flightNumber}. 
                      The refund will be processed according to the airline's cancellation policy.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Keep Booking</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => handleCancelTicket(ticket.ticketId)}
                      className="bg-destructive hover:bg-destructive/90"
                    >
                      Cancel Ticket
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default MyBookings;
