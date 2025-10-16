import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AceuilleComponent } from './aceuille.component';

describe('AceuilleComponent', () => {
  let component: AceuilleComponent;
  let fixture: ComponentFixture<AceuilleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AceuilleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AceuilleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
