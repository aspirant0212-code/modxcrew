export interface Car {
  id: string;
  name: string;
  make: string;
  year: number;
  price: number;
  km: number;
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Automatic' | 'Manual';
  body: 'SUV' | 'Sedan' | 'Hatchback' | 'Coupe' | 'Luxury';
  ownership: '1st Owner' | '2nd Owner' | '3rd Owner';
  certified: boolean;
  image?: string;
  color?: string;
  badge?: string;
  badgeColor?: string;
  rating: number;
  condition: 'Excellent' | 'Good' | 'Fair';
  location: string;
  emoji?: string;
}

export const CARS: Car[] = [
  { id: '1', name: 'Hyundai Creta SX+', make: 'Hyundai', year: 2022, price: 1650000, km: 22000, fuel: 'Petrol', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '🚙', rating: 4.8, condition: 'Excellent', location: 'Whitefield' },
  { id: '2', name: 'Honda City ZX', make: 'Honda', year: 2021, price: 980000, km: 35000, fuel: 'Petrol', transmission: 'Automatic', body: 'Sedan', ownership: '1st Owner', certified: true, emoji: '🚗', rating: 4.7, condition: 'Excellent', location: 'Koramangala' },
  { id: '3', name: 'BMW 3 Series 330i', make: 'BMW', year: 2020, price: 3200000, km: 48000, fuel: 'Petrol', transmission: 'Automatic', body: 'Luxury', ownership: '1st Owner', certified: true, emoji: '🏎', rating: 4.9, condition: 'Excellent', location: 'Indiranagar' },
  { id: '4', name: 'Tata Nexon EV Max', make: 'Tata', year: 2023, price: 1850000, km: 12000, fuel: 'Electric', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '⚡', rating: 4.6, condition: 'Excellent', location: 'HSR Layout' },
  { id: '5', name: 'Audi Q5 Premium Plus', make: 'Audi', year: 2019, price: 4500000, km: 62000, fuel: 'Diesel', transmission: 'Automatic', body: 'Luxury', ownership: '1st Owner', certified: true, emoji: '🏆', rating: 4.8, condition: 'Good', location: 'Sadashivanagar' },
  { id: '6', name: 'Maruti Swift ZXi+', make: 'Maruti', year: 2022, price: 720000, km: 18000, fuel: 'Petrol', transmission: 'Manual', body: 'Hatchback', ownership: '1st Owner', certified: false, emoji: '🚘', rating: 4.4, condition: 'Excellent', location: 'JP Nagar' },
  { id: '7', name: 'Toyota Fortuner Legender', make: 'Toyota', year: 2021, price: 3800000, km: 38000, fuel: 'Diesel', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '🛻', rating: 4.9, condition: 'Excellent', location: 'Hebbal' },
  { id: '8', name: 'Mercedes C300 AMG', make: 'Mercedes', year: 2018, price: 3600000, km: 75000, fuel: 'Petrol', transmission: 'Automatic', body: 'Luxury', ownership: '2nd Owner', certified: true, emoji: '⭐', rating: 4.6, condition: 'Good', location: 'Indiranagar' },
  { id: '9', name: 'Mahindra XUV700 AX7', make: 'Mahindra', year: 2022, price: 2200000, km: 28000, fuel: 'Diesel', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '🚗', rating: 4.7, condition: 'Excellent', location: 'Electronic City' },
  { id: '10', name: 'Kia Seltos GTX+', make: 'Kia', year: 2021, price: 1450000, km: 31000, fuel: 'Petrol', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '🏁', rating: 4.5, condition: 'Good', location: 'Marathahalli' },
  { id: '11', name: 'Volkswagen Tiguan', make: 'Volkswagen', year: 2020, price: 2800000, km: 44000, fuel: 'Petrol', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '🚙', rating: 4.6, condition: 'Good', location: 'Koramangala' },
  { id: '12', name: 'Skoda Octavia Style', make: 'Skoda', year: 2021, price: 2100000, km: 26000, fuel: 'Petrol', transmission: 'Automatic', body: 'Sedan', ownership: '1st Owner', certified: false, emoji: '🚗', rating: 4.5, condition: 'Excellent', location: 'Whitefield' },
  { id: '13', name: 'Hyundai Tucson AWD', make: 'Hyundai', year: 2022, price: 2700000, km: 19000, fuel: 'Petrol', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '🚙', rating: 4.7, condition: 'Excellent', location: 'Bannerghatta' },
  { id: '14', name: 'Tata Safari XZA+', make: 'Tata', year: 2021, price: 1900000, km: 33000, fuel: 'Diesel', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '🛻', rating: 4.4, condition: 'Good', location: 'Yelahanka' },
  { id: '15', name: 'Honda WR-V Edge', make: 'Honda', year: 2020, price: 820000, km: 41000, fuel: 'Petrol', transmission: 'Manual', body: 'SUV', ownership: '2nd Owner', certified: false, emoji: '🚘', rating: 4.2, condition: 'Good', location: 'RT Nagar' },
  { id: '16', name: 'BMW X1 xDrive 20d', make: 'BMW', year: 2021, price: 3900000, km: 29000, fuel: 'Diesel', transmission: 'Automatic', body: 'Luxury', ownership: '1st Owner', certified: true, emoji: '🏎', rating: 4.8, condition: 'Excellent', location: 'Sadashivanagar' },
  { id: '17', name: 'Maruti Brezza ZXi', make: 'Maruti', year: 2022, price: 1100000, km: 14000, fuel: 'Petrol', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '🚙', rating: 4.5, condition: 'Excellent', location: 'HSR Layout' },
  { id: '18', name: 'Jeep Compass Limited', make: 'Jeep', year: 2020, price: 2400000, km: 52000, fuel: 'Diesel', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '🚗', rating: 4.6, condition: 'Good', location: 'Jayanagar' },
  { id: '19', name: 'Ford EcoSport Titanium', make: 'Ford', year: 2019, price: 750000, km: 58000, fuel: 'Petrol', transmission: 'Manual', body: 'SUV', ownership: '2nd Owner', certified: false, emoji: '🚘', rating: 4.0, condition: 'Fair', location: 'Rajajinagar' },
  { id: '20', name: 'Lexus ES300h F-Sport', make: 'Lexus', year: 2021, price: 5200000, km: 22000, fuel: 'Hybrid', transmission: 'Automatic', body: 'Luxury', ownership: '1st Owner', certified: true, emoji: '⭐', rating: 4.9, condition: 'Excellent', location: 'UB City Area' },
  { id: '21', name: 'Tata Nexon AMT', make: 'Tata', year: 2021, price: 890000, km: 29000, fuel: 'Petrol', transmission: 'Automatic', body: 'SUV', ownership: '1st Owner', certified: false, emoji: '🚙', rating: 4.3, condition: 'Good', location: 'Banashankari' },
  { id: '22', name: 'Audi A4 Premium', make: 'Audi', year: 2019, price: 3100000, km: 66000, fuel: 'Petrol', transmission: 'Automatic', body: 'Luxury', ownership: '1st Owner', certified: true, emoji: '🏆', rating: 4.7, condition: 'Good', location: 'Indiranagar' },
  { id: '23', name: 'Hyundai i20 Asta', make: 'Hyundai', year: 2022, price: 850000, km: 16000, fuel: 'Petrol', transmission: 'Manual', body: 'Hatchback', ownership: '1st Owner', certified: true, emoji: '🚗', rating: 4.5, condition: 'Excellent', location: 'Koramangala' },
  { id: '24', name: 'Toyota Innova Crysta', make: 'Toyota', year: 2020, price: 1700000, km: 47000, fuel: 'Diesel', transmission: 'Manual', body: 'SUV', ownership: '1st Owner', certified: true, emoji: '🛻', rating: 4.6, condition: 'Good', location: 'Hebbal' },
];
