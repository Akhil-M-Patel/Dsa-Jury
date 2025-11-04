import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Ticket, Clock, List, BookOpen, Plane } from 'lucide-react';
import { BookingProvider } from '@/contexts/BookingContext';
import Hero from '@/components/Hero';
import FlightSearch from '@/components/FlightSearch';
import TicketSearch from '@/components/TicketSearch';
import MyBookings from '@/components/MyBookings';
import NextFlight from '@/components/NextFlight';
import AvailableFlights from '@/components/AvailableFlights';

const Index = () => {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <BookingProvider>
      <div className="min-h-screen bg-background">
        <Hero />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-8 h-auto gap-2">
              <TabsTrigger 
                value="search" 
                className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Search className="h-4 w-4" />
                <span className="hidden sm:inline">Search Flights</span>
                <span className="sm:hidden">Search</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="ticket" 
                className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Ticket className="h-4 w-4" />
                <span className="hidden sm:inline">Find Ticket</span>
                <span className="sm:hidden">Ticket</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="bookings" 
                className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <BookOpen className="h-4 w-4" />
                <span className="hidden sm:inline">My Bookings</span>
                <span className="sm:hidden">Bookings</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="next" 
                className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Clock className="h-4 w-4" />
                <span className="hidden sm:inline">Next Flight</span>
                <span className="sm:hidden">Next</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="all" 
                className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <List className="h-4 w-4" />
                <span className="hidden sm:inline">All Flights</span>
                <span className="sm:hidden">All</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="search">
              <FlightSearch />
            </TabsContent>

            <TabsContent value="ticket">
              <TicketSearch />
            </TabsContent>

            <TabsContent value="bookings">
              <MyBookings />
            </TabsContent>

            <TabsContent value="next">
              <NextFlight />
            </TabsContent>

            <TabsContent value="all">
              <AvailableFlights />
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-primary to-blue-700 text-white mt-16 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex justify-center items-center gap-2 mb-4">
                <Plane className="h-6 w-6" />
                <h3 className="text-xl font-bold">SkyBook India</h3>
              </div>
              <p className="text-blue-100 text-sm mb-4">
                An educational demonstration of Data Structures in real-world applications
              </p>
              <div className="border-t border-white/20 pt-4">
                <p className="text-xs text-blue-200">
                  © 2025 SkyBook India | Hash Tables (O(1) lookup) • AVL Trees (O(log n) search)
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </BookingProvider>
  );
};

export default Index;
