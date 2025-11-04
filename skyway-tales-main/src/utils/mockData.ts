export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  source: string;
  destination: string;
  departureTime: string; // ISO string
  arrivalTime: string; // ISO string
  price: number; // in INR
  availableSeats: number;
  duration: number; // in minutes
  delayProbability: number; // 0-100 percentage
  isWaitingList: boolean;
  waitingListCount?: number;
  bookingProbability?: number; // 0-100 percentage for waitlisted flights
}

export interface Passenger {
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
}

export interface Ticket {
  ticketId: string;
  flightId: string;
  passenger: Passenger;
  seatNumber: string;
  bookingTime: string;
  status: 'Confirmed' | 'Cancelled';
  flight: Flight;
}

const indianCities = [
  'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata',
  'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Kochi', 'Goa', 'Chandigarh', 'Indore', 'Bhopal'
];

const airlines = [
  { name: 'Air India', code: 'AI' },
  { name: 'IndiGo', code: '6E' },
  { name: 'Vistara', code: 'UK' },
  { name: 'SpiceJet', code: 'SG' },
  { name: 'Akasa Air', code: 'QP' },
  { name: 'Go First', code: 'G8' }
];

// Generate unique flight number
const generateFlightNumber = (airlineCode: string, num: number): string => {
  return `${airlineCode}${String(num).padStart(3, '0')}`;
};

// Generate random time between start and end hours
const generateTime = (date: Date, startHour: number, endHour: number): Date => {
  const hour = Math.floor(Math.random() * (endHour - startHour) + startHour);
  const minute = Math.floor(Math.random() * 12) * 5; // 5 minute intervals
  const result = new Date(date);
  result.setHours(hour, minute, 0, 0);
  return result;
};

// Calculate delay probability based on multiple factors
const calculateDelayProbability = (
  airline: string,
  departureHour: number,
  duration: number,
  source: string
): number => {
  let probability = 10; // Base 10% delay chance
  
  // Airline reliability factor
  const airlineReliability: { [key: string]: number } = {
    'Vistara': -5,
    'Air India': 5,
    'IndiGo': 0,
    'SpiceJet': 8,
    'Akasa Air': -3,
    'Go First': 10
  };
  probability += airlineReliability[airline] || 0;
  
  // Time of day factor (early morning and late night = lower delays)
  if (departureHour >= 6 && departureHour <= 9) {
    probability -= 5; // Early morning flights less likely delayed
  } else if (departureHour >= 18 && departureHour <= 21) {
    probability += 10; // Evening flights more prone to delays
  } else if (departureHour >= 22 || departureHour <= 5) {
    probability -= 3; // Late night/early morning
  }
  
  // Duration factor (longer flights = higher delay chance)
  if (duration > 180) {
    probability += 8;
  }
  
  // Major airport congestion
  const congestedAirports = ['Delhi', 'Mumbai', 'Bangalore'];
  if (congestedAirports.includes(source)) {
    probability += 7;
  }
  
  // Weather simulation (random factor)
  probability += Math.floor(Math.random() * 15) - 5;
  
  // Ensure probability is between 5 and 85
  return Math.max(5, Math.min(85, probability));
};

// Calculate booking probability for waiting list
const calculateBookingProbability = (waitingListPosition: number): number => {
  // Higher probability for lower waiting list positions
  if (waitingListPosition <= 5) {
    return Math.floor(Math.random() * 20) + 70; // 70-90%
  } else if (waitingListPosition <= 10) {
    return Math.floor(Math.random() * 20) + 50; // 50-70%
  } else if (waitingListPosition <= 20) {
    return Math.floor(Math.random() * 20) + 30; // 30-50%
  } else {
    return Math.floor(Math.random() * 20) + 10; // 10-30%
  }
};

// Generate hundreds of flights for next 7 days
export const generateMockFlights = (): Flight[] => {
  const flights: Flight[] = [];
  const baseDate = new Date();
  baseDate.setHours(0, 0, 0, 0);
  
  let flightId = 1;
  
  // Generate flights for next 7 days
  for (let day = 0; day < 7; day++) {
    const currentDate = new Date(baseDate);
    currentDate.setDate(currentDate.getDate() + day);
    
    // Generate flights for each city pair
    for (let i = 0; i < indianCities.length; i++) {
      for (let j = 0; j < indianCities.length; j++) {
        if (i !== j) {
          // Generate 2-4 flights per route per day
          const numFlights = Math.floor(Math.random() * 3) + 2;
          
          for (let f = 0; f < numFlights; f++) {
            const airline = airlines[Math.floor(Math.random() * airlines.length)];
            const departureTime = generateTime(currentDate, 5, 23);
            const duration = Math.floor(Math.random() * 180) + 60; // 60-240 minutes
            const arrivalTime = new Date(departureTime.getTime() + duration * 60000);
            
            // Price calculation based on distance and airline
            const basePrice = 2500;
            const distanceFactor = Math.random() * 5000 + 1000;
            const airlineFactor = airline.name === 'Air India' ? 1.2 : 
                                  airline.name === 'Vistara' ? 1.3 : 1.0;
            const price = Math.round((basePrice + distanceFactor) * airlineFactor / 100) * 100;
            
            // Determine if flight has seats or is waitlisted (10% chance of waitlist)
            const isWaitlisted = Math.random() < 0.1;
            const availableSeats = isWaitlisted ? 0 : Math.floor(Math.random() * 100) + 50;
            const waitingListCount = isWaitlisted ? Math.floor(Math.random() * 30) + 1 : undefined;
            const bookingProbability = isWaitlisted && waitingListCount 
              ? calculateBookingProbability(waitingListCount) 
              : undefined;
            
            const delayProbability = calculateDelayProbability(
              airline.name,
              departureTime.getHours(),
              duration,
              indianCities[i]
            );
            
            flights.push({
              id: `FLT${String(flightId).padStart(5, '0')}`,
              flightNumber: generateFlightNumber(airline.code, flightId),
              airline: airline.name,
              source: indianCities[i],
              destination: indianCities[j],
              departureTime: departureTime.toISOString(),
              arrivalTime: arrivalTime.toISOString(),
              price,
              availableSeats,
              duration,
              delayProbability,
              isWaitingList: isWaitlisted,
              waitingListCount,
              bookingProbability
            });
            
            flightId++;
          }
        }
      }
    }
  }
  
  return flights;
};

// Generate unique ticket ID using timestamp and random string
export const generateTicketId = (): string => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `TKT-${timestamp}-${random}`;
};

// Generate seat number
export const generateSeatNumber = (): string => {
  const row = Math.floor(Math.random() * 30) + 1;
  const seat = String.fromCharCode(65 + Math.floor(Math.random() * 6)); // A-F
  return `${row}${seat}`;
};

export { indianCities, airlines };
