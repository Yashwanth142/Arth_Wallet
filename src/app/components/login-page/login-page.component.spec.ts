import { ComponentFixture, TestBed } from '@angular/core/testing';

import { arthComponent } from './login-page.component';

describe('arthComponent', () => {
  let component: arthComponent;
  let fixture: ComponentFixture<arthComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [arthComponent]
    });
    fixture = TestBed.createComponent(arthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
