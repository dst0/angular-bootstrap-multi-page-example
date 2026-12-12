import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';

import { BookingFormComponent } from './booking-form.component';

describe('BookingFormComponent', () => {
  let component: BookingFormComponent;
  let fixture: ComponentFixture<BookingFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [BookingFormComponent],
    });
    fixture = TestBed.createComponent(BookingFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('is invalid when empty and valid when filled in', () => {
    expect(component.bookingForm.valid).toBe(false);
    component.bookingForm.setValue({
      travellerName: 'Ann',
      travellerEmail: 'ann@example.com',
      channel: 'web',
      meetAndGreet: true,
      travelDateTime: '2030-01-01T10:00',
      bookingPrice: '10',
    });
    expect(component.bookingForm.valid).toBe(true);
  });

  it('rejects a malformed email and a non-positive price', () => {
    component.bookingForm.patchValue({ travellerEmail: 'nope', bookingPrice: '0' });
    expect(component.bookingForm.controls.travellerEmail.errors?.['email']).toBeTruthy();
    expect(component.bookingForm.controls.bookingPrice.errors?.['min']).toBeTruthy();
  });

  it('logs the submitted values only when the form is valid', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    component.onSubmit();
    expect(log).not.toHaveBeenCalled();
    component.bookingForm.setValue({
      travellerName: 'Ann', travellerEmail: 'ann@example.com', channel: 'web',
      meetAndGreet: false, travelDateTime: '2030-01-01T10:00', bookingPrice: '5',
    });
    component.onSubmit();
    expect(log).toHaveBeenCalledTimes(1);
    expect(log.mock.calls[0][0]).toContain('travellerName: Ann');
    log.mockRestore();
  });
});
