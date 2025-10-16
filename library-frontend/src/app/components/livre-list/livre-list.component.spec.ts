import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LivreListComponent } from './livre-list.component';

describe('LivreListComponent', () => {
  let component: LivreListComponent;
  let fixture: ComponentFixture<LivreListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LivreListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LivreListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
