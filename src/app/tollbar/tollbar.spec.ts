import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tollbar } from './tollbar';

describe('Tollbar', () => {
  let component: Tollbar;
  let fixture: ComponentFixture<Tollbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tollbar],
    }).compileComponents();

    fixture = TestBed.createComponent(Tollbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
