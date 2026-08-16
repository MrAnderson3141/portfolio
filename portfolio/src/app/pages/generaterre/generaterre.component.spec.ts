import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneraterreComponent } from './generaterre.component';

describe('GeneraterreComponent', () => {
  let component: GeneraterreComponent;
  let fixture: ComponentFixture<GeneraterreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneraterreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneraterreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
