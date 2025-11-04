import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Flight, Passenger, Ticket, generateTicketId, generateSeatNumber } from '@/utils/mockData';
import { useBooking } from '@/contexts/BookingContext';
import { toast } from 'sonner';
import { Plane, User, Mail, Phone, Calendar, Users, AlertTriangle, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

interface BookingModalProps {
  flight: Flight;
  open: boolean;
  onClose: () => void;
}

const BookingModal = ({ flight, open, onClose }: BookingModalProps) => {
  const { bookTicket } = useBooking();
  const [passenger, setPassenger] = useState<Passenger>({
    name: '',
    email: '',
    phone: '',
    age: 18,
    gender: 'Male'
  });

  const handleInputChange = (field: keyof Passenger, value: string | number) => {
    setPassenger(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    if (!passenger.name.trim()) {
      toast.error('Please enter passenger name');
      return false;
    }
    if (!passenger.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(passenger.email)) {
      toast.error('Please enter a valid email address');
      return false;
    }
    if (!passenger.phone.trim() || !/^\d{10}$/.test(passenger.phone)) {
      toast.error('Please enter a valid 10-digit phone number');
      return false;
    }
    if (passenger.age < 1 || passenger.age > 120) {
      toast.error('Please enter a valid age');
      return false;
    }
    return true;
  };

  const handleBooking = () => {
    if (!validateForm()) return;

    const ticketId = generateTicketId();
    const seatNumber = generateSeatNumber();
    
    const ticket: Ticket = {
      ticketId,
      flightId: flight.id,
      passenger,
      seatNumber,
      bookingTime: new Date().toISOString(),
      status: 'Confirmed',
      flight
    };

    // Using Hash Table - O(1) insertion
    bookTicket(ticket);

    const statusMessage = flight.isWaitingList 
      ? `📋 Waitlist Confirmed: ${flight.flightNumber} (${flight.source} → ${flight.destination}) | Position ${flight.waitingListCount} | ${flight.bookingProbability}% booking chance | ₹${flight.price.toLocaleString('en-IN')}`
      : `✅ Ticket Confirmed: ${flight.flightNumber} (${flight.source} → ${flight.destination}) at ${format(new Date(flight.departureTime), 'hh:mm a')} | Seat ${seatNumber} | ₹${flight.price.toLocaleString('en-IN')}`;
    
    toast.success(statusMessage, { duration: 5000 });

    onClose();
    
    // Reset form
    setPassenger({
      name: '',
      email: '',
      phone: '',
      age: 18,
      gender: 'Male'
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Plane className="h-6 w-6 text-primary" />
            Book Your Flight
          </DialogTitle>
          <DialogDescription>
            Complete the details to confirm your booking
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Flight Summary */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 border-2 border-primary/20">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Plane className="h-4 w-4" />
              Flight Details
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground">Flight</p>
                <p className="font-semibold">{flight.flightNumber} - {flight.airline}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Route</p>
                <p className="font-semibold">{flight.source} → {flight.destination}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Departure</p>
                <p className="font-semibold">{format(new Date(flight.departureTime), 'dd MMM yyyy, hh:mm a')}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Price</p>
                <p className="font-semibold text-primary">₹{flight.price.toLocaleString('en-IN')}</p>
              </div>
            </div>
            
            {/* Probability Indicators */}
            <div className="mt-4 pt-4 border-t border-primary/20 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                  <span className="text-sm font-medium">Delay Risk:</span>
                </div>
                <span className="text-sm font-bold text-orange-600 dark:text-orange-400">
                  {flight.delayProbability}%
                </span>
              </div>
              
              {flight.isWaitingList && flight.bookingProbability && (
                <>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-orange-500" />
                      <span className="text-sm font-medium">Waitlist Position:</span>
                    </div>
                    <span className="text-sm font-bold">{flight.waitingListCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-sm font-medium">Booking Probability:</span>
                    </div>
                    <span className="text-sm font-bold text-green-600 dark:text-green-400">
                      {flight.bookingProbability}%
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Passenger Form */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <User className="h-4 w-4" />
              Passenger Information
            </h3>

            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="Enter full name as per ID"
                value={passenger.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="pl-9"
                    value={passenger.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    className="pl-9"
                    value={passenger.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    maxLength={10}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age *</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="age"
                    type="number"
                    placeholder="Age"
                    className="pl-9"
                    value={passenger.age}
                    onChange={(e) => handleInputChange('age', parseInt(e.target.value) || 18)}
                    min={1}
                    max={120}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <Select value={passenger.gender} onValueChange={(value: any) => handleInputChange('gender', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleBooking}
              className="flex-1 bg-gradient-to-r from-accent to-orange-600 hover:from-accent/90 hover:to-orange-600/90 text-white font-semibold"
            >
              {flight.isWaitingList ? 'Join Waitlist' : 'Confirm Booking'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
