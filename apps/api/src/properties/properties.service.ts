import { Injectable } from '@nestjs/common';
import { Property } from '@repo/types';

@Injectable()
export class PropertiesService {
  private readonly properties: Property[] = [
    {
      id: '1',
      title: '400 Market Street Office Tower',
      location: 'Charlotte, NC',
      price: 4200000,
      type: 'office',
      sqft: 12400,
      available: true,
    },
    {
      id: '2',
      title: 'Riverside Retail Plaza',
      location: 'Nashville, TN',
      price: 2850000,
      type: 'retail',
      sqft: 8200,
      available: true,
    },
    {
      id: '3',
      title: 'Eastgate Industrial Park Unit 5',
      location: 'Atlanta, GA',
      price: 1750000,
      type: 'industrial',
      sqft: 22000,
      available: false,
    },
    {
      id: '4',
      title: 'Harbor View Mixed-Use Complex',
      location: 'Miami, FL',
      price: 6500000,
      type: 'mixed-use',
      sqft: 18500,
      available: true,
    },
    {
      id: '5',
      title: 'Uptown Corporate Center',
      location: 'Dallas, TX',
      price: 3100000,
      type: 'office',
      sqft: 9800,
      available: false,
    },
    {
      id: '6',
      title: 'Midtown Retail Corridor',
      location: 'Phoenix, AZ',
      price: 1950000,
      type: 'retail',
      sqft: 5600,
      available: true,
    },
    {
      id: '7',
      title: 'South Loop Warehouse District',
      location: 'Chicago, IL',
      price: 2400000,
      type: 'industrial',
      sqft: 31000,
      available: true,
    },
    {
      id: '8',
      title: 'Westside Urban Village',
      location: 'Denver, CO',
      price: 4900000,
      type: 'mixed-use',
      sqft: 14200,
      available: false,
    },
  ];

  findAll(): Property[] {
    return this.properties;
  }
}
