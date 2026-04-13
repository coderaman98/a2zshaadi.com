import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type Category = {
  icon: string;
  title: string;
  description: string;
};

type Vendor = {
  image: string;
  title: string;
  city: string;
  price: string;
  rating: string;
  category: string;
  summary: string;
};

type Step = {
  title: string;
  description: string;
};

type City = {
  image: string;
  title: string;
  description: string;
  highlights: string[];
};

type Testimonial = {
  quote: string;
  name: string;
  label: string;
};

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home-page.component.html'
})
export class HomePageComponent {
  readonly categories: Category[] = [
    {
      icon: '01',
      title: 'Wedding Venues',
      description: 'Banquet halls, lawns, palaces, boutique hotels, and destination properties.'
    },
    {
      icon: '02',
      title: 'Photography Teams',
      description: 'Candid, cinematic, and traditional photography packages for every event.'
    },
    {
      icon: '03',
      title: 'Makeup Artists',
      description: 'Bridal, family, and guest makeup experts with trial and booking support.'
    },
    {
      icon: '04',
      title: 'Decor and Design',
      description: 'Floral styling, stage decor, mandap setups, lighting, and theme execution.'
    },
    {
      icon: '05',
      title: 'Catering Partners',
      description: 'Regional menus, tasting sessions, dessert counters, and premium service teams.'
    },
    {
      icon: '06',
      title: 'Wedding Planners',
      description: 'Full planning, coordination, guest management, and budget-friendly support.'
    },
    {
      icon: '07',
      title: 'Bridal Wear',
      description: 'Lehengas, sherwanis, designer studios, rental options, and custom fittings.'
    },
    {
      icon: '08',
      title: 'Music and Entertainment',
      description: 'DJs, live bands, choreographers, anchor hosts, and baraat entertainers.'
    }
  ];

  readonly vendors: Vendor[] = [
    {
      image:
        'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80',
      title: 'House of Vows Studio',
      city: 'Delhi NCR',
      price: 'Starting at INR 35,000',
      rating: '4.9/5',
      category: 'Photography',
      summary: 'Known for warm candid storytelling, wedding films, and fast album delivery.'
    },
    {
      image:
        'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
      title: 'Amber Palace Events',
      city: 'Jaipur',
      price: 'Starting at INR 2,50,000',
      rating: '4.8/5',
      category: 'Venue',
      summary: 'Destination-friendly palace venue with decor tie-ups and guest stay support.'
    },
    {
      image:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
      title: 'Blush Ritual Makeup',
      city: 'Lucknow',
      price: 'Starting at INR 18,000',
      rating: '4.9/5',
      category: 'Makeup',
      summary: 'Soft glam bridal looks with draping, touch-up assistance, and family packages.'
    },
    {
      image:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
      title: 'Saffron Feast Caterers',
      city: 'Patna',
      price: 'Starting at INR 950 per plate',
      rating: '4.7/5',
      category: 'Catering',
      summary: 'Multi-cuisine wedding menus with tasting sessions and live counter specialists.'
    },
    {
      image:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
      title: 'Bloomline Decor House',
      city: 'Varanasi',
      price: 'Starting at INR 60,000',
      rating: '4.8/5',
      category: 'Decor',
      summary: 'Elegant floral decor, entry concepts, stage design, and haldi-mehndi styling.'
    },
    {
      image:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
      title: 'ShaadiFlow Planning Co',
      city: 'Mumbai',
      price: 'Starting at INR 75,000',
      rating: '4.9/5',
      category: 'Planner',
      summary: 'End-to-end planning, production management, and guest experience curation.'
    }
  ];

  readonly steps: Step[] = [
    {
      title: 'Search by city and category',
      description: 'Start with the wedding city, compare vendors by service type, and shortlist faster.'
    },
    {
      title: 'Review pricing and profiles',
      description: 'See budget ranges, ratings, highlights, and service details in one clear interface.'
    },
    {
      title: 'Connect and book confidently',
      description: 'Send inquiries, schedule calls, and finalize the right vendors for your celebration.'
    }
  ];

  readonly cities: City[] = [
    {
      image:
        'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
      title: 'Jaipur Weddings',
      description: 'For palace ceremonies, destination guests, and decor-rich celebrations.',
      highlights: ['Palace venues', 'Luxury planners', 'Mehndi and decor teams']
    },
    {
      image:
        'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
      title: 'Delhi NCR Weddings',
      description: 'For large guest lists, premium banquets, and fashion-forward wedding vendors.',
      highlights: ['Photographers', 'Designer bridal wear', 'Banquet halls']
    },
    {
      image:
        'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
      title: 'Lucknow Weddings',
      description: 'For elegant family weddings with great food, makeup artists, and classic venues.',
      highlights: ['Caterers', 'Makeup artists', 'Traditional venues']
    }
  ];

  readonly testimonials: Testimonial[] = [
    {
      quote:
        'A2Z Shaadi made it easy to compare photographers and venues without jumping between dozens of websites.',
      name: 'Riya and Kunal',
      label: 'Couple planning a Delhi wedding'
    },
    {
      quote:
        'The vendor presentation feels premium and direct. I can clearly see who fits my budget and style.',
      name: 'Aarohi Sharma',
      label: 'Bride planning a Jaipur celebration'
    },
    {
      quote:
        'If you want a WedMeGood-style structure for your own brand, this gives a strong foundation for scaling.',
      name: 'Marketplace-ready design',
      label: 'Built for couples and vendors'
    }
  ];
}
