import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuteurPageComponent } from './auteur-page.component';

describe('AuteurPageComponent', () => {
  let component: AuteurPageComponent;
  let fixture: ComponentFixture<AuteurPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuteurPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuteurPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
