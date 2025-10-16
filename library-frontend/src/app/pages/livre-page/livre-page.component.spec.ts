import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LivrePageComponent } from './livre-page.component';

describe('LivrePageComponent', () => {
  let component: LivrePageComponent;
  let fixture: ComponentFixture<LivrePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LivrePageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LivrePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
