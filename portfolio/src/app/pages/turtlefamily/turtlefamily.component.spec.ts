import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TurtleFamilyComponent } from './turtlefamily.component';

describe('ForgetmenotComponent', () => {
  let component: TurtleFamilyComponent;
  let fixture: ComponentFixture<TurtleFamilyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurtleFamilyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TurtleFamilyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
