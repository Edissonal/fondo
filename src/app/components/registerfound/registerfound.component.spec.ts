import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterfoundComponent } from './registerfound.component';

describe('RegisterfoundComponent', () => {
  let component: RegisterfoundComponent;
  let fixture: ComponentFixture<RegisterfoundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterfoundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterfoundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
