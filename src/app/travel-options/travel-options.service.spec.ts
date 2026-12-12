import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { TravelOptionsService } from './travel-options.service';

const listing = (name: string, pricePerPassenger: number) => ({
  name,
  pricePerPassenger,
  vehicleType: { name: 'SUV', maxPassengers: 5 },
});

describe('TravelOptionsService', () => {
  let service: TravelOptionsService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TravelOptionsService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('computes min, max and average price', () => {
    const result = service.processTravelOptions({
      listings: [listing('a', 10), listing('b', 30), listing('c', 5.5)],
    });
    expect(result.priceStatistics).toEqual({ minimum: 5.5, maximum: 30, average: 15.17 });
  });

  it('has no statistics for an empty listing', () => {
    expect(service.processTravelOptions({ listings: [] }).priceStatistics).toBeNull();
  });

  it('loads listings from the mock server', () => {
    let received: any;
    service.loadTravelOptions().subscribe((r) => (received = r));
    http.expectOne('https://localhost:3001/').flush({ listings: [listing('a', 4), listing('b', 8)] });
    expect(received.listings.length).toBe(2);
    expect(received.priceStatistics.average).toBe(6);
  });

  it('falls back to an empty result when the server fails', () => {
    let received: any;
    service.loadTravelOptions().subscribe((r) => (received = r));
    http.expectOne('https://localhost:3001/').error(new ProgressEvent('error'));
    expect(received).toEqual({ listings: [], priceStatistics: null });
  });
});
