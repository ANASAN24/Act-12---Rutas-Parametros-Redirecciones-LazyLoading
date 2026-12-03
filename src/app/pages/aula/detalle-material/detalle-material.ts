import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-detalle-material',
  standalone: true,
  imports: [RouterLink, AsyncPipe],
  templateUrl: './detalle-material.html',
  styleUrl: './detalle-material.css'
})
export class DetalleMaterial {
  private route = inject(ActivatedRoute);

  readonly id = this.route.snapshot.paramMap.get('id');

  readonly id$ = this.route.paramMap.pipe(
    map(params => params.get('id'))
  );

  readonly origen$ = this.route.queryParamMap.pipe(
    map(params => params.get('origen') ?? 'No especificado')
  );
}