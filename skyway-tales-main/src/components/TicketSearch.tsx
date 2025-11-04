import { useState } from 'react';
import { Search, Ticket as TicketIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useBooking } from '@/contexts/BookingContext';
import { toast } from 'sonner';
import TicketCard from './TicketCard';
import { Ticket } from '@/utils/mockData';

const TicketSearch = () => {
  const [ticketId, setTicketId] = useState('');
  const [foundTicket, setFoundTicket] = useState<Ticket | null>(null);
  const { searchTicket } = useBooking();

  const handleSearch = () => {
    if (!ticketId.trim()) {
      toast.error('Please enter a ticket ID');
      return;
    }

    // Using Hash Table - O(1) lookup
    const ticket = searchTicket(ticketId.trim());
    
    if (ticket) {
      setFoundTicket(ticket);
      toast.success('Ticket found successfully!');
    } else {
      setFoundTicket(null);
      toast.error('Ticket not found. Please check the ID and try again.');
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-2 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            Search Ticket
          </CardTitle>
          <CardDescription>
            Enter your ticket ID to view booking details (O(1) Hash Table Lookup)
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <div className="flex-grow">
              <Input
                placeholder="Enter Ticket ID (e.g., TKT-ABC123-XYZ789)"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <Button 
              onClick={handleSearch}
              className="bg-gradient-to-r from-primary to-blue-700 hover:from-primary/90 hover:to-blue-700/90"
            >
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>

          <div className="mt-4 p-3 bg-muted/50 rounded-lg text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <TicketIcon className="h-4 w-4" />
              <span>Tip: You can find your ticket ID in the booking confirmation or "My Bookings" section</span>
            </p>
          </div>
        </CardContent>
      </Card>

      {foundTicket && <TicketCard ticket={foundTicket} />}
    </div>
  );
};

export default TicketSearch;
