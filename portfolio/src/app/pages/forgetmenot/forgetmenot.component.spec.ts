import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgetmenotComponent } from './forgetmenot.component';

describe('ForgetmenotComponent', () => {
  let component: ForgetmenotComponent;
  let fixture: ComponentFixture<ForgetmenotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForgetmenotComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForgetmenotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
