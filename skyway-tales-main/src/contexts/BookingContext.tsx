import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { HashTable, AVLTree } from '@/utils/dataStructures';
import { Flight, Ticket, generateMockFlights } from '@/utils/mockData';

interface BookingContextType {
  flights: Flight[];
  tickets: Ticket[];
  bookTicket: (ticket: Ticket) => void;
  searchTicket: (ticketId: string) => Ticket | null;
  cancelTicket: (ticketId: string) => boolean;
  searchFlights: (source: string, destination: string) => Flight[];
  nextFlight: (currentTime: Date) => Flight | null;
  getMyBookings: () => Ticket[];
  getAvailableFlights: () => Flight[];
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [ticketHashTable] = useState(() => new HashTable<Ticket>());
  const [flightTimeTree] = useState(() => new AVLTree<Flight>((a, b) => {
    return new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime();
  }));

  // Initialize flights and data structures
  useEffect(() => {
    const mockFlights = generateMockFlights();
    setFlights(mockFlights);
    
    // Build AVL tree for efficient time-based queries
    mockFlights.forEach(flight => {
      flightTimeTree.insert(flight);
    });

    // Load tickets from localStorage
    const savedTickets = localStorage.getItem('airlineTickets');
    if (savedTickets) {
      const tickets: Ticket[] = JSON.parse(savedTickets);
      tickets.forEach(ticket => {
        ticketHashTable.insert(ticket.ticketId, ticket);
      });
    }
  }, [ticketHashTable, flightTimeTree]);

  // Save tickets to localStorage
  const saveTickets = () => {
    const allTickets = ticketHashTable.getAll();
    localStorage.setItem('airlineTickets', JSON.stringify(allTickets));
  };

  // Book a new ticket - Uses Hash Table for O(1) insertion
  const bookTicket = (ticket: Ticket) => {
    ticketHashTable.insert(ticket.ticketId, ticket);
    saveTickets();
    
    // Update flight available seats
    setFlights(prevFlights => 
      prevFlights.map(f => 
        f.id === ticket.flightId 
          ? { ...f, availableSeats: f.availableSeats - 1 }
          : f
      )
    );
  };

  // Search ticket by ID - Uses Hash Table for O(1) lookup
  const searchTicket = (ticketId: string): Ticket | null => {
    return ticketHashTable.search(ticketId);
  };

  // Cancel ticket - Uses Hash Table for O(1) deletion
  const cancelTicket = (ticketId: string): boolean => {
    const ticket = ticketHashTable.search(ticketId);
    if (!ticket) return false;
    
    // Update status instead of deleting for record keeping
    ticket.status = 'Cancelled';
    ticketHashTable.insert(ticketId, ticket);
    saveTickets();
    
    // Restore seat
    setFlights(prevFlights => 
      prevFlights.map(f => 
        f.id === ticket.flightId 
          ? { ...f, availableSeats: f.availableSeats + 1 }
          : f
      )
    );
    
    return true;
  };

  // Search flights by source and destination
  const searchFlights = (source: string, destination: string): Flight[] => {
    return flights.filter(f => 
      f.source.toLowerCase() === source.toLowerCase() &&
      f.destination.toLowerCase() === destination.toLowerCase() &&
      new Date(f.departureTime) > new Date()
    );
  };

  // Find next available flight after current time - Uses BST for O(log n) search
  const nextFlight = (currentTime: Date): Flight | null => {
    // Create a dummy flight with the current time for comparison
    const dummyFlight: Flight = {
      id: '',
      flightNumber: '',
      airline: '',
      source: '',
      destination: '',
      departureTime: currentTime.toISOString(),
      arrivalTime: '',
      price: 0,
      availableSeats: 0,
      duration: 0,
      delayProbability: 0,
      isWaitingList: false
    };
    
    const next = flightTimeTree.findNext(dummyFlight);
    return next ? next : null;
  };

  // Get all user bookings
  const getMyBookings = (): Ticket[] => {
    return ticketHashTable.getAll();
  };

  // Get all available flights (including waitlisted)
  const getAvailableFlights = (): Flight[] => {
    return flights.filter(f => 
      new Date(f.departureTime) > new Date()
    );
  };

  return (
    <BookingContext.Provider
      value={{
        flights,
        tickets: ticketHashTable.getAll(),
        bookTicket,
        searchTicket,
        cancelTicket,
        searchFlights,
        nextFlight,
        getMyBookings,
        getAvailableFlights,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
};
